package com.teamtt.fukabori.repository.dto.response;

public record CommentPostResponse(
    CommentResponse commentResponse,
    Long commentCount
) {}
