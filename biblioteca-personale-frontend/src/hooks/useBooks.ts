import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookService } from '../services/bookService';
import { Book, BookCreateRequest, BookPage } from '../types';

export function useBooks(params: { title?: string; author?: string; readStatus?: string; page?: number; size?: number; sort?: string }) {
  return useQuery<BookPage, Error>({
    queryKey: ['books', params],
    queryFn: () => bookService.list(params),
  });
}

export function useCreateBook() {
  const queryClient = useQueryClient();
  return useMutation<Book, Error, BookCreateRequest>({
    mutationFn: (payload) => bookService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
}

export function useUpdateBook() {
  const queryClient = useQueryClient();
  return useMutation<Book, Error, { id: string; payload: BookCreateRequest }>({
    mutationFn: ({ id, payload }) => bookService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
}

export function useDeleteBook() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: (id) => bookService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
}
