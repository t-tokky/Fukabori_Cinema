package com.teamtt.fukabori.service.serviceImpl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.teamtt.fukabori.entity.Movie;
import com.teamtt.fukabori.repository.MovieRepository;
import com.teamtt.fukabori.repository.dto.response.MovieResponse;
import com.teamtt.fukabori.repository.dto.response.MovieResponseList;
import com.teamtt.fukabori.service.MovieService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor 
public class MovieServiceImpl implements MovieService{
    
    private final MovieRepository movieRepository;

    @Override 
    public MovieResponseList getMovieList() {
        // Directionはソート方法を一つのカラムに限定する場合に使う  複数ならSort.Order.xxxを使う
        // 型安全に行くならEntity::getフィールド で指定
        List<Movie> movieList = movieRepository.findAll(Sort.by(Sort.Direction.ASC, Movie::getTitle));
        List<MovieResponse> dtoList = movieList.stream()
                .map(movie -> MovieResponse.from(movie))
                .toList();

        return new MovieResponseList(dtoList);
    }

    @Override 
    public MovieResponseList searchMovieList(String query) {
        if (query == null || query.isBlank()) {
            return new MovieResponseList(new ArrayList<MovieResponse>());
        }

        List<MovieResponse> dtoList =  movieRepository.findTop10ByTitleContainingIgnoreCaseOrderByTitleAsc(query.trim())
                .stream()
                .map(movie -> MovieResponse.from(movie))
                .toList();

        return new MovieResponseList(dtoList);
    }
}
