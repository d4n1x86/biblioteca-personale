# biblioteca-personale

Applicazione per gestire la propria collezione di libri. Permette di aggiungere libri, segnarli come letti o da leggere, cercarli per titolo o autore.

## Stack Tecnologico

- **Backend:** Java 21 + Spring Boot 3.3
- **Frontend:** React 18
- **Database:** postgresql

## Struttura del Progetto

```
biblioteca-personale/
├── project-context.json        # Contesto e stato del progetto
├── docs/
│   ├── analysis/               # Requisiti, use cases, stakeholder, rischi
│   ├── design/                 # Architettura, DB schema, API spec, componenti
│   ├── planning/               # Task breakdown, stime, dipendenze
│   ├── implementation/         # Code review, refactor report
│   ├── testing/                # Coverage, E2E, QA report
│   └── documentation/          # README, API docs, changelog, technical writer
├── biblioteca-personale-backend/          # Codice Spring Boot
├── biblioteca-personale-frontend/         # Codice react
```

## Flusso di Sviluppo — AI Software Factory

Usa l'agente `orchestrator` per guidare il flusso:

```
Usa orchestrator con:
projectRoot: /home/d4n1x/myProjects/biblioteca
action: next
```

## Informazioni Progetto

- **Tipo:** web
- **Team:** small
- **Inizializzato:** 2026-03-15

## Avvio locale (Quick start)

1. Copia il file di ambiente e adattalo (opzionale):
   ```bash
   cp .env.example .env
   ```
2. Avvia l'infrastruttura (PostgreSQL + pgAdmin):
   ```bash
   make infra-up
   ```
3. Avvia il backend (Spring Boot):
   ```bash
   cd biblioteca-personale-backend && ./mvnw spring-boot:run
   ```
4. Avvia il frontend (React):
   ```bash
   cd biblioteca-personale-frontend && npm install && npm run dev
   ```

## Esecuzione completa via Docker Compose

Per avviare l'intera stack (backend + frontend + DB):

```bash
make dev-up
```

Per fermare tutto:

```bash
make dev-down
```
