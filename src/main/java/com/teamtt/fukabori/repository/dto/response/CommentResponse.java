package com.teamtt.fukabori.repository.dto.response;

import java.time.LocalDateTime;

import com.teamtt.fukabori.entity.Comment;

public record CommentResponse(
    Integer id, 
    Integer theoryId, 
    String username, 
    String content,
    LocalDateTime createdAt
) {
    public static CommentResponse form (Comment entity) {
        return new CommentResponse(
            entity.getId(),
            entity.getTheoryId(),
            entity.getUsername(),
            entity.getContent(),
            entity.getCreatedAt()
        );
    }
}
