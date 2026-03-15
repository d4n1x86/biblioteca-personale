# Piano Componenti — biblioteca-personale

Questo documento mappa tutti i componenti software necessari per implementare l’applicazione **biblioteca-personale** (backend Spring Boot + frontend React) seguendo i requisiti funzionali **RF-001..RF-007** e i requisiti non funzionali **RNF-001..RNF-007**.

---

## Executive Summary

- **Backend Spring Boot:** 13 componenti principali (Entity, Repository, DTO, Mapper, Service, Controller, Config, Exception Handler)
- **Frontend React:** 14 componenti principali (Store, Service, Hooks, Pages, Components, UI Utilities)
- **Complessità stimata:** ~22 giorni uomo (S=0.5, M=1.5, L=4) con team small (stima aumentata +1 livello sui componenti che interagiscono con l’esterno)
- **Critical Path (più lunga sequenza di dipendenze):** `BookEntity → BookRepository → BookService → BookController → bookService → bookStore → LibraryPage` (~7.5g)

---

## Tracciabilità RF/RNF (sintesi)

- **RF-001 (Gestione libri):** Supportata da `BookService`, `BookController`, `bookService`, `bookStore`, `LibraryPage`, `BookFormModal`, `BookList`.
- **RF-002 (Ricerca libri):** Supportata da `BookService`, `BookController`, `bookService`, `useBooks`, `SearchBar`.
- **RF-003 (Stato di lettura):** Supportata da `BookService`, `BookController`, `bookService`, `bookStore`, `BookDetailPage`, `BookCard`.
- **RF-004 (Validazione):** Supportata da DTO (`BookCreateRequest`, `BookUpdateRequest`), `BookForm`, `useBookForm`, `GlobalExceptionHandler`.
- **RF-005 (UI responsive):** Supportata da `LibraryPage`, `BookList`, `BookCard`, `BookFormModal`.
- **RF-006 (Notifiche):** Supportata da `ToastProvider`, `bookService`, `GlobalExceptionHandler`.
- **RF-007 (Documentazione API):** Supportata da `OpenApiConfig`, `BookController`.

- **RNF-001 (Sicurezza CORS):** Supportata da `WebConfig`.
- **RNF-002 (Performance cache):** Supportata da `bookStore` (cache semplice) e `bookService` (limitazione chiamate).
- **RNF-003 (Scalabilità read-heavy):** Supportata da `BookRepository` (query ottimizzate), `bookService`.
- **RNF-004 (Manutenibilità):** Supportata da separazione chiara (Entity/DTO/Service/Controller) e testabilità dei componenti.
- **RNF-005 (Usabilità):** Supportata da `LibraryPage`, `BookFormModal`, `SearchBar`, `ToastProvider`.
- **RNF-006 (Affidabilità errori):** Supportata da `GlobalExceptionHandler`, `ConfirmDialog`, `ToastProvider`.
- **RNF-007 (Documentazione):** Supportata da `OpenApiConfig`, `BookController`, `API spec` generata.

---

## Componenti Backend

| Componente | Layer | Responsabilità | Dipendenze | Contratto / Interfaccia | RF/RNF | Complessità |
|-----------|-------|----------------|------------|-------------------------|--------|------------|
| `BookEntity` | Backend > Domain | Modello JPA della tabella `book` con campi `id`, `title`, `author`, `publishedAt`, `status`, `createdAt` | — | — | RNF-004 | S |
| `BookRepository` | Backend > Persistence | CRUD sul DB + query di ricerca (titolo/autore) e paginazione | `BookEntity` | Metodo `findByTitleContainingIgnoreCaseAndAuthorContainingIgnoreCase(...)` | RNF-003, RNF-004 | S |
| `BookCreateRequest` | Backend > API (DTO) | DTO per creazione libro (validazione campo obbligatorio) | — | JSON body schema: `{ title, author, publishedAt?, status? }` | RF-004, RNF-004 | S |
| `BookUpdateRequest` | Backend > API (DTO) | DTO per aggiornamento libro (validazione campo obbligatorio) | — | JSON body schema: `{ title?, author?, publishedAt?, status? }` | RF-004, RNF-004 | S |
| `BookResponse` | Backend > API (DTO) | DTO per risposta singolo libro | — | JSON schema: `{ id, title, author, publishedAt, status, createdAt }` | RF-001, RF-003 | S |
| `BookSummaryResponse` | Backend > API (DTO) | DTO per lista libri (riduce payload) | — | JSON schema: `{ id, title, author, status }` | RF-001, RF-002 | S |
| `BookMapper` | Backend > Mapping | Mappa Entity ↔ DTO (MapStruct) | `BookEntity`, DTO | `toEntity(BookCreateRequest)`, `toResponse(BookEntity)` | RNF-004 | M |
| `BookService` | Backend > Service | Logica di business: CRUD + ricerca + stato lettura. Limita esposizione di Entity. | `BookRepository`, `BookMapper` | Metodi: `createBook`, `updateBook`, `getBook`, `searchBooks`, `setReadStatus` | RF-001, RF-002, RF-003 | M |
| `BookController` | Backend > Controller | Espone REST API `/api/v1/books`. Gestisce richieste CRUD e ricerca. | `BookService` | Endpoint REST: `GET /api/v1/books`, `GET /api/v1/books/{id}`, `POST /api/v1/books`, `PUT /api/v1/books/{id}`, `DELETE /api/v1/books/{id}` | RF-001..RF-003, RF-007 | S |
| `WebConfig` | Backend > Config | Configura CORS (localhost:3000, produzione) e JSON serialization (JavaTime) | — | CORS allowed origins, Jackson JavaTime module | RNF-001 | S |
| `GlobalExceptionHandler` | Backend > Error Handling | Gestisce eccezioni di dominio e converte in ProblemDetail/HTTP | — | Rest error shape: `{ timestamp, status, error, message, path, details? }` | RNF-006, RNF-004 | M |
| `OpenApiConfig` | Backend > Config | Configura Springdoc per documentazione OpenAPI (Swagger UI) | — | OpenAPI metadata, path `/swagger-ui.html` | RF-007, RNF-007 | S |
| `ApplicationProperties` | Backend > Config | Mappa variabili ambiente (DB, CORS allowed origins) | — | Properties: `spring.datasource.*`, `app.cors.allowed-origins` | RNF-004 | S |

### Contratti/Interfacce Backend

- **REST API (BookController)**
  - `GET /api/v1/books` (query params: `title`, `author`, `status`, `page`, `size`) → `200 OK` `{ content: BookSummaryResponse[], totalPages, totalElements }`
  - `GET /api/v1/books/{id}` → `200 OK` `BookResponse` / `404 Not Found`
  - `POST /api/v1/books` → `201 Created` `BookResponse` / `400 Bad Request`
  - `PUT /api/v1/books/{id}` → `200 OK` `BookResponse` / `400 Bad Request` / `404 Not Found`
  - `DELETE /api/v1/books/{id}` → `204 No Content` / `404 Not Found`

- **Error Shape (Shared)**
  - `{ timestamp: string, status: number, error: string, message: string, path: string, details?: any }`

- **DTO Mapping**
  - `BookCreateRequest` → `BookEntity` (default `status` = `TO_READ`)
  - `BookEntity` → `BookResponse`

---

## Componenti Frontend

| Componente | Layer | Responsabilità | Dipendenze | Contratto / Interfaccia | RF/RNF | Complessità |
|-----------|-------|----------------|------------|-------------------------|--------|------------|
| `apiClient` | Frontend > Infrastructure | Axios instance con baseURL, timeout, interceptor error handling | axios | BaseURL `/api/v1`, error interceptor mappa `response.data` su `ApiError` | RNF-006 | M |
| `bookService` | Frontend > Service | Chiamate HTTP CRUD/search verso `/api/v1/books` | `apiClient` | Metodi: `fetchBooks(params)`, `fetchBook(id)`, `createBook(payload)`, `updateBook(id,payload)`, `deleteBook(id)` | RF-001..RF-003 | M |
| `bookStore` | Frontend > State | Stato globale libreria + fetch/update/delete + caching semplice | `bookService` | Stato shape: `{ books: BookSummary[], selectedBook?: Book, loading: boolean, error?: ApiError }` | RNF-002, RNF-003 | M |
| `useBooks` | Frontend > Hook | Hook che incapsula logica di fetch + loading + error + debounce ricerca | `bookStore` | Espone: `{ books, loading, error, search, refresh, selectBook }` | RF-002 | M |
| `useBookForm` | Frontend > Hook | Hook per gestione form libro (valori iniziali, submit, validation) | `bookService` | Espone: `{ values, errors, isSubmitting, handleChange, handleSubmit }` | RF-004 | M |
| `LibraryPage` | Frontend > Page | Pagina principale: mostra lista, ricerca, filtri, azioni CRUD | `useBooks`, `BookList`, `SearchBar`, `BookFormModal`, `ConfirmDialog` | Props: none (page-level route) | RF-001, RF-002, RNF-005 | M |
| `BookDetailPage` | Frontend > Page | Pagina di dettaglio libro (read-only + stato lettura) | `bookService`, `BookCard`, `ConfirmDialog` | Route params: `{ id }` | RF-003, RNF-005 | M |
| `BookList` | Frontend > UI | Organizza i `BookCard` in lista/tablatura ordinabile | `BookCard` | Props: `{ books: BookSummary[], onSelect(id), onDelete(id), onToggleStatus(id) }` | RF-001, RNF-005 | M |
| `BookCard` | Frontend > UI | Presenta dati di un libro (titolo, autore, stato, azioni) | — | Props: `{ book: BookSummary, onSelect, onDelete, onToggleStatus }` | RNF-005 | S |
| `BookFormModal` | Frontend > UI | Form per aggiungere/modificare libro (titolo, autore, data, stato) | `BookForm`, `useBookForm` | Props: `{ open, initialValues?, onClose, onSubmit }` | RF-001, RF-004 | M |
| `BookForm` | Frontend > UI | Component form (inputs + validazioni) usato dal modal e/o pagina | — | Props: `{ values, errors, onChange, onSubmit, isSubmitting }` | RF-004 | M |
| `SearchBar` | Frontend > UI | Campo di ricerca con debounce | — | Props: `{ value, onChange }` | RF-002 | S |
| `ConfirmDialog` | Frontend > UI | Dialog di conferma (eliminazione, operazioni distruttive) | — | Props: `{ open, title, description, onConfirm, onCancel }` | RNF-006 | S |
| `ToastProvider` | Frontend > UI | Notifiche toast per success/error | — | API: `toast.success(message)`, `toast.error(message)` | RNF-006 | S |

### Contratti/Interfacce Frontend

- **Shape degli oggetti Book (Shared BE/FE)**
  - `BookSummary` (FE): `{ id: string; title: string; author: string; status: "TO_READ" | "READ" }`
  - `Book` (FE): `{ id: string; title: string; author: string; publishedAt?: string; status: "TO_READ" | "READ"; createdAt: string }`

- **Store Shape (`bookStore`)**
  - `state`:
    - `books: BookSummary[]`
    - `selectedBook?: Book`
    - `loading: boolean`
    - `error?: ApiError`
  - `actions`:
    - `fetchBooks(params: { title?: string; author?: string; status?: string; page?: number; size?: number }): Promise<void>`
    - `fetchBook(id: string): Promise<void>`
    - `createBook(payload: BookCreatePayload): Promise<void>`
    - `updateBook(id: string, payload: BookUpdatePayload): Promise<void>`
    - `deleteBook(id: string): Promise<void>`
    - `setSelectedBook(book?: Book): void`

- **Service Methods (`bookService`)**
  - `fetchBooks(params: BookSearchParams): Promise<PagedResponse<BookSummary>>`
  - `fetchBook(id: string): Promise<Book>`
  - `createBook(payload: BookCreatePayload): Promise<Book>`
  - `updateBook(id: string, payload: BookUpdatePayload): Promise<Book>`
  - `deleteBook(id: string): Promise<void>`

- **API Error Shape (`ApiError`)**
  - `{ status: number; message: string; details?: any; path?: string }`

---

## Grafo Dipendenze Mermaid

```mermaid
graph BT
  subgraph Backend
    BookEntity --> BookRepository
    BookRepository --> BookService
    BookMapper --> BookService
    BookService --> BookController
    WebConfig
    GlobalExceptionHandler
    OpenApiConfig
    ApplicationProperties
  end

  subgraph Frontend
    apiClient --> bookService
    bookService --> bookStore
    bookStore --> useBooks
    bookStore --> useBookForm
    useBooks --> LibraryPage
    useBooks --> BookList
    LibraryPage --> SearchBar
    LibraryPage --> BookFormModal
    LibraryPage --> ConfirmDialog
    BookList --> BookCard
    BookFormModal --> BookForm
    BookDetailPage --> BookCard
    BookDetailPage --> ConfirmDialog
    ToastProvider
  end

  %% BE ↔ FE API calls
  BookController -.-> bookService
  BookController -.-> bookStore
  BookController -.-> apiClient
  BookService -.-> bookService
  BookService -.-> apiClient
```

---

## Critical Path (sequenza critica)

1. `BookEntity` (S = 0.5g)
2. `BookRepository` (S = 0.5g)
3. `BookService` (M = 1.5g)
4. `BookController` (S = 0.5g)
5. `bookService` (M = 1.5g)
6. `bookStore` (M = 1.5g)
7. `LibraryPage` (M = 1.5g)

**Totale stimato critical path:** 7.5 giorni

---

## Ordine di Sviluppo Consigliato

1. **Iterazione 1 — Fondamenta BE (2–3 giorni)**
   - `BookEntity`, `BookRepository`, `ApplicationProperties`, `WebConfig`, `GlobalExceptionHandler` (≈ 3.5g)
2. **Iterazione 2 — Business Logic BE (2–3 giorni)**
   - `BookMapper`, `BookService`, `BookController`, `OpenApiConfig` (≈ 4.5g)
3. **Iterazione 3 — Fondamenta FE (2–3 giorni)**
   - `apiClient`, `bookService`, `bookStore`, `ToastProvider` (≈ 4.5g)
4. **Iterazione 4 — UI FE (3–4 giorni)**
   - `LibraryPage`, `BookDetailPage`, `useBooks`, `useBookForm`, `BookList`, `BookCard`, `BookFormModal`, `SearchBar`, `ConfirmDialog` (≈ 6.5g)

> Nota: con team small, mantenere le interazioni tra BE/FE chiare e usare feature toggle o branch per integrare incrementi incrementali.

---

## Input per agenti successivi

- **→ code-generator:** Generare classi Java per: `BookEntity`, `BookRepository`, `BookService`, `BookController`, DTOs (`BookCreateRequest`, `BookUpdateRequest`, `BookResponse`, `BookSummaryResponse`), `BookMapper`, `WebConfig`, `GlobalExceptionHandler`, `OpenApiConfig`.
- **→ api-doc-generator:** Generare OpenAPI spec da `BookController` (endpoint CRUD + search) con schema `BookResponse` e parametri query `title`, `author`, `status`.
- **→ test-generator:** Creare unit test per `BookService` (mock `BookRepository`) e integration test per `BookController` (MockMvc + H2), più test E2E per i flussi di aggiunta/modifica/eliminazione libro.
- **→ ui-generator:** Generare boilerplate React con `bookStore` (Zustand), `bookService` (axios), `LibraryPage`, `BookFormModal`, e componenti `BookCard`, `SearchBar`.
