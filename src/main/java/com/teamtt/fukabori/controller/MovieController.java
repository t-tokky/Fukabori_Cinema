package com.teamtt.fukabori.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.teamtt.fukabori.repository.dto.response.MovieResponseList;
import com.teamtt.fukabori.service.MovieService;

import lombok.RequiredArgsConstructor;



@RestController 
@RequestMapping ("/api/movies")
@RequiredArgsConstructor
public class MovieController {

    private final MovieService movieService;

    @GetMapping
    public MovieResponseList getMovieList() {
        return movieService.getMovieList();
    }

    @GetMapping("/search")
    public MovieResponseList searchMovies(@RequestParam(defaultValue = "") String q) {
        return movieService.searchMovieList(q);
    }
    
    
}
