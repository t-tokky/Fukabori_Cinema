package com.teamtt.fukabori.repository.dto.request;

import com.teamtt.fukabori.entity.Theory;

public record TheoryRequest(
    String title,
    String username,
    Integer movieId,
    String content,
    boolean isSpoiler
) {
    public Theory toEntity() {
        Theory theory = new Theory();

        theory.setTitle(this.title());
        theory.setUsername(this.username());
        theory.setMovieId(this.movieId());
        theory.setContent(this.content());
        theory.setSpoiler(this.isSpoiler());
        
        return theory;
    }
}
