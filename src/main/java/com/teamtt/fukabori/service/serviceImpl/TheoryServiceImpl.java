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
    public TheoryListResponse getTheoryList() {
        List<Theory> theoryList = theoryRepository.findAll();
        List<TheoryDTO> dtoList = theoryList.stream()
                .map(theory -> TheoryDTO.convert(theory))
                .toList();
        return new TheoryListResponse(dtoList);
    }

    @Override 
    public TheoryListResponse getTheoryList(Integer movieId) {
        // ここのmovieIdで検索する方法を調べる必要あり
        List<Theory> theoryList = theoryRepository.findAll();
        List<TheoryDTO> dtoList = theoryList.stream()
                .map(theory -> TheoryDTO.convert(theory))
                .toList();
        return new TheoryListResponse(dtoList);
    }
}
