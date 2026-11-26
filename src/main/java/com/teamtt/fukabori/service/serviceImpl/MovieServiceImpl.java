package com.teamtt.fukabori.service.serviceImpl;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.teamtt.fukabori.entity.Movie;
import com.teamtt.fukabori.repository.MovieRepository;
import com.teamtt.fukabori.repository.dto.MovieDTO;
import com.teamtt.fukabori.repository.dto.MovieListResponse;
import com.teamtt.fukabori.service.MovieService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor 
public class MovieServiceImpl implements MovieService{
    
    private final MovieRepository movieRepository;

    // titleの青線は、javaが型を実行まで確認できないので出ている警告
    // とりあえずはこのまま進めて、今後解決策を考える
    @Override 
    public MovieListResponse getMovieList() {
        List<Movie> movieList = movieRepository.findAll(Sort.by(Sort.Direction.ASC, "title"));
        List<MovieDTO> dtoList = movieList.stream()
                .map(movie -> MovieDTO.convert(movie))
                .toList();

        return new MovieListResponse(dtoList);
    }
}
