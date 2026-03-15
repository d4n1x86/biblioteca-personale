# Mappa Dipendenze — biblioteca-personale

> Questo documento descrive le dipendenze tra task e componenti per il piano di sviluppo. Serve a evidenziare il **critical path**, i blocchi principali e le opportunità di parallellizzazione.

---

## 🧠 Sintesi
- **Total tasks:** 33
- **Critical path (stimato):** TASK-001 → TASK-003 → TASK-004 → TASK-005 → TASK-007 → TASK-008 → TASK-023
- **Dipendenze esterne chiave:** Postgres (Docker), Browser/React (frontend runtime)
- **Stima di tempo su percorso critico:** ~12-14 giorni (inclusi test e validazione)

---

## 📦 Dipendenze tra task principali

### 1) Fondamenta Backend
- **TASK-001** (setup Spring Boot + dipendenze) → prerequisito per **TASK-003**, **TASK-004**, **TASK-005**, **TASK-009**
- **TASK-002** (Docker Compose + Postgres) → prerequisito per **TASK-003**, **TASK-004**, **TASK-005**, **TASK-009**
- **TASK-003** (entità `Libro` + migrazione DB) → necessario per **TASK-004**, **TASK-005**, **TASK-009**
- **TASK-004** (servizio CRUD + validazione) → dipendenza diretta di **TASK-005**, **TASK-009**
- **TASK-005** (controller REST GET/POST) → dipendenza per **TASK-007** (frontend chiede /books), **TASK-009** (test controller)

### 2) Fondamenta Frontend
- **TASK-006** (scaffold React) → prerequisito per **TASK-007**, **TASK-008**, **TASK-010**, **TASK-023**
- **TASK-007** (service API + lista base) → dipendenza diretta per **TASK-008** (pagina lista + stato) e **TASK-010** (test componente)
- **TASK-008** (lista libri UI) → supporta **TASK-016** (eliminazione), **TASK-017** (ricerca/filtri), **TASK-018** (toggle stato)

### 3) Test & Qualità Iterazione 1
- **TASK-009** (test backend) → dipende da **TASK-001/002/003/004/005**
- **TASK-010** (test frontend) → dipende da **TASK-006/007/008**

---

## ⛓️ Critical Path (Cammino Critico)
Il percorso più lungo e con minori opportunità di parallellizzazione per consegnare la prima demo è:

1. **TASK-001** (setup Spring Boot) ✅
2. **TASK-002** (Docker Compose + Postgres) ✅
3. **TASK-003** (entità `Libro` + migrazione DB) ✅
4. **TASK-004** (LibroService CRUD) ✅
5. **TASK-005** (LibroController GET/POST) ✅
6. **TASK-007** (API client + lista base) ✅
7. **TASK-008** (Pagina lista + stato) ✅
8. **TASK-023** (routing frontend) *(solo se si vuole subito navigare verso dettaglio)*

> Nota: la roadmap riduce rischio se la pipeline CI/QA (TASK-009/TASK-010) viene copiata in parallelo con gli sviluppi principali.

---

## 🔗 Dipendenze esterne (Third-party / Team)
- **PostgreSQL**: gestito via Docker Compose (**TASK-002**); assicura database disponibile per test e sviluppo.
- **Browser / React runtime**: necessario per sviluppo frontend; non sono richieste dipendenze esterne oltre a npm/yarn.
- **Tooling CI (es. GitHub Actions)**: implicito nel DoD (ciascuna iterazione), ma non mappato come task specifico; si assume configurato nel repo.

---

## ✅ Parallellizzazione consigliata
- Mentre il backend (TASK-001..TASK-005) viene implementato, il frontend (TASK-006..TASK-008) può partire in parallelo (richiede solo la definizione contrattuale di `/books`).
- I test (TASK-009/TASK-010) possono essere scritti in parallelo con lo sviluppo del codice, riducendo il tempo di stabilizzazione.
- TASK-012..TASK-021 (Iterazione 2) possono essere avviati mentre si completa TASK-010, poiché la base del CRUD è già presente.

---

## 🔍 Verifica di coerenza (dipendenze circolari)
Non sono state identificate dipendenze circolari nel piano: tutti i task dipendono da componenti precedenti (setup → domain → API → UI → test).

---

## 📌 Raccomandazioni rapide
- Stabilire subito il contratto API `/books` (schema JSON) per consentire al frontend di progredire indipendentemente.
- Validare la configurazione Docker Compose in CI per evitare “works on my machine”.
- Mantenere le task di infrastruttura (TASK-001/002/006) come prerequisiti non bloccanti per gli sviluppatori che possono lavorare su test e documentazione.
