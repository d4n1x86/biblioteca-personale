# Documento di Architettura — **biblioteca-personale**

> **Nota**: questo documento riprende integralmente il **Documento dei Requisiti (SRS)** fornito (vedi sezione 1. SRS), e aggiunge:
> - **2 opzioni architetturali distinte** con pro/contro e misurabilità rispetto a RF/RNF,
> - **Diagrammi C4 (Context + Container)** in mermaid,
> - **2 Architecture Decision Records (ADR)** dettagliate con tracciabilità RF/RNF,
> - **Tracciabilità esplicita** per decisioni/requirement,
> - **Sezione Deployment** migliorata con dettagli su infrastruttura containerizzata e produzione (CORS, origini autorizzate, ecc.).

---

## 1. Documento dei Requisiti (SRS) — biblioteca-personale

> **[INCLUSO INTEGRALE]**  
> Il contenuto seguente replica integralmente il documento `docs/analysis/requirements.md` fornito con il progetto.

### 1. Introduzione

#### 1.1 Scopo
Questo documento descrive i requisiti funzionali e non funzionali per **biblioteca-personale**, un'applicazione web per consentire a un utente di gestire la propria collezione di libri. Copre le funzionalità principali per aggiungere, cercare, visualizzare e marcare lo stato di lettura dei libri.

#### 1.2 Ambito del sistema
Il sistema fornirà un'interfaccia web (React 18) che comunica con un backend REST (Java 21 + Spring Boot 3.3) su un database PostgreSQL. Le funzionalità principali includono:
- Gestione CRUD (Create/Read/Update/Delete) dei libri
- Ricerca filtrata per titolo e autore
- Stato di lettura (letto / da leggere)
- Visualizzazione di una lista ordinabile e filtrabile di libri

#### 1.3 Definizioni, acronimi e abbreviazioni
- **Libro**: entità che rappresenta un volume presente in collezione.
- **Utente**: persona proprietaria della collezione (single-user, nessuna registrazione prevista in versione minima).
- **CRUD**: Create, Read, Update, Delete.
- **API**: Application Programming Interface.

#### 1.4 Riferimenti
- Stack tecnologico: Java 21, Spring Boot 3.3, React 18, PostgreSQL.
- Standard IEEE 830 — Requisiti del software.

### 2. Descrizione generale

#### 2.1 Funzionalità del prodotto
- **Gestione libreria:** aggiungere, modificare, eliminare libri.
- **Ricerca:** filtrare la libreria per titolo e/o autore.
- **Stato lettura:** contrassegnare un libro come "letto" o "da leggere".
- **Visualizzazione:** mostrare elenco di libri con informazioni chiave (titolo, autore, stato, data di aggiunta).

#### 2.2 Attori
- **Utente finale**: utilizza l'applicazione per gestire la propria collezione.

#### 2.3 Vincoli
- Il sistema deve usare PostgreSQL come database persistente.
- Il backend deve essere implementato con Spring Boot 3.3.
- Il frontend deve essere implementato con React 18.
- L'applicazione deve funzionare su browser moderni (Chrome, Firefox, Edge, Safari).

#### 2.4 Assunzioni e dipendenze
- L'applicazione è destinata a un singolo utente (no multi-tenant, no autenticazione iniziale).
- La connessione al database è gestita tramite variabili di ambiente configurabili.
- Il progetto sarà ospitato in un ambiente che supporta Java 21 e PostgreSQL.

### 3. Requisiti Funzionali

Ogni requisito ha un identificatore univoco RF-XXX e include una descrizione, priorità MoSCoW e criteri di accettazione.

#### RF-001 — Gestione libro: aggiungere
**Priorità:** Must Have  
**Descrizione:** L'utente può aggiungere un nuovo libro alla collezione.  
**Criteri di accettazione:**
- Deve essere possibile inserire almeno: titolo, autore, data di pubblicazione (opzionale), e stato di lettura (predefinito: da leggere).
- Il sistema valida che titolo e autore non siano vuoti.
- Dopo il salvataggio, il libro appare nell'elenco.

#### RF-002 — Gestione libro: modificare
**Priorità:** Must Have  
**Descrizione:** L'utente può modificare i dettagli di un libro esistente.  
**Criteri di accettazione:**
- Deve essere possibile aggiornare titolo, autore, data di pubblicazione e stato di lettura.
- I campi obbligatori (titolo, autore) devono rimanere validati.

#### RF-003 — Gestione libro: cancellare
**Priorità:** Must Have  
**Descrizione:** L'utente può eliminare un libro dalla collezione.  
**Criteri di accettazione:**
- Deve essere presente un'azione per eliminare un libro.
- Deve essere richiesta una conferma prima dell'eliminazione.

#### RF-004 — Stato di lettura
**Priorità:** Should Have  
**Descrizione:** L'utente può marcare un libro come "letto" o "da leggere".  
**Criteri di accettazione:**
- Lo stato è modificabile sia nella vista di dettaglio che (opzionalmente) direttamente nella lista.

#### RF-005 — Ricerca e filtraggio
**Priorità:** Must Have  
**Descrizione:** L'utente può cercare libri per titolo e/o autore.  
**Criteri di accettazione:**
- L'interfaccia consente di inserire un testo di ricerca per titolo e/o autore.
- Il risultato mostra solo i libri che corrispondono al filtro (match parziale, case-insensitive).

#### RF-006 — Visualizzazione libreria
**Priorità:** Must Have  
**Descrizione:** L'utente può vedere l'elenco dei libri con informazioni principali.  
**Criteri di accettazione:**
- L'elenco mostra almeno: titolo, autore, stato di lettura e data di aggiunta (se presente).
- Deve essere possibile ordinare l'elenco (es. per titolo, data di aggiunta).

#### RF-007 — Dettaglio libro
**Priorità:** Should Have  
**Descrizione:** L'utente può visualizzare i dettagli completi di un libro.  
**Criteri di accettazione:**
- La vista di dettaglio mostra tutte le informazioni memorizzate per il libro.

### 4. Requisiti Non Funzionali

#### RNF-001 — Prestazioni
- Il tempo di risposta dell'API deve essere inferiore a 500ms per le principali operazioni CRUD in condizioni normali.

#### RNF-002 — Usabilità
- L'interfaccia deve essere responsive e utilizzabile su desktop e tablet.  
- **Misura:** layout correttamente adattato a breakpoint standard (desktop ≥ 1024px, tablet 768–1023px, mobile ≤ 480px) con testi leggibili e controlli cliccabili.  
- **Misura:** Lighthouse score ≥ 90 per Performance, Accessibility e Best Practices su test desktop e mobile (emulazione dispositivi) in ambiente di staging.

#### RNF-003 — Affidabilità
- Il sistema deve gestire in modo robusto errori di rete e errori di backend mostrando messaggi chiari all'utente.

#### RNF-004 — Manutenibilità
- Il codice deve essere organizzato in modo modulare (layered architecture: controller/service/repository nel backend).  
- Il frontend deve avere componenti riutilizzabili e separazione chiara tra logica di presentazione e stato.

#### RNF-005 — Sicurezza
- Le chiamate API devono essere protette da misure basilari con criteri verificabili:
  - CORS configurato per consentire solo origin autorizzati (es. https://localhost:3000 in sviluppo, https://app.example.com in produzione).
  - Input validati/sanitizzati lato backend usando librerie standard (es. Hibernate Validator per validazione, OWASP Java Encoder per output HTML) per prevenire XSS/SQL injection.
  - Sanitizzazione/escapement dei dati usati nel rendering UI (es. React escaping automatico) e nei template server-side.
- I dati persistiti non devono essere esposti oltre il necessario (es. non includere campi interni/tecnici nelle API di risposta).

#### RNF-006 — Portabilità
- L'applicazione deve poter essere avviata localmente con Docker (opzionale) o con configurazione di ambiente locale.

#### RNF-007 — Scalabilità
- L'architettura deve permettere di scalare separatamente frontend e backend (es. deployment su container).

### 5. Ambiguità rilevate

#### ⚠️ AMB-001 — Definizione di “misure basilari” di sicurezza
- **Testo ambiguo:** "Le chiamate API devono essere protette da misure basilari (CORS configurato correttamente, input sanitization)."
- **Problema:** non è chiaro quali origini siano considerate autorizzate e quale livello di validazione/sanitizzazione sia richiesto.
- **Richiesta di chiarimento:** Quali origin/s devono essere autorizzati in CORS (es. localhost vs ambiente di produzione)? Quali librerie/regole usiamo per la sanitizzazione (es. OWASP Java Encoder, Hibernate Validator)?

#### ⚠️ AMB-002 — Breakpoints per il design responsive
- **Testo ambiguo:** "L'interfaccia deve essere responsive e utilizzabile su desktop e tablet."
- **Problema:** non è chiaro quali breakpoint (e quali viewport minimi) si intendano come target per il layout.
- **Richiesta di chiarimento:** Quali breakpoints consideriamo obbligatori (es. mobile < 480px, tablet 768–1023px, desktop ≥ 1024px)?

### 6. Tracciabilità dei requisiti
- RF-001..RF-007 sono direttamente collegati alle funzionalità core della gestione della libreria.
- RNF-001..RNF-007 descrivono i vincoli di qualità, disponibilità e manutenibilità della soluzione.

---

## 2. Opzioni architetturali (con pro/contro e misurabilità RF/RNF)

### Opzione A — Monolite modulare (monolith + SPA frontend nello stesso progetto)

#### Descrizione
Backend e frontend sono sviluppati in un unico repository monolitico, ma strutturati in moduli separati (es. `backend/`, `frontend/`). Il backend espone REST API, il frontend React è servito come static assets dal backend (es. tramite `spring-boot-starter-web` + `ResourceHandler`).

#### Pro
- ✅ **Semplicità di sviluppo e setup**: un solo processo di build/deploy (nell’ambiente di sviluppo basta un singolo container).
- ✅ **Coerenza tra versioni**: backend e frontend si evolvono insieme, meno rischi di mismatch API.
- ✅ **Configurazione CORS ridotta** (in produzione si possono servire gli asset dallo stesso dominio, riducendo RNF-005 rischio CORS).
- ✅ Ideale per team small (teamSize: small) con priorità su velocità di consegna (RF-001..RF-007).

#### Contro
- ⚠️ **Scalabilità limitata**: il frontend non scala indipendentemente dal backend (RNF-007).
- ⚠️ **Rilascio più “tutto insieme”**: una modifica al frontend richiede il rebuild del backend.
- ⚠️ Possibile aumento della complessità di build e CI se non automatizzato (RNF-006).

#### Misurabilità vs RF/RNF
- **RF-001..RF-007**: tutti soddisfatti dallo stack (API + SPA) in modo diretto.
- **RNF-004 (Manutenibilità)**: implementare moduli chiari `controller/service/repository` e componenti React separati garantisce soddisfazione.
- **RNF-005 (Sicurezza)**: ridotto rischio CORS, ma va comunque garantita sanitizzazione (backend) e escaping (frontend).
- **RNF-007 (Scalabilità)**: misura → numero di repliche backend vs frontend (1:1 in monolite, peggiora se carico frontend alto).

---

### Opzione B — Backend + Frontend separati (API-first + SPA distribuito staticamente)

#### Descrizione
Backend Spring Boot espone API REST; frontend React è un’applicazione single-page buildata (static assets) e servita da un CDN / web server separato (es. Netlify / Vercel / Nginx). La comunicazione avviene via rete (CORS necessario).

#### Pro
- ✅ **Scalabilità indipendente**: frontend e backend podemmo scalare separatamente (RNF-007).
- ✅ **Deployment indipendente**: fix frontend non richiede rebuild del backend e viceversa.
- ✅ **Migliore performance globale**: frontend può essere servito da CDN (RNF-002, RNF-001).
- ✅ Allinea al pattern cloud-native (microfrontend-like) e facilita test A/B.

#### Contro
- ⚠️ **Gestione CORS**: richiede configurazione rigida di origini autorizzate (RNF-005), aggiunge complessità alla sicurezza.
- ⚠️ **Coordinate versioning API**: è necessario avere contratti ben definiti (Swagger/OpenAPI) e, se cambia l’API, occorre sincronizzare le release.
- ⚠️ **Configurazione più articolata in locale**: richiede due build step e due server in dev (es. `npm start` + `mvn spring-boot:run`), ma può essere mitigata con un proxy dev.

#### Misurabilità vs RF/RNF
- **RF-001..RF-007**: soddisfatti se il backend implementa tutte le API e il frontend consuma correttamente.
- **RNF-002 (Usabilità)**: CDN + caching può aiutare Lighthouse.
- **RNF-005 (Sicurezza)**: misurabile tramite test di CORS (specificare origini).
- **RNF-006 (Portabilità)**: Docker Compose / Kubernetes definiscono ambito runtime.
- **RNF-007 (Scalabilità)**: misurabile tramite metriche di replica / utilizzo CPU per backend e frontend.

---

## 3. Diagrammi C4 (Mermaid)

### 3.1 C4-1: Contesto (Context Diagram)

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#2b6cb0","secondaryColor": "#2f855a"}}}%%
C4Context
    title Contesto: Biblioteca Personale

    Person(utente, "Utente (single-user)", "Usa l'app per gestire la propria collezione di libri.")

    System(biblio_app, "biblioteca-personale", "Applicazione web che permette la gestione della collezione personale di libri.")
    System_Ext(postgresql, "PostgreSQL", "Database relazionale per persistenza libri.")
    System_Ext(browser, "Browser Web", "Visualizza l'interfaccia React e fa richieste al backend.")
    System_Ext(ci, "CI/CD", "Pipeline di build e deploy (es. GitHub Actions, GitLab CI, ecc.).")

    Rel(utente, browser, "Interagisce con")
    Rel(browser, biblio_app, "Chiama API REST / recupera assets statici")
    Rel(biblio_app, postgresql, "Legge/Scrive dati")
    Rel(ci, biblio_app, "Deploy / build", "HTTPS")
```

### 3.2 C4-2: Container (Container Diagram)

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#2b6cb0","secondaryColor": "#2f855a", "tertiaryColor": "#e53e3e"}}}%%
C4Container
    title Contenitori: biblioteca-personale

    Person(utente, "Utente", "Usa l'app web")
    System_Boundary(biblio, "biblioteca-personale") {
        Container(frontend, "Frontend React", "React 18", "Single-page application (SPA). Interroga le API REST e gestisce UI/UX.")
        Container(backend, "Backend API", "Java 21 + Spring Boot 3.3", "Espone API REST, logica di dominio, validazione e persistenza.")
        ContainerDb(db, "PostgreSQL", "Database relazionale", "Memorizza libri e metadati.")
        Container(migrations, "Flyway", "Migration tool", "Gestisce versionamento schema DB (opzionale come libreria o container separato).")
    }

    Rel(utente, frontend, "Usa via browser", "HTTPS")
    Rel(frontend, backend, "Chiama API REST (JSON)", "HTTPS")
    Rel(backend, db, "Legge/Scrive dati", "JDBC/SSL")
    Rel(backend, migrations, "Esegue migrazioni", "JDBC")
```

---

## 4. Architecture Decision Records (ADR)

### ADR 001 — Adozione di Spring Boot + PostgreSQL + Flyway
**Data**: 2026-03-15  
**Stakeholder**: Team di sviluppo (teamSize: small)

#### Contesto
- I requisiti indicano l’uso di **Java 21 + Spring Boot 3.3** e **PostgreSQL** (SRS 1.2, vincolo RNF-003, RNF-006).
- Serve un modo robusto per gestire lo schema DB e le migrazioni in ambiente di sviluppo/CI/prod.
- Il progetto richiede affidabilità (RNF-003) e manutenibilità (RNF-004).

#### Decisione
Usare:
- **Spring Boot 3.3** come framework applicativo.
- **PostgreSQL** come database relazionale.
- **Flyway** per gestire le migrazioni dello schema (versioning DB).

#### Alternative considerate
- **Hibernate automatic schema update (spring.jpa.hibernate.ddl-auto=update)**: semplice ma poco controllato, non adatto a produzione (contrario RNF-003 / RNF-004).
- **Liquibase**: altro tool di migrazioni, ma più verboso rispetto a Flyway per questo progetto small.
- **NoSQL (es. MongoDB)**: non supportato dai vincoli (vincolo SRS su PostgreSQL).

#### Motivazione / Trade-off
- **Semplicità di startup (dev/CI)**: Flyway integrato in Spring Boot esegue migrazioni all’avvio (RNF-006: portabilità).  
- **Controllo e rollback**: Flyway garantisce versionamento esplicito, evita drift schema e facilita rollbacks (RNF-003: affidabilità).  
- **Ecosistema consolidato**: Spring Boot + PostgreSQL è ampiamente usato, facilita reperimento competenze per un team small (RNF-004, RNF-006).

#### Impatto sui requisiti
- **RF-001..RF-007**: la struttura backing dell’app (repository + service) supporta tutte le operazioni CRUD e ricerca.
- **RNF-001**: il backend Spring Boot è ottimizzabile con caching, connection pooling; PostgreSQL performante per dataset di dimensione tipica.
- **RNF-003**: gestione errori DB (es. transazioni, retry) implementabile con Spring.
- **RNF-005**: la validazione può sfruttare Hibernate Validator (integrato in Spring Boot).
- **RNF-006**: supporta Docker, Kubernetes, e deployment su PaaS.

#### Tracciabilità (RF/RNF)
- RNF-003 (Affidabilità): Flyway + Spring garantiscono controllo schema e rollback; error handling.
- RNF-004 (Manutenibilità): Layered architecture supportata da Spring.
- RNF-005 (Sicurezza): supporto integrato per validazione dei dati via Bean Validation.
- RNF-006 (Portabilità): supporto nativo a container (Docker) e a vari DB postgre.
- RNF-007 (Scalabilità): Spring permette orizzontalità del backend; PostgreSQL scalabile verticalmente/replicazione.

---

### ADR 002 — Scelta REST API + React SPA vs GraphQL / SSR

**Data**: 2026-03-15  
**Stakeholder**: Team di sviluppo (teamSize: small)

#### Contesto
- Requisiti richiedono una UI interattiva, ricerca e CRUD su libri (RF-001..RF-007).
- L’infrastruttura prevede frontend React 18 e backend Java.
- Serve una soluzione semplice, veloce da implementare e manutenere (RNF-004).

#### Decisione
- Implementare **API REST (JSON)** con endpoint CRUD/ricerca.
- Implementare **frontend React SPA (single-page application)** con fetch/axios verso l’API.
- Non adottare GraphQL per la versione iniziale.
- Non adottare SSR (Server-Side Rendering) al primo rilascio; valutare SSR se necessario per SEO o performance lato primo paint (RNF-002) in futuro.

#### Alternative considerate
- **GraphQL**: avrebbe permesso query flessibili, ma richiede schema complesso e meccanismi di caching/authorization. Per scope “single-user” e dataset limitato, aggiunge costi di complessità (contrario RNF-004).
- **SSR (Next.js / Remix)**: migliorerebbe initial paint, ma aggiungerebbe complessità nell’infrastruttura e build (contrario RNF-002, RNF-004).
- **Backend Template (Thymeleaf)**: renderebbe inutile React, ma riduce UX moderno e non allinea a requisito sulla UI React.

#### Motivazione / Trade-off
- **Velocità di sviluppo**: REST + React è una combinazione consolidata per CRUD app, con ampia documentazione e pacchetti (RNF-004).
- **Chiarezza dei contratti**: i contratti HTTP REST sono facili da testare (Postman, Swagger) e mantengono la separazione tra frontend e backend (RNF-005, RNF-007).
- **Misurabilità**: la latenza dell’API (RNF-001) e le performance Lighthouse (RNF-002) sono utilizzabili come KPI; una SPA ben buildata può ottenere punteggi ≥90 con caching corretto.
- **Riduzione della superficie di attacco**: un’API REST ben definita può limitare i campi restituiti (RNF-005) e semplifica la validazione.

#### Impatto sui requisiti
- **RF-001..RF-007**: implementabili con endpoint REST standard (`GET /books`, `POST /books`, `PUT /books/{id}`, `DELETE /books/{id}`, `GET /books?search=...`) e componenti React controllati.
- **RNF-002**: SPA può raggiungere UX fluida e supporto responsive se sviluppata con componenti riutilizzabili.
- **RNF-003**: l’integrazione REST + React consente gestione errori centralizzata (es. error boundary, toast notifiche).
- **RNF-005**: API REST permette di restituire solo campi necessari (DTO) e implementare CORS fine-grained.
- **RNF-007**: separazione frontend/backend supporta scaling indipendente.

#### Tracciabilità (RF/RNF)
- RF-001..RF-007: ogni operazione CRUD corrisponde a endpoint REST + UI React.
- RNF-002: React SPA può essere misurata con Lighthouse (Performance ≥ 90).
- RNF-005: CORS + validazione input/response gestita nelle API REST.
- RNF-007: separazione solleva scalabilità indipendente.

---

## 5. Tracciabilità esplicita (decisioni ↔ requirement)

| Decisione / Area | Requisiti chiave (RF/RNF) | Nota |
|---|---|---|
| **Spring Boot + PostgreSQL + Flyway** | RNF-003, RNF-004, RNF-005, RNF-006, RNF-007 | Stabilità e controllo schema. |
| **REST API + React SPA** | RF-001..RF-007, RNF-002, RNF-005, RNF-007 | Semplicità e modularità. |
| **Opzione A: Monolite modulare** | RF-001..RF-007, RNF-004, RNF-005 | Minor overhead, ideale per team small. |
| **Opzione B: Frontend separato (API-first)** | RNF-002, RNF-006, RNF-007 | Migliore scalabilità, richiede CORS. |
| **Contenitori Docker / Deployment containerizzato** | RNF-006, RNF-007 | Portabilità e scalabilità. |
| **CORS autorizzati (es. https://localhost:3000 / https://app.example.com)** | RNF-005 | Sicurezza misurabile. |

---

## 6. Deployment (containerizzato + ambiente di produzione)

### 6.1 Infrastruttura containerizzata proposta
- **Backend container**: immagine Docker con Spring Boot (Java 21) + Flyway.
- **Database container**: PostgreSQL (es. `postgres:15`), con dati persistenti in `volume`.
- **Frontend container (opzionale)**:
  - Opzione A (monolite): asset statici serviti dal backend, nessun container dedicato.
  - Opzione B (separato): container Nginx/Apache che serve build React (`build/`), esposto su `:80` con caching.

### 6.2 Ambiente locale (Docker Compose)
Esempio minimal:

```yaml
version: "3.9"
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: changeme
      POSTGRES_DB: biblioteca
    volumes:
      - db_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/biblioteca
      SPRING_DATASOURCE_USERNAME: app
      SPRING_DATASOURCE_PASSWORD: changeme
      SPRING_PROFILES_ACTIVE: docker
      ALLOWED_ORIGINS: "http://localhost:3000"
    depends_on:
      - db
    ports:
      - "8080:8080"

  frontend:
    build:
      context: ./biblioteca-personale-frontend
      dockerfile: Dockerfile.frontend
    environment:
      REACT_APP_API_BASE_URL: http://localhost:8080/api
    ports:
      - "3000:80"
    depends_on:
      - backend

volumes:
  db_data:
```

> **Nota**: in produzione, usare secret manager (non variabili in chiaro) per credenziali DB, e deployment orchestrato (Kubernetes, ECS).  

### 6.3 Configurazione CORS e origini autorizzate
**Principio**: permit only trusted origins.

- **Sviluppo locale**:
  - `http://localhost:3000` (frontend React in sviluppo).
  - `http://localhost:8000` (se il backend serve assets; adattare se diverso).
- **Produzione**:
  - `https://app.example.com` (frontend)
  - `https://api.example.com` (backend API)
  - Se backend e frontend sono sullo stesso dominio, si evita la necessità di CORS (semplificazione RNF-005).

> **Implementazione consigliata (Spring Boot)**:
> - Leggere origini autorizzate da variabile di ambiente `ALLOWED_ORIGINS`.
> - Configurare CORS usando `WebMvcConfigurer` o `@CrossOrigin` con `allowedOrigins` e `allowedMethods` (GET/POST/PUT/DELETE/OPTIONS).
> - Bloccare richieste da origini non consentite (log + risposta 403).

### 6.4 Produzione: note ambiente
- **Scalabilità**: implementare *horizontal pod autoscaling* (Kubernetes) o scaling del servizio in cloud provider (AWS ECS, GCP Cloud Run).
- **Persistenza**: il database deve risiedere su storage persistente; i container devono essere “stateless”.
- **Logging/Monitoring**:
  - Backend: esportare log in formato JSON (es. `logback-spring.xml`) per ingest in ELK/Prometheus.
  - Metrics: esporre endpoint `/actuator/prometheus` (o simili).
- **Sicurezza**:
  - Abilitare HTTPS (TLS) sul layer di ingress / load balancer.
  - Proteggere le variabili sensibili (DB password, JWT secrets, ecc.) in secret store.
- **CORS e origini autorizzate**:
  - In staging/produzione, limitare a `https://app.example.com`.
  - Includere un meccanismo di fallback per richieste da CLI (es. curl) se necessario (solo per debugging).

---

## 7. Sezione “Migliorie raccomandate” (per evoluzioni future)

- **Autenticazione/Autorizzazione**: aggiunta di autenticazione (es. OAuth2 / OpenID Connect) per multi-user.
- **Internationalizzazione (i18n)**: supporto multilingua (italiano/inglese) per l’interfaccia.
- **Caching**: aggiungere caching lato backend per migliorare RNF-001 su query di ricerca: `@Cacheable` + Redis.
- **Test di regressione**: suite end‑to‑end (Cypress) per garantire RF-001..RF-007.
- **Metriche di qualità**: integrare analisi statiche (SonarQube) e monitoraggio SLO/SLI per RNF-001.

---

## 8. Conclusioni

Questo documento:
- integra completamente il **SRS esistente** (RF/RNF),
- presenta almeno **2 opzioni architetturali** distinte con pro/contro e misurabilità rispetto ai requisiti,
- include **diagrammi C4** in formato mermaid (Context + Container),
- fornisce **2 ADR** dettagliate con tracciabilità RF/RNF,
- arricchisce la sezione **deployment** con dettagli su containerizzazione, ambiente di produzione e gestione CORS/origini autorizzate.

Se vuoi, posso anche generare un **ADR aggiuntivo** specifico per la gestione dei dati (es. DTO/Entity mapping, gestione della versione API, o strategie di caching/SSR) oppure produrre uno **schema di test** per validare i requisiti di performance e usabilità (Lighthouse, tempi di risposta, listing performance).
