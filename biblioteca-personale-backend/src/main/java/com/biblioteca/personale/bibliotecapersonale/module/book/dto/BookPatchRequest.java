package com.biblioteca.personale.bibliotecapersonale.module.book.dto;

import com.biblioteca.personale.bibliotecapersonale.module.book.entity.ReadStatus;

import java.time.LocalDate;

public class BookPatchRequest {

    private String title;
    private String author;
    private LocalDate publishedDate;
    private ReadStatus readStatus;

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public LocalDate getPublishedDate() {
        return publishedDate;
    }

    public void setPublishedDate(LocalDate publishedDate) {
        this.publishedDate = publishedDate;
    }

    public ReadStatus getReadStatus() {
        return readStatus;
    }

    public void setReadStatus(ReadStatus readStatus) {
        this.readStatus = readStatus;
    }
}
