package com.biblioteca.personale.bibliotecapersonale.module.book.mapper;

import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookRequest;
import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookResponse;
import com.biblioteca.personale.bibliotecapersonale.module.book.entity.BookEntity;
import com.biblioteca.personale.bibliotecapersonale.module.book.dto.BookPatchRequest;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface BookMapper {

    BookResponse toResponse(BookEntity entity);

    BookEntity toEntity(BookRequest request);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntityFromRequest(BookRequest request, @MappingTarget BookEntity entity);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void patchEntityFromRequest(BookPatchRequest request, @MappingTarget BookEntity entity);
}
