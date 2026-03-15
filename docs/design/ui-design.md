# UI/UX Design — biblioteca-personale

## 1. Introduzione

**Biblioteca-personale** è un'applicazione web che permette a un singolo utente di gestire la propria collezione di libri (CRUD). L’interfaccia deve essere moderna, semplice e accessibile, con un focus sulla facilità d’uso per operazioni comuni: aggiungere, cercare, filtrare, modificare e marcare lo stato di lettura dei libri.

**Target:** browser moderni (Chrome, Firefox, Edge, Safari) su desktop e tablet.

**Stack frontend atteso:** React 18 + Tailwind CSS.

---

## 2. Design System

### 2.1 Palette colori (Modern)
| Token | Colore | Uso principale |
|------|--------|---------------|
| `--color-primary-50` | #E8F2FF | background leggero, surface | 
| `--color-primary-100` | #C7DEFF | card / hover leggero |
| `--color-primary-500` | #3B82F6 | primary button, link, active |
| `--color-primary-700` | #1D4ED8 | primary button hover |
| `--color-primary-900` | #0B2A66 | focused state, header |
| `--color-secondary-500` | #10B981 | success, pill, badge |
| `--color-secondary-700` | #047857 | success hover |
| `--color-accent-500` | #F59E0B | warning, accent highlight |
| `--color-error-500` | #EF4444 | error messages, danger actions |
| `--color-neutral-50` | #F9FAFB | page background |
| `--color-neutral-100` | #F3F4F6 | surface, cards |
| `--color-neutral-300` | #D1D5DB | borders, dividers |
| `--color-neutral-700` | #374151 | body text |
| `--color-neutral-900` | #111827 | headings |

### 2.2 Tipografia
- **Font family principale:** `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- **Scala tipografica:**
  - `h1` (display): 2.5rem (40px), 700
  - `h2`: 2rem (32px), 700
  - `h3`: 1.5rem (24px), 600
  - `h4`: 1.25rem (20px), 600
  - `body-lg`: 1.125rem (18px), 500
  - `body`: 1rem (16px), 400
  - `body-sm`: 0.875rem (14px), 400
  - `caption`: 0.75rem (12px), 400
- **Line-height**: 1.5 per testo; 1.2 per heading.

### 2.3 Spacing & Layout
- Base unit: **8px (0.5rem)**
- Scala spacing: 4px (0.25rem), 8px (0.5rem), 12px (0.75rem), 16px (1rem), 24px (1.5rem), 32px (2rem), 40px (2.5rem), 48px (3rem), 64px (4rem).
- Grid: 12-column responsive grid per Tailwind.

### 2.4 Border radius
- `radius-none`: 0px
- `radius-sm`: 4px
- `radius-md`: 8px
- `radius-lg`: 16px
- `radius-full`: 9999px

### 2.5 Shadows
- `shadow-sm`: 0px 1px 2px rgba(0,0,0,0.05)
- `shadow-md`: 0px 4px 8px rgba(0,0,0,0.08)
- `shadow-lg`: 0px 10px 15px rgba(0,0,0,0.12)
- `shadow-xl`: 0px 20px 25px rgba(0,0,0,0.15)

### 2.6 Breakpoints
- **Mobile:** ≤ 640px
- **Tablet:** 641px – 1024px
- **Desktop:** ≥ 1025px

---

## 3. Pagine e Flussi Utente

### 3.1 Panoramica pagine (flussi principali)
- **Libreria (Lista libri)** — vista principale: ricerca, filtri, ordinamento, stato lettura rapido, azioni (modifica, elimina, dettaglio)
- **Aggiungi / Modifica libro** — form per inserire o aggiornare i dettagli di un libro
- **Dettaglio libro** — vista approfondita con tutte le informazioni e azioni contestuali
- **Modale di conferma** — conferma eliminazione

---

## 4. Wireframe (ASCII) per ogni pagina

### 4.1 📚 Libreria (Lista libri)
**Flusso:** utente apre l’app e vede la libreria, può cercare, filtrare, ordinare, marcare stato, modificare o eliminare.

```
┌─────────────────────────────────────────────────────────────────────────┐
│ 🏠 Biblioteca Personale                           [➕ Aggiungi libro]    │
│ --------------------------------------------------------------------- │
│ 🔍 Cerca... [Titolo/Autore]  │  [Filtro: Stato ▼]  │  [Ordina: Titolo ▼]   │
├─────────────────────────────────────────────────────────────────────────┤
│ ⭐ Mostrati 23 libri  |  [Tutti] [Da leggere] [Letti]  |  [🍽︎ Esporta CSV]  │
├─────────────────────────────────────────────────────────────────────────┤
│ [ ] (checkbox)  Titolo                     Autore           Stato  Azioni │
│ ──────────────────────────────────────────────────────────────────────── │
│ [ ]  Il nome della rosa              Umberto Eco      🟢 Da leggere  [✏️] [🗑️] │
│ [ ]  1984                             George Orwell    ✅ Letto     [✏️] [🗑️] │
│ [ ]  Il piccolo principe              Antoine de St.   🟢 Da leggere  [✏️] [🗑️] │
│ ...                                                                     │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

**Componenti principali:**
- Barra di ricerca + filtro (InputSearch + Select + Button)
- Tabella/Lista libri con righe cliccabili
- Stato lettura badge
- Azioni riga: Modifica, Elimina
- Pulsante “Aggiungi libro” fisso in header

### 4.2 ➕ Aggiungi / Modifica libro
**Flusso:** utente apre form per aggiungere/modificare un libro.

```
┌─────────────────────────────────────────────────────────────────────────┐
│ ← Torna alla libreria                  Aggiungi libro (o Modifica libro) │
├─────────────────────────────────────────────────────────────────────────┤
│ [Titolo]                       _________________________________         │
│ [Autore]                       _________________________________         │
│ [Data pubblicazione]           [ 2024-03-15 ]                        │
│ [Stato lettura]                ( ) Da leggere    ( ) Letto            │
│ [Note]                         _________________________________         │
│                               |                                 |      │
│                               |                                 |      │
│                               |_________________________________|      │
│                                                                         │
│ [⬅ Annulla]           [💾 Salva]                                       │
└─────────────────────────────────────────────────────────────────────────┘
```

**Componenti principali:**
- Form field (Label + Input / DatePicker / RadioGroup / Textarea)
- Bottoni primari e secondari
- Validazione inline (messaggi errore)

### 4.3 📖 Dettaglio libro
**Flusso:** utente visualizza informazioni complete e azioni contestuali.

```
┌─────────────────────────────────────────────────────────────────────────┐
│ ← Torna alla libreria                      Titolo libro                 │
│ --------------------------------------------------------------------- │
│ Autore:           Umberto Eco                                            │
│ Pubblicazione:    1980                                                   │
│ Stato:            🟢 Da leggere                                         │
│ Data aggiunta:    2025-03-01                                             │
│ Note:             Breve spiegazione sulla trama...                      │
│                                                                         │
│ [✏️ Modifica]  [🗑️ Elimina]                                               │
└─────────────────────────────────────────────────────────────────────────┘
```

**Componenti principali:**
- Informazioni chiave presentate con coppie label/valore
- Azioni primarie (Modifica) e secondarie (Elimina)
- Stato con badge colorato

### 4.4 🧨 Modale conferma eliminazione
```
┌──────────────────────────────────────────────┐
│ ⚠️ Conferma eliminazione                     │
│ Vuoi eliminare il libro “Il nome della rosa”? │
│ Questa azione non può essere annullata.      │
│                                              │
│ [Annulla]                        [Elimina]    │
└──────────────────────────────────────────────┘
```

**Componenti principali:**
- Modal overlay
- Titolo + messaggio (alert)
- Bottoni: Annulla (ghost), Elimina (danger)

---

## 5. Specifiche Componenti (Atomic Design)

### 5.1 Atoms

#### 5.1.1 Button (ButtonPrimary / ButtonSecondary / ButtonDanger)
**Props (TypeScript)**
```ts
interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}
```
**Tailwind classes**
- Base: `inline-flex items-center justify-center gap-2 font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2`
- Primary: `bg-primary-500 text-white hover:bg-primary-700 focus:ring-primary-500` 
- Secondary: `bg-neutral-100 text-neutral-900 hover:bg-neutral-200 focus:ring-primary-500`
- Danger: `bg-error-500 text-white hover:bg-error-600 focus:ring-error-500`
- Ghost: `bg-transparent text-primary-700 hover:bg-primary-50 focus:ring-primary-500`
- Sizes:
  - `sm`: `px-3 py-1.5 text-sm`
  - `md`: `px-4 py-2 text-base`
  - `lg`: `px-5 py-3 text-lg`

**Accessibilità**
- `aria-disabled` when disabled
- `aria-busy` when loading
- Ensure `type` default is `button` to avoid accidental form submission

---

#### 5.1.2 InputText
**Props (TypeScript)**
```ts
interface InputTextProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  error?: string;
  type?: 'text' | 'email' | 'search' | 'tel';
  required?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
}
```
**Tailwind classes**
- Container: `flex flex-col gap-1`
- Label: `text-sm font-medium text-neutral-900`
- Input: `w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-200 disabled:bg-neutral-50` 
- Error: `text-sm text-error-600 mt-1`

**Accessibilità**
- `aria-invalid={!!error}`
- `aria-describedby` pointing to error message id

---

#### 5.1.3 TextArea
**Props (TypeScript)**
```ts
interface TextAreaProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  rows?: number;
  error?: string;
  disabled?: boolean;
}
```
**Tailwind classes**
- Similar a InputText, con `min-h-[120px]` e `resize-vertical`.

---

#### 5.1.4 Badge / StatusChip
**Props (TypeScript)**
```ts
interface StatusBadgeProps {
  label: string;
  variant: 'default' | 'success' | 'warning' | 'error';
}
```
**Tailwind classes**
- Default: `inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold`
- Success: `bg-secondary-50 text-secondary-700`
- Warning: `bg-accent-50 text-accent-700`
- Error: `bg-error-50 text-error-700`

---

### 5.2 Molecules

#### 5.2.1 FormField
Composizione di Label + InputText/TextArea + helper/error.

**Props (TypeScript)**
```ts
interface FormFieldProps {
  id: string;
  label: string;
  helpText?: string;
  error?: string;
  children: ReactNode;
}
```
**Tailwind classes**
- Wrapper: `grid gap-1`
- Help text: `text-sm text-neutral-500`

---

#### 5.2.2 SearchBar
**Props (TypeScript)**
```ts
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
}
```
**Tailwind classes**
- Container: `flex items-center gap-2 bg-white border border-neutral-200 rounded-md px-3 py-2 shadow-sm`
- Input: `flex-1 bg-transparent outline-none`
- Clear button: icon button with `text-neutral-500 hover:text-neutral-700`

---

#### 5.2.3 TableRow / ListItem
**Props (TypeScript)**
```ts
interface BookRowProps {
  bookId: string;
  title: string;
  author: string;
  addedAt?: string;
  status: 'read' | 'to-read';
  onEdit: () => void;
  onDelete: () => void;
  onToggleStatus: () => void;
  onSelect?: () => void;
  selected?: boolean;
}
```
**Tailwind classes**
- Row: `grid grid-cols-[auto_1fr_1fr_180px_120px] gap-4 items-center py-3 px-4 hover:bg-neutral-50 rounded-md cursor-pointer`
- Selected: `bg-primary-50`
- Actions: icon buttons with `text-neutral-500 hover:text-neutral-900`

**Accessibilità**
- Each row as `role="row"` with cells `role="cell"` when in table format.
- Provide `aria-label` on row for screen readers: `aria-label="Libro ${title} di ${author}, stato ${status}"`.

---

### 5.3 Organisms

#### 5.3.1 PageHeader (AppBar)
**Props (TypeScript)**
```ts
interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string; onClick?: () => void }>;
}
```
**Tailwind classes**
- Container: `flex flex-col gap-2 md:flex-row md:items-center md:justify-between`
- Title: `text-xl font-semibold text-neutral-900`
- Subtitle: `text-sm text-neutral-500`

---

#### 5.3.2 Modal (Dialog)
**Props (TypeScript)**
```ts
interface ModalProps {
  isOpen: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  actions: ReactNode;
  children: ReactNode;
}
```
**Tailwind classes**
- Overlay: `fixed inset-0 bg-black/40 backdrop-blur-sm`
- Container: `fixed inset-x-0 top-1/4 mx-auto w-[min(600px,95%)] bg-white rounded-xl shadow-xl focus:outline-none`
- Header: `px-6 py-4 border-b border-neutral-200`
- Body: `px-6 py-4`
- Footer: `px-6 py-4 border-t border-neutral-200 flex justify-end gap-2`

**Accessibilità**
- Use `role="dialog"` and `aria-modal="true"`.
- Focus trap inside modal; return focus to triggering element on close.
- Close on ESC.

---

## 6. Responsive Design

| Breakpoint | Layout behavior | Notes |
|-----------|------------------|-------|
| Mobile (≤640px) | Single column; full-width list; header action in top-right; table becomes stacked cards. | Book rows become cards with summary + actions under (stacked). |
| Tablet (641–1024px) | Two-column list may appear; filters above list; actions inline. | Search + filters remain sticky top. |
| Desktop (≥1025px) | Full-width table with persistent header + actions; optional sidebar for filters. | Use 12-col grid to align form and detail views. |

### 6.1 Mobile adaptation (Libreria)
- List uses card design: title/author on top, status badge, actions below.
- Search bar fixed top; sticky header.
- Action bar at bottom for “Aggiungi libro”.

### 6.2 Tablet/Desktop adaptation (Dettaglio & Form)
- Layout split: form on left, help/preview/info on right (two columns) per breakpoint.
- On desktop, show validation errors inline, form fields grouped.

---

## 7. Linee guida Accessibilità (WCAG 2.1 AA)

### 7.1 Contrasto colore
- Tutti i testi principali devono avere contrasto ≥ 4.5:1 rispetto al background.
- I badge/etichette devono usare testo scuro su sfondo chiaro o viceversa per rispettare il contrasto.

### 7.2 Navigazione da tastiera
- Tutti i componenti interattivi (bottoni, link, campi modulo) devono essere raggiungibili con Tab.
- Focus visibile: `ring-2 ring-offset-2 ring-primary-500` sui componenti attivi.
- Modal: focus trap; ESC chiude.

### 7.3 ARIA e screen reader
- **Modale**: `role="dialog"`, `aria-labelledby` (titolo), `aria-describedby` (messaggio opzionale).
- **Sezioni**: `aria-label` o `aria-labelledby` per regioni logiche (es. `role="region"` con `aria-label="Libreria"`).
- **Bottoni azione**: provide `aria-label="Elimina libro Il nome della rosa"` for icon-only buttons.

### 7.4 Errori e feedback
- Error messages must be programmatically associated with inputs (`aria-describedby`).
- Success messages: toast with `role="status"` and `aria-live="polite"`.

---

## 8. Design Tokens (CSS + Tailwind)

### 8.1 CSS Variables (default)
```css
:root {
  --color-primary-50: #E8F2FF;
  --color-primary-100: #C7DEFF;
  --color-primary-500: #3B82F6;
  --color-primary-700: #1D4ED8;
  --color-primary-900: #0B2A66;

  --color-secondary-500: #10B981;
  --color-secondary-700: #047857;

  --color-accent-500: #F59E0B;
  --color-error-500: #EF4444;

  --color-neutral-50: #F9FAFB;
  --color-neutral-100: #F3F4F6;
  --color-neutral-300: #D1D5DB;
  --color-neutral-700: #374151;
  --color-neutral-900: #111827;

  --font-family-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-5: 24px;
  --spacing-6: 32px;
  --spacing-8: 48px;
  --spacing-10: 64px;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.12);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
}
```

### 8.2 Tailwind `tailwind.config.ts` (estensione)
```ts
import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'var(--color-primary-50)',
          100: 'var(--color-primary-100)',
          500: 'var(--color-primary-500)',
          700: 'var(--color-primary-700)',
          900: 'var(--color-primary-900)',
        },
        secondary: {
          500: 'var(--color-secondary-500)',
          700: 'var(--color-secondary-700)',
        },
        accent: {
          500: 'var(--color-accent-500)',
        },
        error: {
          500: 'var(--color-error-500)',
        },
        neutral: {
          50: 'var(--color-neutral-50)',
          100: 'var(--color-neutral-100)',
          300: 'var(--color-neutral-300)',
          700: 'var(--color-neutral-700)',
          900: 'var(--color-neutral-900)',
        },
      },
      fontFamily: {
        sans: ['var(--font-family-sans)'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
      },
      spacing: {
        1: 'var(--spacing-1)',
        2: 'var(--spacing-2)',
        3: 'var(--spacing-3)',
        4: 'var(--spacing-4)',
        5: 'var(--spacing-5)',
        6: 'var(--spacing-6)',
        8: 'var(--spacing-8)',
        10: 'var(--spacing-10)',
      },
    },
  },
  plugins: [],
} satisfies Config;
```

---

## 9. Linee guida per implementazione veloce
- **Componenti UI**: preferire componenti composibili (Button, Input, Modal, Badge, TableRow) e mantenere la logica del dominio (stato libro, ricerca, filtri) separata dai componenti di presentazione.
- **State management**: per l’app base, React `useState` e `useEffect` sono sufficienti; per funzionalità future, considerare `zustand` o `redux-toolkit`.
- **API integration**: centralizzare chiamate in un client `api/books.ts` con funzioni `getBooks`, `createBook`, `updateBook`, `deleteBook`.
- **Test**: usare `@testing-library/react` per i componenti interattivi (form, modale, lista filtrata) e garantire accessibilità (aria-label, focus management).

---

## 10. Glossario UI
- **Libro**: card o riga in tabella che rappresenta un volume
- **Stato lettura**: tag visuale (badge) che indica `Da leggere` o `Letto`
- **Form Field**: campo del modulo con etichetta + input + messaggio di errore
- **Toast**: notifica temporanea per azioni riuscite (es. “Libro salvato”).
