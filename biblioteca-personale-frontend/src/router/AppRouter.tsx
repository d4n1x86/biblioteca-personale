import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { BookListPage } from '../pages/BookListPage';
import { BookFormPage } from '../pages/BookFormPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/books" replace />} />
      <Route path="/books" element={<BookListPage />} />
      <Route path="/books/new" element={<BookFormPage />} />
      <Route path="/books/:bookId/edit" element={<BookFormPage />} />
      <Route path="*" element={<div>Page not found</div>} />
    </Routes>
  );
}
