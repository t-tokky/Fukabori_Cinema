package com.teamtt.fukabori.repository.dto.response;

import java.util.List;

public record TheoryResponseList (
    List<TheoryResponse> theoryList,
    String movieTitle
){}
