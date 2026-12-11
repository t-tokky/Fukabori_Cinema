package com.teamtt.fukabori.service.serviceImpl;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.teamtt.fukabori.entity.Comment;
import com.teamtt.fukabori.repository.CommentRepository;
import com.teamtt.fukabori.repository.dto.request.CommentRequest;
import com.teamtt.fukabori.repository.dto.response.CommentPostResponse;
import com.teamtt.fukabori.repository.dto.response.CommentResponse;
import com.teamtt.fukabori.repository.dto.response.CommentResponseList;
import com.teamtt.fukabori.service.CommentService;

import lombok.RequiredArgsConstructor;

@Service 
@RequiredArgsConstructor 
public class CommentServiceImpl implements CommentService{

    private static final Sort sort = Sort.by(Sort.Direction.ASC, Comment::getCreatedAt, Comment::getId);

    private final CommentRepository commentRepository;

    @Override 
    public CommentResponseList getCommentList(Integer theoryId) {
        List<Comment> commentList = commentRepository.findByTheoryId(theoryId, sort);
        List<CommentResponse> dtoList = commentList.stream()
                .map(comment -> CommentResponse.form(comment))
                .toList();
        return new CommentResponseList(dtoList);
    }

    @Transactional 
    @Override 
    public CommentPostResponse createComment(CommentRequest request) {
        CommentResponse postComment = CommentResponse.form(commentRepository.save(request.toEntity()));
        Long commentCount = commentRepository.countByTheoryId(request.theoryId());
        return new CommentPostResponse(postComment, commentCount);
    }
}
