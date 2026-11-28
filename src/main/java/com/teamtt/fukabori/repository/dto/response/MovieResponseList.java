package com.teamtt.fukabori.repository.dto.response;

import java.util.List;

// Jsonで配列をそのまま返すと変更時に破壊的な変更が必要になる
// そのため、このクラスでmoviesプロパティとしてMovie一覧を管理する
public record MovieResponseList(
    List<MovieResponse> movieList
) {}
