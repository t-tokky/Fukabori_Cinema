package com.teamtt.fukabori.service;

import com.teamtt.fukabori.repository.dto.TheoryDTO;
import com.teamtt.fukabori.repository.dto.TheoryListResponse;

public interface TheoryService {
    // 範囲指定なし考察全件取得
    public TheoryListResponse getTheoryList();
    // 範囲指定あり考察全権取得
    public TheoryListResponse getTheoryList(Integer movieId);

    public TheoryDTO getTheory(Integer id);
}
