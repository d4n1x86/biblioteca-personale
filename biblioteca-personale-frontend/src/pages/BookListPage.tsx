import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooks, useDeleteBook } from '../hooks/useBooks';
import { Book, ReadStatus } from '../types';

const DEFAULT_PAGE_SIZE = 20;

function StatusBadge({ status }: { status: ReadStatus }) {
  if (status === 'READ') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold bg-secondary-50 text-secondary-700">
        ✅ Letto
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold bg-primary-50 text-primary-700">
      🟢 Da leggere
    </span>
  );
}

function DeleteModal({
  book,
  onConfirm,
  onCancel,
}: {
  book: Book;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="bg-white rounded-xl shadow-xl w-[min(480px,95%)] overflow-hidden focus:outline-none">
        <div className="px-6 py-4 border-b border-neutral-300">
          <h2 id="delete-modal-title" className="text-lg font-semibold text-neutral-900">
            ⚠️ Conferma eliminazione
          </h2>
        </div>
        <div className="px-6 py-4">
          <p className="text-neutral-700">
            Vuoi eliminare il libro <strong>"{book.title}"</strong>?
          </p>
          <p className="text-sm text-neutral-500 mt-1">Questa azione non può essere annullata.</p>
        </div>
        <div className="px-6 py-4 border-t border-neutral-300 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center justify-center gap-2 font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 px-4 py-2 text-base bg-transparent text-primary-700 hover:bg-primary-50"
          >
            Annulla
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center justify-center gap-2 font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-error-500 px-4 py-2 text-base bg-error-500 text-white hover:bg-error-600"
          >
            Elimina
          </button>
        </div>
      </div>
    </div>
  );
}

export function BookListPage() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [readStatus, setReadStatus] = useState<ReadStatus | ''>('');
  const [page, setPage] = useState(0);
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

  const params = useMemo(
    () => ({
      title: title || undefined,
      author: author || undefined,
      readStatus: readStatus || undefined,
      page,
      size: DEFAULT_PAGE_SIZE,
      sort: 'createdAt,desc',
    }),
    [title, author, readStatus, page]
  );

  const { data, isLoading, isError } = useBooks(params);
  const deleteMutation = useDeleteBook();

  const handleDeleteConfirm = () => {
    if (!bookToDelete) return;
    deleteMutation.mutate(bookToDelete.id, { onSettled: () => setBookToDelete(null) });
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {bookToDelete && (
        <DeleteModal
          book={bookToDelete}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setBookToDelete(null)}
        />
      )}

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Page header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">📚 Biblioteca Personale</h1>
            {data && (
              <p className="text-sm text-neutral-500 mt-0.5">
                {data.totalElements} {data.totalElements === 1 ? 'libro' : 'libri'}
              </p>
            )}
          </div>
          <Link
            to="/books/new"
            className="inline-flex items-center justify-center gap-2 font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 px-4 py-2 text-base bg-primary-500 text-white hover:bg-primary-700 w-fit"
          >
            ➕ Aggiungi libro
          </Link>
        </div>

        {/* Search & filters */}
        <div className="bg-white border border-neutral-300 rounded-md shadow-sm px-4 py-3 mb-4 flex flex-wrap gap-3 items-end">
          <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
            <label className="text-sm font-medium text-neutral-900" htmlFor="filter-title">
              Titolo
            </label>
            <input
              id="filter-title"
              type="search"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setPage(0); }}
              placeholder="Cerca titolo..."
              className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
            />
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
            <label className="text-sm font-medium text-neutral-900" htmlFor="filter-author">
              Autore
            </label>
            <input
              id="filter-author"
              type="search"
              value={author}
              onChange={(e) => { setAuthor(e.target.value); setPage(0); }}
              placeholder="Cerca autore..."
              className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
            />
          </div>
          <div className="flex flex-col gap-1 min-w-[140px]">
            <label className="text-sm font-medium text-neutral-900" htmlFor="filter-status">
              Stato
            </label>
            <select
              id="filter-status"
              value={readStatus}
              onChange={(e) => { setReadStatus(e.target.value as ReadStatus); setPage(0); }}
              className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
            >
              <option value="">Tutti</option>
              <option value="TO_READ">Da leggere</option>
              <option value="READ">Letto</option>
            </select>
          </div>
        </div>

        {/* Book list */}
        {isLoading ? (
          <div className="text-center py-12 text-neutral-500">Caricamento...</div>
        ) : isError ? (
          <div className="text-center py-12 text-error-500">Errore nel caricamento dei libri.</div>
        ) : data?.content.length === 0 ? (
          <div className="text-center py-12 text-neutral-500">Nessun libro trovato.</div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden sm:block bg-white rounded-md shadow-sm border border-neutral-300 overflow-hidden mb-4">
              <table className="w-full text-sm">
                <thead className="bg-neutral-100 text-neutral-700 uppercase text-xs tracking-wide">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Titolo</th>
                    <th className="px-4 py-3 text-left font-semibold">Autore</th>
                    <th className="px-4 py-3 text-left font-semibold">Stato</th>
                    <th className="px-4 py-3 text-left font-semibold">Azioni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-300">
                  {data?.content.map((book) => (
                    <tr key={book.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-neutral-900">{book.title}</td>
                      <td className="px-4 py-3 text-neutral-700">{book.author}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={book.readStatus} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <Link
                            to={`/books/${book.id}/edit`}
                            aria-label={`Modifica ${book.title}`}
                            className="inline-flex items-center justify-center gap-1 text-sm font-medium rounded-md px-3 py-1.5 bg-neutral-100 text-neutral-900 hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-primary-500"
                          >
                            ✏️ Modifica
                          </Link>
                          <button
                            type="button"
                            onClick={() => setBookToDelete(book)}
                            aria-label={`Elimina ${book.title}`}
                            className="inline-flex items-center justify-center gap-1 text-sm font-medium rounded-md px-3 py-1.5 bg-error-50 text-error-700 hover:bg-error-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-error-500"
                          >
                            🗑️ Elimina
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden flex flex-col gap-3 mb-4">
              {data?.content.map((book) => (
                <div key={book.id} className="bg-white rounded-md shadow-sm border border-neutral-300 p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="font-semibold text-neutral-900">{book.title}</p>
                      <p className="text-sm text-neutral-500">{book.author}</p>
                    </div>
                    <StatusBadge status={book.readStatus} />
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Link
                      to={`/books/${book.id}/edit`}
                      className="flex-1 text-center text-sm font-medium rounded-md px-3 py-1.5 bg-neutral-100 text-neutral-900 hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      ✏️ Modifica
                    </Link>
                    <button
                      type="button"
                      onClick={() => setBookToDelete(book)}
                      className="flex-1 text-sm font-medium rounded-md px-3 py-1.5 bg-error-50 text-error-700 hover:bg-error-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-error-500"
                    >
                      🗑️ Elimina
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {(data?.totalPages ?? 1) > 1 && (
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  disabled={data?.first}
                  onClick={() => setPage((p) => Math.max(p - 1, 0))}
                  className="inline-flex items-center justify-center gap-2 font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 px-4 py-2 text-base bg-neutral-100 text-neutral-900 hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  ← Precedente
                </button>
                <span className="text-sm text-neutral-700">
                  Pagina {(data?.page ?? 0) + 1} di {data?.totalPages ?? 1}
                </span>
                <button
                  type="button"
                  disabled={data?.last}
                  onClick={() => setPage((p) => p + 1)}
                  className="inline-flex items-center justify-center gap-2 font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 px-4 py-2 text-base bg-neutral-100 text-neutral-900 hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Successiva →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
