# Stakeholder Mapping — biblioteca-personale

## 🎯 Scopo
Questa mappatura identifica i principali **stakeholder** del progetto `biblioteca-personale`, i loro interessi/obiettivi, il loro livello di influenza e il modo in cui sono coinvolti nei **requisiti** e **use case** esistenti.

---

## 🧭 Stakeholder principali

### 1) Utente finale (solo-user)
- **Ruolo:** persona che usa l’app per gestire la propria collezione di libri.
- **Interessi chiave:**
  - Aggiornare, cercare, visualizzare e marcare libri come letti/da leggere.
  - Interfaccia semplice, veloce, affidabile.
- **Influenza:** Media → il progetto è orientato all’esperienza utente; feedback diretto guida priorità e usabilità.
- **Coinvolgimento:** Validazione dei requisiti, test di usabilità, accettazione finale.
- **Use case correlati:** UC-001 → UC-007 (tutti).

---

### 2) Product Owner / Sponsor di progetto
- **Ruolo:** definisce visione, priorità, criteri di successo (es. "must have", "should have").
- **Interessi chiave:**
  - Realizzare una soluzione funzionale e mantenibile.
  - Rispettare vincoli tecnologici (Java/Spring Boot, React, PostgreSQL).
  - Rispettare requisiti non funzionali (performance, usabilità, sicurezza).
- **Influenza:** Alta → decide roadmap, scope e approvazione finale.
- **Coinvolgimento:** revisione dei requisiti, approvazione dei risultati, gestione delle ambiguità.
- **Use case correlati:** tutti i RF/UC di core (RF-001..RF-007, UC-001..UC-007).

---

### 3) Team di sviluppo (Backend + Frontend)
- **Ruolo:** implementa le funzionalità, gestisce architettura e manutenzione del codice.
- **Interessi chiave:**
  - Stabilità e manutenibilità del codice (modularità, separazione dei layer).
  - Chiarezza dei requisiti e criteri di accettazione.
  - Ambiente locale/deploy funzionante (Docker/CI).
- **Influenza:** Alta → decide soluzioni tecniche, struttura architetturale, librerie.
- **Coinvolgimento:** traduzione dei requisiti in implementazione, gestione delle ambiguità tecniche, test.
- **Use case correlati:** UC-001..UC-007 (implementazione dei flussi).

---

### 4) QA / Test e validazione
- **Ruolo:** verifica che le funzionalità funzionino come atteso e che i criteri di accettazione siano soddisfatti.
- **Interessi chiave:**
  - Test di regressione e dei flussi principali (CRUD, ricerca, filtri).
  - Verifica dei requisiti non funzionali (performance, usabilità, gestione errori).
- **Influenza:** Media → segnala bug, richiede chiarimenti/aggiornamenti ai requisiti.
- **Coinvolgimento:** definizione dei test case, esecuzione test, report su problemi.
- **Use case correlati:** tutti i casi (UC-001..UC-007), particolarmente i flussi alternativi.

---

### 5) Operazioni / DevOps
- **Ruolo:** gestisce l’ambiente di esecuzione (deploy, database, hosting).
- **Interessi chiave:**
  - Stabilità dell’ambiente (PostgreSQL, configurazione variabili d’ambiente).
  - Supporto per avvio locale (Docker, scripts).
  - Gestione di CORS/origini autorizzate, configurazione sicurezza base.
- **Influenza:** Media → definisce vincoli operativi e di deployment.
- **Coinvolgimento:** setup infrastruttura, pipeline CI/CD, gestione configurazioni.
- **Use case correlati:** non direttamente funzionale, ma legato ai RNF (RNF-006, RNF-005).

---

### 6) Designer UX/UI (se presente)
- **Ruolo:** definire layout responsive e usabilità.
- **Interessi chiave:**
  - Interfaccia responsiva su desktop/tablet/mobile.
  - Chiarezza nei flussi (aggiungi, modifica, elimina, ricerca).
- **Influenza:** Bassa/Media → orienta estetica e interazioni.
- **Coinvolgimento:** fornisce linee guida di stile, verifica usabilità.
- **Use case correlati:** UC-001..UC-007 (flussi utente e layout).

---

## 📌 Tabella riassuntiva (Stakeholder Matrix)

| Stakeholder | Ruolo principale | Interesse/obiettivo | Influenza | Coinvolgimento chiave |
|-------------|------------------|---------------------|-----------|-----------------------|
| Utente finale | Utilizzo dell’app | Usabilità & funzionalità core | Media | Validazione finale, feedback |
| Product Owner | Direzione prodotto | Rilasciare funzionalità richieste | Alta | Definizione requisiti, priorità |
| Team sviluppo | Implementazione | Qualità, manutenibilità | Alta | Sviluppo, architettura, risoluzione ambiguità |
| QA / Test | Verifica qualità | Conformità ai criteri | Media | Test flussi, bug report |
| Ops / DevOps | Infra & deploy | Ambiente stabile, configurazioni | Media | Setup, deploy, CORS/DB |
| Designer UX/UI | UI/UX | Usabilità responsive | Bassa/Media | Linee guida design |

---

## ✅ Raccomandazioni chiave (next steps)
1. **Confermare le origini CORS autorizzate** (ambiente locale vs produzione) per rimuovere l’ambiguità RNF-005.
2. **Allineare i breakpoint responsive** (es. mobile ≤480, tablet 768–1023, desktop ≥1024) per soddisfare RNF-002.
3. **Definire un canale di feedback utente** (anche informale) per iterare rapidamente sull’esperienza (core per un’app single-user).
