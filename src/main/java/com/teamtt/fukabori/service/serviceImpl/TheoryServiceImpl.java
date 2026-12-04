package com.teamtt.fukabori.service.serviceImpl;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.teamtt.fukabori.entity.Theory;
import com.teamtt.fukabori.repository.CommentRepository;
import com.teamtt.fukabori.repository.CommentRepository.TheoryCommentCount;
import com.teamtt.fukabori.repository.TheoryRepository;
import com.teamtt.fukabori.repository.dto.request.TheoryRequest;
import com.teamtt.fukabori.repository.dto.response.TheoryResponse;
import com.teamtt.fukabori.repository.dto.response.TheoryResponseList;
import com.teamtt.fukabori.service.TheoryService;

import lombok.RequiredArgsConstructor;

@Service 
@RequiredArgsConstructor 
public class TheoryServiceImpl implements TheoryService {

    private final TheoryRepository theoryRepository;
    private final CommentRepository commentRepository;

    @Override 
    public TheoryResponseList getTheoryList(Integer movieId) {
        List<Theory> theoryList = null;
        // movieIdはパラメータで受け取り、ない可能性もあるので分岐させる
        // @Queryを使ってSQL自体を操作する方法もあるらしいが、今回は分岐が少ないのでこれでいい
        if (movieId == null) {
            theoryList = theoryRepository.findAll();
        } else {
            theoryList = theoryRepository.findByMovieId(movieId);
        }

        // 考察のid情報だけを取り出して、これをもとにcommentテーブルからコメント数をカウントする
        List<Integer> theoryIdList = theoryList.stream()
                .map(theory -> theory.getId())
                .toList();

        // コメント数を取得し、Mapに変換(検索スピードを向上させるため)
        List<TheoryCommentCount> commentCountList = commentRepository.countByTheoryIds(theoryIdList);
        Map<Integer, Long> commentCountMap = commentCountList.stream()
                .collect(Collectors.toMap(
                    count -> count.getTheoryId(),
                    count -> count.getCommentCount()
                ));

        List<TheoryResponse> dtoList = theoryList.stream()
                .map(theory -> TheoryResponse.from(
                    theory,
                    commentCountMap.getOrDefault(theory.getId(), 0L)))
                .toList();
        return new TheoryResponseList(dtoList);
    }

    // 一件取得
    @Override 
    public TheoryResponse getTheory(Integer id) {
        Theory theory = theoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException());  // TODO: 今後カスタム例外で処理
        
        return TheoryResponse.from(theory, commentRepository.countByTheoryId(id));
    }

    // requestをinsertして、成功すれば戻り値に登録した内容を返す
    @Transactional 
    @Override
    public TheoryResponse createTheory(TheoryRequest request) {
        return TheoryResponse.from(theoryRepository.save(request.toEntity()), 0L);
    }

    // いいねぇ数の増減処理
    // Serviceから返すときは後の工程(controller, フロント)がチェックしなくていいようにnullチェックを入れて間違いない状態で返す
    @Transactional 
    @Override
    public int incrementFavorite(Integer id) {
        // favoの追加処理
        int updated = theoryRepository.incrementFavorite(id);
        if (updated == 0) {  // 更新したレコードが0件なら例外を返す
            // TODO[例外処理]: カスタム例外に差し替える
            throw new IllegalArgumentException();
        }

        // 更新されたfavo数を返す(画面表示用)
        return theoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException())
                .getFavoriteCount();
    }

    @Transactional 
    @Override 
    public int decrementFavorite(Integer id) {
        int updated = theoryRepository.decrementFavorite(id);
        if (updated == 0) {
            // TODO[例外処理]: カスタム例外に差し替える
            throw new IllegalArgumentException();
        }

        return theoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException())
                .getFavoriteCount();
    }
}    
