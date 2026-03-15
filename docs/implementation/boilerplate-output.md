# Boilerplate Generator Output (auto-generated)

## Executive Summary

- **Backend:** `biblioteca-personale-backend` (Spring Boot 3.3, Java 21, PostgreSQL, Flyway, OpenAPI generator)
- **Frontend:** `biblioteca-personale-frontend` (React 18, Vite, TypeScript, React Query)
- **Infrastructure:** `docker-compose.yml` + `.env.example` + `Makefile` for full local stack.

## Repository Backend — biblioteca-personale-backend

### File highlights

- `pom.xml`: Spring Boot dependencies, OpenAPI Generator plugin, MapStruct, Flyway.
- `src/main/java/com/biblioteca/personale/bibliotecapersonale/BibliotecaPersonaleApplication.java`: Spring Boot main class.
- `src/main/java/com/biblioteca/personale/bibliotecapersonale/module/book/`: Domain logic (entity, repository, service, controller, DTOs).
- `src/main/resources/db/migration/V1__init_schema.sql`: Flyway migration creating `books` table.
- `src/main/resources/application.yml`: Configures datasource via environment variables.
- `src/test/java/com/biblioteca/personale/bibliotecapersonale/BibliotecaPersonaleApplicationTest.java`: Spring context smoke test.

## Repository Frontend — biblioteca-personale-frontend

### File highlights

- `package.json` / `tsconfig.json` / `vite.config.ts`: Vite+React setup.
- `src/main.tsx` + `src/App.tsx`: entrypoint.
- `src/router/AppRouter.tsx`: routes for list + create/edit.
- `src/pages/BookListPage.tsx` / `src/pages/BookFormPage.tsx`: CRUD UI.
- `src/services/bookService.ts` + `src/hooks/useBooks.ts`: API integration using React Query.

## Infrastructure Docker

- `docker-compose.yml`: postgres, pgadmin, backend, frontend (NGINX) with healthchecks.
- `.env.example`: runtime variables for DB, JWT, CORS.
- `Makefile`: commands to manage infra and build.

## Quick Start (as generated)

1. Copy env: `cp .env.example .env`
2. Start infra: `make infra-up`
3. Start backend: `cd biblioteca-personale-backend && ./mvnw spring-boot:run`
4. Start frontend: `cd biblioteca-personale-frontend && npm install && npm run dev`
