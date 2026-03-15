# Database Schema — biblioteca-personale

## Executive Summary
- **Database scelto:** PostgreSQL (in linea con i requisiti RNF e stack Spring Boot).
- **Numero di entità:** 1 (Libro) + 1 enum di supporto (`book_status`).
- **Migration tool scelto:** Flyway (teamSize=small, semplicità di setup, compatibilità con Spring Boot).
- **Motivazione:** schema minimale per il dominio libreria personale; usa UUID per sicurezza e future estensioni multi-tenant.

## Decisioni di Design
- **UUID vs BIGINT:** uso `UUID` per `book.id` (esposizione API, evita enumerazione sequenziale, facilita replica/multi-tenant).
- **Soft delete:** non è previsto per la tabella `book` (la funzionalità di cancellazione rimuove fisicamente il record, riduce complessità). Se richiesto in futuro, aggiungere `deleted_at TIMESTAMP` con trigger/procedura di archiviazione.
- **Denormalizzazione:** nulla denormalizzato; lo schema è in 3NF (ogni attributo dipende solo dalla chiave primaria).
- **Tipi di dato:** stringhe dimensionate con limiti ragionevoli (titolo 200, autore 150). Stato dei libri gestito tramite tipo ENUM `book_status` per vincoli di integrità.

## Schema Concettuale per Dominio
### Dominio `library`
#### Entità: `book`
- **id**: `UUID` (PK) — identificatore univoco, default `gen_random_uuid()`
- **title**: `VARCHAR(200)` — non null
- **author**: `VARCHAR(150)` — non null
- **publication_date**: `DATE` — nullabile
- **status**: `book_status` (ENUM) — non null, default 'TO_READ'
- **created_at**: `TIMESTAMP WITH TIME ZONE` — not null, default `NOW()`
- **updated_at**: `TIMESTAMP WITH TIME ZONE` — not null, default `NOW()`

#### Tipi supportati
- **ENUM `book_status`**: valori ammessi `TO_READ`, `READ`.

## Diagramma ER Mermaid
```mermaid
erDiagram
    BOOK {
        UUID id PK "PK"
        VARCHAR title "Titolo"
        VARCHAR author "Autore"
        DATE publication_date "Data pubblicazione"
        book_status status "Stato lettura"
        TIMESTAMPTZ created_at "Creato il"
        TIMESTAMPTZ updated_at "Aggiornato il"
    }
```

## Indici e Performance
- **Indice su titolo+autore:** supporta ricerca testuale case-insensitive su entrambi i campi.
- **Indice su status:** supporta filtro rapido per stato di lettura.
- **Indice su updated_at (opzionale):** utile se si paginano risultati ordinati per data di aggiornamento (non incluso nel migration, può essere aggiunto in seguito).

## Script di Migration (Flyway)
### V1__init_schema.sql
```sql
-- V1__init_schema.sql

-- Estensione utile per la generazione di UUID (PostgreSQL)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Tipo ENUM per lo stato di lettura del libro
CREATE TYPE book_status AS ENUM ('TO_READ', 'READ');

-- Tabella principale: book
CREATE TABLE book (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    author VARCHAR(150) NOT NULL,
    publication_date DATE,
    status book_status NOT NULL DEFAULT 'TO_READ',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Indici per ricerca e filtraggio
CREATE INDEX idx_book_title_author ON book (lower(title), lower(author));
CREATE INDEX idx_book_status ON book (status);

-- Trigger per aggiornare automaticamente updated_at
CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_book_updated_at
BEFORE UPDATE ON book
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();
```

## Input per agenti successivi
- → **api_designer:** generare endpoint CRUD `/api/v1/books` con supporto a ricerca full-text su `title` e `author`, filtri su `status`, e paginazione.
- → **component_planner:** componenti UI per lista libri, dettaglio libro, form di editing/creazione, filtro di ricerca, toggle stato lettura.

---

*Note:* lo schema è pensato per un'app single-user; se in futuro viene aggiunto un concetto di account/utente, si dovrà introdurre una tabella `user` e aggiungere FK `owner_id` alla tabella `book` (con indice e FK ON DELETE CASCADE).
