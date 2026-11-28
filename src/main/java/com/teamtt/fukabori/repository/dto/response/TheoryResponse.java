package com.teamtt.fukabori.repository.dto.response;

import java.time.LocalDateTime;

import com.teamtt.fukabori.entity.Theory;

public record TheoryResponse(
    Integer id,
    String title,
    String username,
    Integer movieId,
    String content,
    Integer favoriteCount,
    boolean isSpoiler,
    LocalDateTime createdAt
) {
    public static TheoryResponse from(Theory theory) {
        return new TheoryResponse(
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
