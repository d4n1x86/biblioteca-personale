package com.biblioteca.personale.bibliotecapersonale.module.book.controller;

import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookPatchRequest;
import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookRequest;
import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookResponse;
import com.biblioteca.personale.bibliotecapersonale.module.book.entity.ReadStatus;
import com.biblioteca.personale.bibliotecapersonale.module.book.service.BookService;
import com.biblioteca.personale.bibliotecapersonale.shared.dto.PageResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    @GetMapping
    public ResponseEntity<PageResponse<BookResponse>> listBooks(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String author,
            @RequestParam(required = false) String readStatus,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt,desc") String sort
    ) {
        ReadStatus status = parseReadStatus(readStatus);
        Pageable pageable = PageRequest.of(page, size, Sort.by(parseSort(sort)));
        Page<BookResponse> result = bookService.getBooks(title, author, status, pageable);
        PageResponse<BookResponse> response = new PageResponse<>(
                result.getContent(),
                result.getNumber(),
                result.getSize(),
                result.getTotalElements(),
                result.getTotalPages(),
                result.isFirst(),
                result.isLast()
        );
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{bookId}")
    public ResponseEntity<BookResponse> getBook(@PathVariable UUID bookId) {
        return ResponseEntity.ok(bookService.getBookById(bookId));
    }

    @PostMapping
    public ResponseEntity<BookResponse> createBook(@Valid @RequestBody BookRequest request) {
        BookResponse created = bookService.createBook(request);
        return ResponseEntity.created(URI.create("/api/v1/books/" + created.id())).body(created);
    }

    @PutMapping("/{bookId}")
    public ResponseEntity<BookResponse> updateBook(@PathVariable UUID bookId,
                                                   @Valid @RequestBody BookRequest request) {
        return ResponseEntity.ok(bookService.updateBook(bookId, request));
    }

    @PatchMapping("/{bookId}")
    public ResponseEntity<BookResponse> patchBook(@PathVariable UUID bookId,
                                                  @RequestBody BookPatchRequest request) {
        return ResponseEntity.ok(bookService.patchBook(bookId, request));
    }

    @DeleteMapping("/{bookId}")
    public ResponseEntity<Void> deleteBook(@PathVariable UUID bookId) {
        bookService.deleteBook(bookId);
        return ResponseEntity.noContent().build();
    }

    private ReadStatus parseReadStatus(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        try {
            return ReadStatus.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    private Sort.Order[] parseSort(String sort) {
        if (sort == null || sort.isBlank()) {
            return new Sort.Order[]{Sort.Order.desc("createdAt")};
        }
        String[] parts = sort.split(",");
        if (parts.length == 2) {
            return new Sort.Order[]{new Sort.Order(Sort.Direction.fromString(parts[1]), parts[0])};
        }
        return new Sort.Order[]{Sort.Order.desc("createdAt")};
    }
}
