package com.teamtt.fukabori.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.teamtt.fukabori.entity.Movie;

// JpaRepositoryのジェネリクスは操作対象のEntityとその主キーの型を指定する
public interface MovieRepository extends JpaRepository<Movie, Integer> {
    
}
