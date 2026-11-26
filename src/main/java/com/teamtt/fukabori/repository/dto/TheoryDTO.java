package com.teamtt.fukabori.repository.dto;

import java.time.LocalDateTime;

import com.teamtt.fukabori.entity.Theory;

public record TheoryDTO(
    Integer id,
    String title,
    String username,
    Integer movieId,
    String content,
    Integer favoriteCount,
    boolean isSpoiler,
    LocalDateTime createdAt
) {
    public static TheoryDTO convert(Theory theory) {
        return new TheoryDTO(
            theory.getId(),
            theory.getTitle(),
            theory.getUsername(),
            theory.getMovieId(),
            theory.getContent(),
            theory.getFavoriteCount(),
            theory.isSpoiler(),
            theory.getCreatedAt()
        );
    }
}
