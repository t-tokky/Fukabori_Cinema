package com.teamtt.fukabori.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.teamtt.fukabori.repository.dto.request.CommentRequest;
import com.teamtt.fukabori.repository.dto.response.CommentPostResponse;
import com.teamtt.fukabori.repository.dto.response.CommentResponseList;
import com.teamtt.fukabori.service.CommentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;



@RestController 
// 現時点ではこれでいいが、今後putやdeleteを入れて階層が変わる可能性がある(/api/commnets/deleteなど)
@RequestMapping ("/api/theories/{theoryId}/comments")
@RequiredArgsConstructor 
public class CommentController {

    private final CommentService commentService;

    @GetMapping
    public CommentResponseList getCommentList(@PathVariable Integer theoryId) {
        return commentService.getCommentList(theoryId);
    }

    @PostMapping
    @ResponseStatus (HttpStatus.CREATED)
    public CommentPostResponse createComment(@Valid @RequestBody CommentRequest request) {
        return commentService.createComment(request);
    }
    
}
