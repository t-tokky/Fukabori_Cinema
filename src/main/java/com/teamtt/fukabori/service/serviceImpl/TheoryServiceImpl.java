package com.teamtt.fukabori.service.serviceImpl;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.teamtt.fukabori.entity.Movie;
import com.teamtt.fukabori.entity.Theory;
import com.teamtt.fukabori.exception.ResourceNotFoundException;
import com.teamtt.fukabori.repository.CommentRepository;
import com.teamtt.fukabori.repository.CommentRepository.TheoryCommentCount;
import com.teamtt.fukabori.repository.MovieRepository;
import com.teamtt.fukabori.repository.TheoryRepository;
import com.teamtt.fukabori.repository.dto.request.TheoryRequest;
import com.teamtt.fukabori.repository.dto.response.TheoryResponse;
import com.teamtt.fukabori.repository.dto.response.TheoryResponseList;
import com.teamtt.fukabori.service.TheoryService;

import lombok.RequiredArgsConstructor;

@Service 
@RequiredArgsConstructor 
public class TheoryServiceImpl implements TheoryService {

    // 考察取得はフロントでのページ切り替え時に整合性を取るために降順固定(日時が同一ならidで決定)
    private static final Sort DEFAULT_SORT = Sort.by(Sort.Order.desc(Theory::getCreatedAt), Sort.Order.desc(Theory::getId));

    private final TheoryRepository theoryRepository;
    private final CommentRepository commentRepository;
    private final MovieRepository movieRepository;

    @Override 
    public TheoryResponseList getTheoryList(Integer movieId) {
        List<Theory> theoryList;
        String movieTitle = null;

        if (movieId == null) {
            theoryList = theoryRepository.findAll(DEFAULT_SORT);
        } else {
            movieTitle = movieRepository.findById(movieId)
                    .orElseThrow(() -> ResourceNotFoundException.of("映画", movieId))
                    .getTitle();
            theoryList = theoryRepository.findByMovieId(movieId, DEFAULT_SORT);
        }

        // 考察が一件も見つからなかった場合に空のリストを返す
        if (theoryList.isEmpty()) {
            return new TheoryResponseList(List.of(), movieTitle);
        }

        // 映画タイトルのMapで取得  
        // 特定の映画タイトルが指定されていればmovieTitleをそのまま使う
        Map<Integer, String> movieTitleMap = (movieId == null)
                ? buildMovieTitleMap(theoryList)
                : Map.of(movieId, movieTitle);
        // 考察へのコメント数をMapで取得
        Map<Integer, Long> commentCountMap = buildCommentCountMap(theoryList);

        List<TheoryResponse> dtoList = theoryList.stream()
                .map(theory -> TheoryResponse.from(
                    theory,
                    movieTitleMap.get(theory.getMovieId()),
                    commentCountMap.getOrDefault(theory.getId(), 0L)))
                .toList();
        return new TheoryResponseList(dtoList, movieTitle);
    }

    // 一件取得
    @Override 
    public TheoryResponse getTheory(Integer id) {
        Theory theory = theoryRepository.findById(id)
                .orElseThrow(() -> ResourceNotFoundException.of("考察", id));
        
        String movieTitle = movieRepository.findById(theory.getMovieId())
                .orElseThrow(() -> ResourceNotFoundException.of("映画", theory.getMovieId()))
                .getTitle();
        
        return TheoryResponse.from(theory, movieTitle, commentRepository.countByTheoryId(id));
    }

    // requestをinsertして、成功すれば戻り値に登録した内容を返す
    @Transactional 
    @Override
    public TheoryResponse createTheory(TheoryRequest request) {
        Movie movie = movieRepository.findById(request.movieId())
                .orElseThrow(() -> ResourceNotFoundException.of("映画", request.movieId()));

        Theory savedTheory = theoryRepository.save(request.toEntity());

        return TheoryResponse.from(savedTheory, movie.getTitle(), 0L);
    }

    // いいねぇ数の増減処理
    // Serviceから返すときは後の工程(controller, フロント)がチェックしなくていいようにnullチェックを入れて間違いない状態で返す
    @Transactional 
    @Override
    public int incrementFavorite(Integer id) {
        // favoの追加処理
        int updated = theoryRepository.incrementFavorite(id);
        if (updated == 0) {  // 更新したレコードが0件なら例外を返す
            throw ResourceNotFoundException.of("考察", id);
        }

        // 更新されたfavo数を返す(画面表示用)
        return theoryRepository.findById(id)
                .orElseThrow(() -> ResourceNotFoundException.of("考察", id))
                .getFavoriteCount();
    }

    @Transactional 
    @Override 
    public int decrementFavorite(Integer id) {
        int updated = theoryRepository.decrementFavorite(id);
        if (updated == 0) {
            throw ResourceNotFoundException.of("考察", id);
        }

        return theoryRepository.findById(id)
                .orElseThrow(() -> ResourceNotFoundException.of("考察", id))
                .getFavoriteCount();
    }

    // 映画のidとtitleのmapオブジェクトを取得する
    private Map<Integer, String> buildMovieTitleMap(List<Theory> theoryList) {
        List<Integer> movieIdList = theoryList.stream()
                .map(theory -> theory.getMovieId())
                .distinct()  // 重複をなくす
                .toList();

        List<Movie> movieTitleList = movieRepository.findAllById(movieIdList);

        return movieTitleList.stream()
                .collect(Collectors.toMap(
                    movie -> movie.getId(), 
                    movie -> movie.getTitle()
                ));
    }

    private Map<Integer, Long> buildCommentCountMap(List<Theory> theoryList) {
        // 考察のid情報だけを取り出して、これをもとにcommentテーブルからコメント数をカウントする
        List<Integer> theoryIdList = theoryList.stream()
                .map(theory -> theory.getId())
                .toList();

        // コメント数を取得し、Mapに変換(検索スピードを向上させるため)
        List<TheoryCommentCount> commentCountList = commentRepository.countByTheoryIds(theoryIdList);
        return commentCountList.stream()
                .collect(Collectors.toMap(
                    count -> count.getTheoryId(),
                    count -> count.getCommentCount()
                ));
    } 

}    
