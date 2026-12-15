package com.teamtt.fukabori.service;

import com.teamtt.fukabori.repository.dto.response.MovieResponseList;

public interface MovieService {

    public MovieResponseList getMovieList();

    public MovieResponseList searchMovieList(String query);
}
