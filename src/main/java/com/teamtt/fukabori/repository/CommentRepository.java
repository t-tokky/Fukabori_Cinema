package com.teamtt.fukabori.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.teamtt.fukabori.entity.Comment;


public interface CommentRepository extends JpaRepository<Comment, Integer> {
    
    List<Comment> findByTheoryId(Integer theoryId);
}
