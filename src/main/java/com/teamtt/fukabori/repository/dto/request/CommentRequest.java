package com.teamtt.fukabori.repository.dto.request;

import com.teamtt.fukabori.entity.Comment;

public record CommentRequest(
    Integer theoryId,
    String username,
    String content
) {
    public Comment toEntity() {
        Comment entity = new Comment();

        entity.setTheoryId(this.theoryId());
        entity.setUsername(this.username());
        entity.setContent(this.content());

        return entity;
    }
}
