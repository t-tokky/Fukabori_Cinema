package com.teamtt.fukabori.repository.dto.request;

import com.teamtt.fukabori.entity.Comment;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record CommentRequest(
    @NotNull (message = "考察idが指定されていません。")
    @Positive (message = "無効な考察idです。")
    Integer theoryId,

    @Size (max = 20, message = "ユーザー名が長すぎます。")
    String username,

    @NotBlank (message = "コメント内容が入力されていません。")
    @Size (max = 140, message = "コメント内容が長すぎます。")
    String content
) {
    private static final String DEFAULT_COMMENT_USERNAME = "ななし";

    public Comment toEntity() {
        Comment entity = new Comment();

        entity.setTheoryId(this.theoryId());

        entity.setUsername(this.username() == null || this.username().isBlank()
                ? DEFAULT_COMMENT_USERNAME
                : this.username());
        
        entity.setContent(this.content());

        return entity;
    }
}
