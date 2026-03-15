package com.biblioteca.personale.bibliotecapersonale.module.book.service;

import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookPatchRequest;
import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookRequest;
import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookResponse;
import com.biblioteca.personale.bibliotecapersonale.module.book.entity.ReadStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface BookService {

    Page<BookResponse> getBooks(String title, String author, ReadStatus readStatus, Pageable pageable);

    BookResponse getBookById(UUID id);

    BookResponse createBook(BookRequest request);

    BookResponse updateBook(UUID id, BookRequest request);

    BookResponse patchBook(UUID id, BookPatchRequest request);

    void deleteBook(UUID id);
}
