# Use Case — biblioteca-personale

Questo documento contiene gli use case generati a partire dai requisiti funzionali dell'applicazione `biblioteca-personale`.

---

### UC-001 — Aggiungi nuovo libro
**Attore primario:** Utente
**Precondizioni:** L'utente ha aperto l'applicazione e si trova nella vista di gestione libreria.
**Trigger:** L'utente seleziona l'azione "Aggiungi libro".

**Flusso principale:**
1. L'utente apre il modulo di inserimento nuovo libro.
2. L'utente inserisce i campi richiesti: titolo, autore, data di pubblicazione (opzionale) e stato di lettura (predefinito: da leggere).
3. Il sistema valida che titolo e autore non siano vuoti.
4. Il sistema salva il libro nel database.
5. Il sistema aggiorna l'elenco dei libri mostrando il nuovo libro.

**Flusso alternativo — dati obbligatori mancanti:**
- 3a. Se titolo o autore sono vuoti, il sistema mostra un messaggio di errore e richiede all'utente di completare i campi obbligatori.

**Postcondizioni:** Il libro è salvato nella collezione e visibile nell'elenco.
**RF collegati:** RF-001

---

### UC-002 — Modifica libro esistente
**Attore primario:** Utente
**Precondizioni:** L'utente ha almeno un libro nella collezione e si trova nella vista di dettaglio o di modifica del libro.
**Trigger:** L'utente avvia l'azione "Modifica" su un libro esistente.

**Flusso principale:**
1. Il sistema mostra il modulo di modifica precompilato con i dati correnti del libro.
2. L'utente modifica uno o più campi (titolo, autore, data di pubblicazione, stato di lettura).
3. Il sistema valida che titolo e autore non siano vuoti.
4. Il sistema salva le modifiche nel database.
5. Il sistema conferma l'aggiornamento e aggiorna l'elenco o la vista di dettaglio.

**Flusso alternativo — dati obbligatori mancanti:**
- 3a. Se titolo o autore sono vuoti, il sistema mostra un messaggio di errore e richiede la compilazione dei campi obbligatori.

**Postcondizioni:** Le modifiche sono salvate e il libro aggiornato è visibile nella collezione.
**RF collegati:** RF-002

---

### UC-003 — Elimina libro
**Attore primario:** Utente
**Precondizioni:** L'utente ha almeno un libro nella collezione.
**Trigger:** L'utente seleziona l'azione di eliminazione su un libro.

**Flusso principale:**
1. Il sistema mostra una richiesta di conferma per l'eliminazione del libro.
2. L'utente conferma l'eliminazione.
3. Il sistema rimuove il libro dal database.
4. Il sistema aggiorna l'elenco dei libri per rimuovere il libro cancellato.

**Flusso alternativo — cancellazione annullata:**
- 2a. Se l'utente annulla, il sistema mantiene il libro e torna alla vista precedente senza modifiche.

**Postcondizioni:** Il libro non è più presente nella collezione.
**RF collegati:** RF-003

---

### UC-004 — Aggiorna stato di lettura
**Attore primario:** Utente
**Precondizioni:** La collezione contiene almeno un libro.
**Trigger:** L'utente sceglie di cambiare lo stato di lettura di un libro (da "da leggere" a "letto" o viceversa).

**Flusso principale:**
1. L'utente seleziona lo stato di lettura desiderato per un libro (dalla lista o dalla vista dettaglio).
2. Il sistema aggiorna lo stato di lettura del libro nel database.
3. Il sistema aggiorna la visualizzazione del libro per riflettere lo stato corrente.

**Flusso alternativo — modifica annullata:**
- 1a. Se l'utente annulla l'operazione (es. chiude la finestra di dettaglio senza salvare), il sistema mantiene lo stato precedente.

**Postcondizioni:** Lo stato di lettura del libro è aggiornato e visibile all'utente.
**RF collegati:** RF-004

---

### UC-005 — Cerca e filtra libri
**Attore primario:** Utente
**Precondizioni:** La collezione contiene almeno un libro.
**Trigger:** L'utente inserisce un testo nella barra di ricerca o nei filtri per titolo/autore.

**Flusso principale:**
1. L'utente inserisce un testo di ricerca per titolo, autore o entrambi.
2. Il sistema applica il filtro ai libri esistenti con match parziale e case-insensitive.
3. Il sistema mostra l'elenco dei libri che corrispondono al filtro.

**Flusso alternativo — nessun risultato:**
- 3a. Se non ci sono libri corrispondenti, il sistema mostra un messaggio "Nessun risultato" o suggerisce di rimuovere i filtri.

**Postcondizioni:** L'elenco mostra solo i libri che corrispondono ai criteri di ricerca.
**RF collegati:** RF-005

---

### UC-006 — Visualizza libreria
**Attore primario:** Utente
**Precondizioni:** L'utente ha aperto l'applicazione.
**Trigger:** L'utente accede alla pagina principale della libreria.

**Flusso principale:**
1. Il sistema recupera la lista dei libri dal database.
2. Il sistema mostra l'elenco dei libri con almeno titolo, autore, stato di lettura e data di aggiunta.
3. L'utente può ordinare l'elenco (es. per titolo, data di aggiunta).

**Flusso alternativo — elenco vuoto:**
- 2a. Se non ci sono libri, il sistema mostra un messaggio informativo e suggerisce di aggiungere un nuovo libro.

**Postcondizioni:** L'utente vede la lista aggiornata dei libri disponibili.
**RF collegati:** RF-006

---

### UC-007 — Visualizza dettaglio libro
**Attore primario:** Utente
**Precondizioni:** La collezione contiene almeno un libro.
**Trigger:** L'utente seleziona un libro dall'elenco per visualizzarne i dettagli.

**Flusso principale:**
1. Il sistema mostra la vista di dettaglio del libro selezionato.
2. La vista mostra tutte le informazioni memorizzate per il libro (titolo, autore, data di pubblicazione, stato di lettura, data di aggiunta, eventuali note).

**Flusso alternativo — libro non trovato:**
- 1a. Se il libro non esiste più (es. è stato cancellato da un altro dispositivo), il sistema mostra un messaggio di errore e ritorna all'elenco.

**Postcondizioni:** L'utente visualizza le informazioni complete del libro.
**RF collegati:** RF-007

---

## Tabella di tracciabilità RF → UC

| RF     | Priorità    | Use Case generati             |
|--------|-------------|-------------------------------|
| RF-001 | Must Have   | UC-001                        |
| RF-002 | Must Have   | UC-002                        |
| RF-003 | Must Have   | UC-003                        |
| RF-004 | Should Have | UC-004                        |
| RF-005 | Must Have   | UC-005                        |
| RF-006 | Must Have   | UC-006                        |
| RF-007 | Should Have | UC-007                        |
