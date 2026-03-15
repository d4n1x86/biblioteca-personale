package com.biblioteca.personale.bibliotecapersonale.module.book.service;

import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookPatchRequest;
import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookRequest;
import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookResponse;
import com.biblioteca.personale.bibliotecapersonale.module.book.entity.BookEntity;
import com.biblioteca.personale.bibliotecapersonale.module.book.entity.ReadStatus;
import com.biblioteca.personale.bibliotecapersonale.module.book.mapper.BookMapper;
import com.biblioteca.personale.bibliotecapersonale.module.book.repository.BookRepository;
import com.biblioteca.personale.bibliotecapersonale.shared.exception.ResourceNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class BookServiceImpl implements BookService {

    private final BookRepository bookRepository;
    private final BookMapper bookMapper;

    @Override
    public Page<BookResponse> getBooks(String title, String author, ReadStatus readStatus, Pageable pageable) {
        return bookRepository.findAllFiltered(title, author, readStatus, pageable)
                .map(bookMapper::toResponse);
    }

    @Override
    public BookResponse getBookById(UUID id) {
        return bookRepository.findByIdAndNotDeleted(id)
                .map(bookMapper::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + id));
    }

    @Override
    public BookResponse createBook(BookRequest request) {
        BookEntity entity = bookMapper.toEntity(request);
        entity.setReadStatus(request.readStatus() == null ? ReadStatus.TO_READ : request.readStatus());
        BookEntity saved = bookRepository.save(entity);
        return bookMapper.toResponse(saved);
    }

    @Override
    public BookResponse updateBook(UUID id, BookRequest request) {
        BookEntity entity = bookRepository.findByIdAndNotDeleted(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + id));
        bookMapper.updateEntityFromRequest(request, entity);
        entity.setReadStatus(request.readStatus() == null ? ReadStatus.TO_READ : request.readStatus());
        BookEntity updated = bookRepository.save(entity);
        return bookMapper.toResponse(updated);
    }

    @Override
    public BookResponse patchBook(UUID id, BookPatchRequest request) {
        BookEntity entity = bookRepository.findByIdAndNotDeleted(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + id));
        bookMapper.patchEntityFromRequest(request, entity);
        BookEntity updated = bookRepository.save(entity);
        return bookMapper.toResponse(updated);
    }

    @Override
    public void deleteBook(UUID id) {
        BookEntity entity = bookRepository.findByIdAndNotDeleted(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + id));
        entity.setDeletedAt(java.time.Instant.now());
        bookRepository.save(entity);
    }
}
