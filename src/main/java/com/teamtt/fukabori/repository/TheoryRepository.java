package com.teamtt.fukabori.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.teamtt.fukabori.entity.Theory;


public interface TheoryRepository extends JpaRepository<Theory, Integer> {
    
    List<Theory> findByMovieId(Integer movieId);
}
