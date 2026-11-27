package com.teamtt.fukabori.repository.dto.response;

import com.teamtt.fukabori.entity.Movie;

public record MovieResponse(Integer id, String title) {
    // 詰め替えするためのメソッド
    public static MovieResponse from(Movie movie) {
        return new MovieResponse(movie.getId(), movie.getTitle());
    }
}
