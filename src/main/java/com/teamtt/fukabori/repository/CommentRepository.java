package com.teamtt.fukabori.repository;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.NativeQuery;
import org.springframework.data.repository.query.Param;

import com.teamtt.fukabori.entity.Comment;


public interface CommentRepository extends JpaRepository<Comment, Integer> {
    
    List<Comment> findByTheoryId(Integer theoryId, Sort sort);

    Long countByTheoryId(Integer theoryId);

    @NativeQuery("""
       SELECT theory_id AS theoryId, COUNT(*) AS commentCount
       FROM comment
       WHERE theory_id IN (:theoryIds)
       GROUP BY theory_id
    """)
    List<TheoryCommentCount> countByTheoryIds(@Param("theoryIds") List<Integer> theoryIds);

    // コメント数を受け取るためのProjection
    interface TheoryCommentCount {
        Integer getTheoryId();
        Long getCommentCount();
    }
}
