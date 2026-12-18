package com.teamtt.fukabori.repository.dto.request;

import com.teamtt.fukabori.entity.Theory;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record TheoryRequest(
    @NotBlank (message = "考察タイトルが入力されていません。")
    @Size (max = 100, message = "タイトル名が長すぎます。")
    String title,

    @Size (max = 20, message = "ユーザー名が長すぎます。")
    String username,

    @NotNull (message = "映画idが指定されていません。")
    @Positive (message = "無効な映画idです。")
    Integer movieId,

    @NotBlank (message = "考察内容が入力されていません。")
    @Size (max = 3000, message = "考察内容が長すぎます。")
    String content,

    @NotNull (message = "ネタバレの有無が指定されていません。")
    Boolean isSpoiler
) {
    private static final String DEFAULT_NAME = "ななし";

    public Theory toEntity() {
        Theory theory = new Theory();

        theory.setTitle(this.title());

        theory.setUsername(this.username() == null || this.username().isBlank() 
                ? DEFAULT_NAME 
                : this.username());
        
        theory.setMovieId(this.movieId());
        theory.setContent(this.content());
        theory.setIsSpoiler(this.isSpoiler());
        
        return theory;
    }
}
