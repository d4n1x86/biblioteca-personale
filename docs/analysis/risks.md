# Registro Rischi — Analisi Preliminare

## Scopo
Questo documento identifica i principali rischi del progetto **biblioteca-personale**, valuta probabilità e impatto, e propone strategie di mitigazione e piani di contingenza.

---

## 1. Rischi Identificati

| ID | Categoria | Probabilità | Impatto | Descrizione | Mitigazione | Piano di Contingenza |
|----|-----------|-------------|---------|-------------|-------------|----------------------|
| RSK-001 | Tecnico | M | H | Database PostgreSQL non disponibile (es. crash, lock, backup mancato). | Uso di migration + backup automatici; health check dell'istanza; retry con backoff esponenziale; isolare DB in container locale per dev. | In caso di outage, ripristino da backup più recente e uso temporaneo di database SQLite embed per test locali. |
| RSK-002 | Tecnico | M | H | Vulnerabilità di sicurezza (SQL injection, XSS) nelle API esposte. | Validazione input con Hibernate Validator; query parametrizzate/ORM; CORS restrittivo (solo origin autorizzati); scansione con tool SAST (es. SpotBugs). | Disabilitare gli endpoint esposti, applicare patch immediata e avviare scansione di sicurezza; comunicare rollback se necessario. |
| RSK-003 | Tecnico | M | M | Performance degradata con lista libri molto ampia (UI lenta, API lente). | Paginazione lato server; query indicizzate su titolo/autore; caching semplice (memory cache o HTTP cache). | In caso di degrado, ridurre numero di record restituiti per richiesta (limite a 50) e abilitare modalità “solo metadata” per elenchi. |
| RSK-004 | Organizzativo | L | M | Requisiti incoerenti tra stakeholder > funzionalità incompleta o ridondante. | Allineare i requisiti con revisione stakeholders; tenere backlog chiaro e aggiornato; meeting di allineamento settimanale. | Se emergono nuove priorità, adottare backlog grooming e ri-prioritizzare gli sprint. |
| RSK-005 | Tecnico/Organizzativo | L | M | Mancata separazione frontend/backend (coppia troppo stretta) rallenta sviluppo e deploy indipendenti. | Usare API REST ben definite e contratti OpenAPI; configurazione CORS e versioning API; pipeline CI/CD separate. | In caso di blocco, rilasciare versioni ridotte (solo backend o solo frontend) con feature flag; stabilizzare API interne. |

> **Note:** il progetto è small/mono-utente, quindi non sono stati inclusi rischi legati a load scaling multi-tenant. Tuttavia, la base API è progettata per poter scalare in futuro.

---

## 2. Matrice dei rischi (Probabilità × Impatto)

| Probabilità \ Impatto | Basso (L) | Medio (M) | Alto (H) |
|-----------------------|-----------|-----------|----------|
| Alto (H) | - | - | **RSK-001, RSK-002** |
| Medio (M) | - | **RSK-003** | - |
| Basso (L) | - | **RSK-004, RSK-005** | - |

---

## 3. Piano di Contingenza per Rischi Critical

### RSK-001 — Database non disponibile (Critico)
**Scenario:** il database PostgreSQL va offline (crash, backup fallito, lock di lunga durata). 

**Azione immediata:**
- Controllare i log del DB e dello stack applicativo.
- Attivare la replica/backup più recente (dump + restore) se disponibile.
- Se il ripristino richiede > 30 minuti, abilitare temporaneamente database SQLite in modalità "offline" per preservare la funzionalità CRUD minima in locale.

**Ripristino:**
- Ripristinare lo stato più recente da backup (massimo 1h), riconciliare i dati inseriti in modalità offline.
- Verificare integrità e congruenza dei dati dopo il restore.

---

## 4. Raccomandazioni di Mitigazione Generali

- **Test di resilienza** (chaos testing) su DB e API per verificare retry e timeout.
- **Monitoraggio** con alert su errori 5xx e latenza > 500ms.
- **Revisioni di sicurezza** regolari (codice + dipendenze).
- **Documentazione chiara** dei prerequisiti di deploy (variabili d'ambiente, connessione DB, CORS).

---

> ℹ️  Iterazione 1/3 registrata in project-context.json.
