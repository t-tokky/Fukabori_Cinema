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
    public static TheoryResponse from(Theory entity) {
        return new TheoryResponse(
            entity.getId(),
            entity.getTitle(),
            entity.getUsername(),
            entity.getMovieId(),
            entity.getContent(),
            entity.getFavoriteCount(),
            entity.isSpoiler(),
            entity.getCreatedAt()
        );
    }
}
