package com.teamtt.fukabori.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.teamtt.fukabori.entity.Movie;

public interface MovieRepository extends JpaRepository<Movie, Integer> {
    
}
