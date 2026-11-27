package com.teamtt.fukabori.service.serviceImpl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.teamtt.fukabori.entity.Theory;
import com.teamtt.fukabori.repository.TheoryRepository;
import com.teamtt.fukabori.repository.dto.TheoryDTO;
import com.teamtt.fukabori.repository.dto.TheoryListResponse;
import com.teamtt.fukabori.service.TheoryService;

import lombok.RequiredArgsConstructor;

@Service 
@RequiredArgsConstructor 
public class TheoryServiceImpl implements TheoryService {

    private final TheoryRepository theoryRepository;

    @Override 
    public TheoryListResponse getTheoryList(Integer movieId) {
        List<Theory> theoryList = null;
        // movieIdはパラメータで受け取り、ない可能性もあるので分岐させる
        // @Queryを使ってSQL自体を操作する方法もあるらしいが、今回は分岐が少ないのでこれでいい
        if (movieId == null) {
            theoryList = theoryRepository.findAll();
        } else {
            theoryList = theoryRepository.findByMovieId(movieId);
        }

        List<TheoryDTO> dtoList = theoryList.stream()
                .map(theory -> TheoryDTO.convert(theory))
                .toList();
        return new TheoryListResponse(dtoList);
    }

    // 一件取得
    @Override 
    public TheoryDTO getTheory(Integer id) {
        Theory theory = theoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException());  // 今後カスタム例外で処理
        
        return TheoryDTO.convert(theory);
    }
}
