package com.teamtt.fukabori.repository.dto.response;

import java.time.LocalDateTime;

import com.teamtt.fukabori.entity.Theory;

public record TheoryResponse(
    Integer id,
    String title,
    String username,
    Integer movieId,
    String movieTitle,
    String content,
    Integer favoriteCount,
    Long commentCount,
    boolean isSpoiler,
    LocalDateTime createdAt
) {
    public static TheoryResponse from(Theory entity, String movieTitle, Long commentCount) {
        return new TheoryResponse(
            entity.getId(),
            entity.getTitle(),
            entity.getUsername(),
            entity.getMovieId(),
            movieTitle,
            entity.getContent(),
            entity.getFavoriteCount(),
            commentCount,
            entity.getIsSpoiler(),
            entity.getCreatedAt()
        );
    }
}
