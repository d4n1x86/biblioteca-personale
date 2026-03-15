import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { bookService } from '../services/bookService';
import { BookCreateRequest, ReadStatus } from '../types';

const inputClass =
  'w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none disabled:bg-neutral-50';
const labelClass = 'text-sm font-medium text-neutral-900';

export function BookFormPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();

  const isEdit = Boolean(bookId);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [readStatus, setReadStatus] = useState<ReadStatus>('TO_READ');
  const [isSubmitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!bookId) return;
    bookService
      .get(bookId)
      .then((book) => {
        setTitle(book.title);
        setAuthor(book.author);
        setPublishedDate(book.publishedDate ?? '');
        setReadStatus(book.readStatus);
      })
      .catch(() => {
        setError('Impossibile caricare il libro');
      });
  }, [bookId]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const payload: BookCreateRequest = {
      title,
      author,
      publishedDate: publishedDate || undefined,
      readStatus,
    };

    try {
      if (isEdit && bookId) {
        await bookService.update(bookId, payload);
      } else {
        await bookService.create(payload);
      }
      navigate('/books');
    } catch (e) {
      setError('Errore durante il salvataggio. Riprova.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Page header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => navigate('/books')}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary-700 hover:text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-md px-2 py-1"
          >
            ← Torna alla libreria
          </button>
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-6">
          {isEdit ? '✏️ Modifica libro' : '➕ Aggiungi libro'}
        </h1>

        <div className="bg-white rounded-md shadow-sm border border-neutral-300 px-6 py-6">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5">
              {/* Titolo */}
              <div className="grid gap-1">
                <label htmlFor="book-title" className={labelClass}>
                  Titolo <span className="text-error-500">*</span>
                </label>
                <input
                  id="book-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  maxLength={255}
                  placeholder="es. Il nome della rosa"
                  className={inputClass}
                />
              </div>

              {/* Autore */}
              <div className="grid gap-1">
                <label htmlFor="book-author" className={labelClass}>
                  Autore <span className="text-error-500">*</span>
                </label>
                <input
                  id="book-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  required
                  maxLength={255}
                  placeholder="es. Umberto Eco"
                  className={inputClass}
                />
              </div>

              {/* Data di pubblicazione */}
              <div className="grid gap-1">
                <label htmlFor="book-date" className={labelClass}>
                  Data di pubblicazione
                </label>
                <input
                  id="book-date"
                  type="date"
                  value={publishedDate}
                  onChange={(e) => setPublishedDate(e.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Stato di lettura */}
              <div className="grid gap-2">
                <span className={labelClass}>Stato di lettura</span>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="readStatus"
                      value="TO_READ"
                      checked={readStatus === 'TO_READ'}
                      onChange={() => setReadStatus('TO_READ')}
                      className="accent-primary-500 w-4 h-4"
                    />
                    <span className="text-sm text-neutral-900">🟢 Da leggere</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="readStatus"
                      value="READ"
                      checked={readStatus === 'READ'}
                      onChange={() => setReadStatus('READ')}
                      className="accent-primary-500 w-4 h-4"
                    />
                    <span className="text-sm text-neutral-900">✅ Letto</span>
                  </label>
                </div>
              </div>

              {/* Error */}
              {error && (
                <p role="alert" className="text-sm text-error-500 bg-error-50 rounded-md px-3 py-2 border border-error-500/30">
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/books')}
                  className="inline-flex items-center justify-center gap-2 font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 px-4 py-2 text-base bg-transparent text-primary-700 hover:bg-primary-50"
                >
                  ⬅ Annulla
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 px-4 py-2 text-base bg-primary-500 text-white hover:bg-primary-700 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Salvataggio...' : '💾 Salva'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
