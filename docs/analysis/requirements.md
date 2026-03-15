# Documento dei Requisiti (SRS) — biblioteca-personale

## 1. Introduzione

### 1.1 Scopo
Questo documento descrive i requisiti funzionali e non funzionali per **biblioteca-personale**, un'applicazione web per consentire a un utente di gestire la propria collezione di libri. Copre le funzionalità principali per aggiungere, cercare, visualizzare e marcare lo stato di lettura dei libri.

### 1.2 Ambito del sistema
Il sistema fornirà un'interfaccia web (React 18) che comunica con un backend REST (Java 21 + Spring Boot 3.3) su un database PostgreSQL. Le funzionalità principali includono:
- Gestione CRUD (Create/Read/Update/Delete) dei libri
- Ricerca filtrata per titolo e autore
- Stato di lettura (letto / da leggere)
- Visualizzazione di una lista ordinabile e filtrabile di libri

### 1.3 Definizioni, acronimi e abbreviazioni
- **Libro**: entità che rappresenta un volume presente in collezione.
- **Utente**: persona proprietaria della collezione (single-user, nessuna registrazione prevista in versione minima).
- **CRUD**: Create, Read, Update, Delete.
- **API**: Application Programming Interface.

### 1.4 Riferimenti
- Stack tecnologico: Java 21, Spring Boot 3.3, React 18, PostgreSQL.
- Standard IEEE 830 — Requisiti del software.

## 2. Descrizione generale

### 2.1 Funzionalità del prodotto
- **Gestione libreria:** aggiungere, modificare, eliminare libri.
- **Ricerca:** filtrare la libreria per titolo e/o autore.
- **Stato lettura:** contrassegnare un libro come "letto" o "da leggere".
- **Visualizzazione:** mostrare elenco di libri con informazioni chiave (titolo, autore, stato, data di aggiunta).

### 2.2 Attori
- **Utente finale**: utilizza l'applicazione per gestire la propria collezione.

### 2.3 Vincoli
- Il sistema deve usare PostgreSQL come database persistente.
- Il backend deve essere implementato con Spring Boot 3.3.
- Il frontend deve essere implementato con React 18.
- L'applicazione deve funzionare su browser moderni (Chrome, Firefox, Edge, Safari).

### 2.4 Assunzioni e dipendenze
- L'applicazione è destinata a un singolo utente (no multi-tenant, no autenticazione iniziale).
- La connessione al database è gestita tramite variabili di ambiente configurabili.
- Il progetto sarà ospitato in un ambiente che supporta Java 21 e PostgreSQL.

## 3. Requisiti Funzionali

Ogni requisito ha un identificatore univoco RF-XXX e include una descrizione, priorità MoSCoW e criteri di accettazione.

### RF-001 — Gestione libro: aggiungere
**Priorità:** Must Have
**Descrizione:** L'utente può aggiungere un nuovo libro alla collezione.
**Criteri di accettazione:**
- Deve essere possibile inserire almeno: titolo, autore, data di pubblicazione (opzionale), e stato di lettura (predefinito: da leggere).
- Il sistema valida che titolo e autore non siano vuoti.
- Dopo il salvataggio, il libro appare nell'elenco.

### RF-002 — Gestione libro: modificare
**Priorità:** Must Have
**Descrizione:** L'utente può modificare i dettagli di un libro esistente.
**Criteri di accettazione:**
- Deve essere possibile aggiornare titolo, autore, data di pubblicazione e stato di lettura.
- I campi obbligatori (titolo, autore) devono rimanere validati.

### RF-003 — Gestione libro: cancellare
**Priorità:** Must Have
**Descrizione:** L'utente può eliminare un libro dalla collezione.
**Criteri di accettazione:**
- Deve essere presente un'azione per eliminare un libro.
- Deve essere richiesta una conferma prima dell'eliminazione.

### RF-004 — Stato di lettura
**Priorità:** Should Have
**Descrizione:** L'utente può marcare un libro come "letto" o "da leggere".
**Criteri di accettazione:**
- Lo stato è modificabile sia nella vista di dettaglio che (opzionalmente) direttamente nella lista.

### RF-005 — Ricerca e filtraggio
**Priorità:** Must Have
**Descrizione:** L'utente può cercare libri per titolo e/o autore.
**Criteri di accettazione:**
- L'interfaccia consente di inserire un testo di ricerca per titolo e/o autore.
- Il risultato mostra solo i libri che corrispondono al filtro (match parziale, case-insensitive).

### RF-006 — Visualizzazione libreria
**Priorità:** Must Have
**Descrizione:** L'utente può vedere l'elenco dei libri con informazioni principali.
**Criteri di accettazione:**
- L'elenco mostra almeno: titolo, autore, stato di lettura e data di aggiunta (se presente).
- Deve essere possibile ordinare l'elenco (es. per titolo, data di aggiunta).

### RF-007 — Dettaglio libro
**Priorità:** Should Have
**Descrizione:** L'utente può visualizzare i dettagli completi di un libro.
**Criteri di accettazione:**
- La vista di dettaglio mostra tutte le informazioni memorizzate per il libro.

## 4. Requisiti Non Funzionali

### RNF-001 — Prestazioni
- Il tempo di risposta dell'API deve essere inferiore a 500ms per le principali operazioni CRUD in condizioni normali.

### RNF-002 — Usabilità
- L'interfaccia deve essere responsive e utilizzabile su desktop e tablet.
- **Misura:** layout correttamente adattato a breakpoint standard (desktop ≥ 1024px, tablet 768–1023px, mobile ≤ 480px) con testi leggibili e controlli cliccabili.
- **Misura:** Lighthouse score ≥ 90 per Performance, Accessibility e Best Practices su test desktop e mobile (emulazione dispositivi) in ambiente di staging.

### RNF-003 — Affidabilità
- Il sistema deve gestire in modo robusto errori di rete e errori di backend mostrando messaggi chiari all'utente.

### RNF-004 — Manutenibilità
- Il codice deve essere organizzato in modo modulare (layered architecture: controller/service/repository nel backend).
- Il frontend deve avere componenti riutilizzabili e separazione chiara tra logica di presentazione e stato.

### RNF-005 — Sicurezza
- Le chiamate API devono essere protette da misure basilari con criteri verificabili:
  - CORS configurato per consentire solo origin autorizzati (es. https://localhost:3000 in sviluppo, https://app.example.com in produzione).
  - Input validati/sanitizzati lato backend usando librerie standard (es. Hibernate Validator per validazione, OWASP Java Encoder per output HTML) per prevenire XSS/SQL injection.
  - Sanitizzazione/escapement dei dati usati nel rendering UI (es. React escaping automatico) e nei template server-side.
- I dati persistiti non devono essere esposti oltre il necessario (es. non includere campi interni/tecnici nelle API di risposta).

### RNF-006 — Portabilità
- L'applicazione deve poter essere avviata localmente con Docker (opzionale) o con configurazione di ambiente locale.

### RNF-007 — Scalabilità
- L'architettura deve permettere di scalare separatamente frontend e backend (es. deployment su container).

## 5. Ambiguità rilevate
### ⚠️ AMB-001 — Definizione di “misure basilari” di sicurezza
- **Testo ambiguo:** "Le chiamate API devono essere protette da misure basilari (CORS configurato correttamente, input sanitization)."
- **Problema:** non è chiaro quali origini siano considerate autorizzate e quale livello di validazione/sanitizzazione sia richiesto.
- **Richiesta di chiarimento:** Quali origin/s devono essere autorizzati in CORS (es. localhost vs ambiente di produzione)? Quali librerie/regole usiamo per la sanitizzazione (es. OWASP Java Encoder, Hibernate Validator)?

### ⚠️ AMB-002 — Breakpoints per il design responsive
- **Testo ambiguo:** "L'interfaccia deve essere responsive e utilizzabile su desktop e tablet."
- **Problema:** non è chiaro quali breakpoint (e quali viewport minimi) si intendano come target per il layout.
- **Richiesta di chiarimento:** Quali breakpoints consideriamo obbligatori (es. mobile < 480px, tablet 768–1023px, desktop ≥ 1024px)?

## 6. Tracciabilità dei requisiti
- RF-001..RF-007 sono direttamente collegati alle funzionalità core della gestione della libreria.
- RNF-001..RNF-007 descrivono i vincoli di qualità, disponibilità e manutenibilità della soluzione.
