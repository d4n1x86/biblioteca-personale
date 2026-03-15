package com.biblioteca.personale.bibliotecapersonale.module.book.dto;

import com.biblioteca.personale.bibliotecapersonale.module.book.entity.ReadStatus;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record BookResponse(
        UUID id,
        String title,
        String author,
        LocalDate publishedDate,
        ReadStatus readStatus,
        Instant createdAt,
        Instant updatedAt
) {
}
