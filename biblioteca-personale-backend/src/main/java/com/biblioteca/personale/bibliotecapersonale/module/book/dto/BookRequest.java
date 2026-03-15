package com.biblioteca.personale.bibliotecapersonale.module.book.dto;

import com.biblioteca.personale.bibliotecapersonale.module.book.entity.ReadStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record BookRequest(
        @NotBlank(message = "Il titolo è obbligatorio")
        @Size(max = 255)
        String title,
        @NotBlank(message = "L'autore è obbligatorio")
        @Size(max = 255)
        String author,
        LocalDate publishedDate,
        ReadStatus readStatus
) {
}
