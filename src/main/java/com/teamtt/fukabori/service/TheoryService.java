package com.teamtt.fukabori.service;

import com.teamtt.fukabori.repository.dto.TheoryDTO;
import com.teamtt.fukabori.repository.dto.TheoryListResponse;

public interface TheoryService {

    public TheoryListResponse getTheoryList(Integer movieId);

    public TheoryDTO getTheory(Integer id);
}
