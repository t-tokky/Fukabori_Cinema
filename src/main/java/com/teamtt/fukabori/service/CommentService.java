package com.teamtt.fukabori.service;

import com.teamtt.fukabori.repository.dto.request.CommentRequest;
import com.teamtt.fukabori.repository.dto.response.CommentPostResponse;
import com.teamtt.fukabori.repository.dto.response.CommentResponseList;

public interface CommentService {

    public CommentResponseList getCommentList(Integer theoryId);

    public CommentPostResponse createComment(CommentRequest request);
}
