package com.teamtt.fukabori.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.teamtt.fukabori.repository.dto.TheoryDTO;
import com.teamtt.fukabori.repository.dto.TheoryListResponse;
import com.teamtt.fukabori.service.TheoryService;

import lombok.RequiredArgsConstructor;


@RestController 
@RequestMapping ("/api/theories")
@RequiredArgsConstructor 
public class TheoryController {

    private final TheoryService theoryService;
    
    // パラメータで受け取ったほうがネタバレ防止のために表示を制限したりできる
    // 今はメソッドが対応してないので、とりあえずはmovieIdのみ受け取る
    // パラメータで受け取るならメソッド一つでもいいのかも(後から考える)
    @GetMapping
    public TheoryListResponse getTheoryList(@RequestParam(name = "movieId", required = false) Integer movieId) {
        return theoryService.getTheoryList(movieId);
    }

    @GetMapping("/{id}")
    public TheoryDTO getMethodName(@PathVariable(name = "id") Integer id) {
        return theoryService.getTheory(id);
    }
    
    
}
