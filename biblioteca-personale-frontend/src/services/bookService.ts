import { apiClient } from './apiClient';
import { Book, BookCreateRequest, BookPage } from '../types';

export const bookService = {
  list: async (params: { title?: string; author?: string; readStatus?: string; page?: number; size?: number; sort?: string }) => {
    const response = await apiClient.get<BookPage>('/books', { params });
    return response.data;
  },
  get: async (id: string) => {
    const response = await apiClient.get<Book>(`/books/${id}`);
    return response.data;
  },
  create: async (payload: BookCreateRequest) => {
    const response = await apiClient.post<Book>('/books', payload);
    return response.data;
  },
  update: async (id: string, payload: BookCreateRequest) => {
    const response = await apiClient.put<Book>(`/books/${id}`, payload);
    return response.data;
  },
  patch: async (id: string, payload: Partial<BookCreateRequest>) => {
    const response = await apiClient.patch<Book>(`/books/${id}`, payload);
    return response.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/books/${id}`);
  },
};
