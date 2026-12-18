package com.teamtt.fukabori.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.teamtt.fukabori.repository.dto.request.TheoryRequest;
import com.teamtt.fukabori.repository.dto.response.TheoryResponse;
import com.teamtt.fukabori.repository.dto.response.TheoryResponseList;
import com.teamtt.fukabori.service.TheoryService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;



@RestController 
@RequestMapping ("/api/theories")
@RequiredArgsConstructor 
public class TheoryController {

    private final TheoryService theoryService;
    
    // パラメータで受け取ったほうがネタバレ防止のために表示を制限したりできる
    // 今はメソッドが対応してないので、とりあえずはmovieIdのみ受け取る
    @GetMapping
    public TheoryResponseList getTheoryList(@RequestParam(name = "movieId", required = false) Integer movieId) {
        return theoryService.getTheoryList(movieId);
    }

    @GetMapping("/{id}")
    public TheoryResponse getTheory(@PathVariable(name = "id") Integer id) {
        return theoryService.getTheory(id);
    }
    
    @PostMapping
    @ResponseStatus (HttpStatus.CREATED)
    public TheoryResponse createTheory(@Valid @RequestBody TheoryRequest request) {
        return theoryService.createTheory(request);
    }
    
    // HttpStatusは200にしてフロントに更新後のデータを返すようにした(クリックと同時に値を表示内容を更新するため)
    @PostMapping ("/{id}/favorite")
    public int incrementFavorite(@PathVariable Integer id) {
        return theoryService.incrementFavorite(id);
    }
    
    // deleteも本来は204で値を返さないが、今回の目的はfavoの更新なので200で返す
    @DeleteMapping ("/{id}/favorite")
    public int decrementFavorite(@PathVariable Integer id) {
        return theoryService.decrementFavorite(id);
    }
}
