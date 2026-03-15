package com.biblioteca.personale.bibliotecapersonale.module.book.repository;

import com.biblioteca.personale.bibliotecapersonale.module.book.entity.BookEntity;
import com.biblioteca.personale.bibliotecapersonale.module.book.entity.ReadStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface BookRepository extends JpaRepository<BookEntity, UUID> {

    @Query("SELECT b FROM BookEntity b " +
            "WHERE b.deletedAt IS NULL " +
            "AND (cast(:title as String) IS NULL OR LOWER(b.title) LIKE LOWER(CONCAT('%', cast(:title as String), '%'))) " +
            "AND (cast(:author as String) IS NULL OR LOWER(b.author) LIKE LOWER(CONCAT('%', cast(:author as String), '%'))) " +
            "AND (cast(:readStatus as String) IS NULL OR b.readStatus = :readStatus)")
    Page<BookEntity> findAllFiltered(@Param("title") String title,
                                     @Param("author") String author,
                                     @Param("readStatus") ReadStatus readStatus,
                                     Pageable pageable);

    @Query("SELECT b FROM BookEntity b WHERE b.id = :id AND b.deletedAt IS NULL")
    Optional<BookEntity> findByIdAndNotDeleted(@Param("id") UUID id);
}
