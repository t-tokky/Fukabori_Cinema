package com.teamtt.fukabori.repository.dto;

import com.teamtt.fukabori.entity.Movie;

public record MovieDTO(Integer id, String title) {
    // 詰め替えするためのメソッド
    public static MovieDTO convertToMovieDTO(Movie movie) {
        return new MovieDTO(movie.getId(), movie.getTitle());
    }
}
