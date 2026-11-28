package com.teamtt.fukabori.service;

import com.teamtt.fukabori.repository.dto.request.CommentRequest;
import com.teamtt.fukabori.repository.dto.response.CommentResponse;
import com.teamtt.fukabori.repository.dto.response.CommentResponseList;

public interface CommentService {

    public CommentResponseList getCommentList(Integer theoryId);

    public CommentResponse createComment(CommentRequest request);
}
