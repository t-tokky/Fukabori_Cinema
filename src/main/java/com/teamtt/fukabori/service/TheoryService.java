package com.teamtt.fukabori.service;

import com.teamtt.fukabori.repository.dto.request.TheoryRequest;
import com.teamtt.fukabori.repository.dto.response.TheoryResponse;
import com.teamtt.fukabori.repository.dto.response.TheoryResponseList;

public interface TheoryService {

    public TheoryResponseList getTheoryList(Integer movieId);

    public TheoryResponse getTheory(Integer id);

    public TheoryResponse createTheory(TheoryRequest request);

    public int incrementFavorite(Integer id);

    public int decrementFavorite(Integer id);
}
