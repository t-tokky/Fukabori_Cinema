// @ts-check

import { postTheory, searchMovies } from "./common/api.js";

/** @typedef {import("./common/types.js").TheoryRequest} TheoryRequest */
/** @typedef {import("./common/types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./common/types.js").MovieResponse} MovieResponse */

// #region 1. 状態・定数
const state = {
  /** @type {number | null} */
  selectedMovieId: null,
  /** @type {number | null} */
  searchTimerId: null,
};
// #endregion

// #region 2. init
async function init() {
  setupTheoryForm();
  setupMovieInput();
}
// #endregion

// #region 3. フォーム入力 (theory-post)
function setupTheoryForm() {
  const formElm = /** @type {HTMLFormElement} */ (document.getElementById("theory-post"));
  formElm.addEventListener("submit", handleTheorySubmit);
}

/**
 * @param {SubmitEvent} event
 */
async function handleTheorySubmit(event) {
  event.preventDefault();

  const titleElm = /** @type {HTMLInputElement} */ (document.getElementById("theory-title"));
  const usernameElm = /** @type {HTMLInputElement} */ (document.getElementById("theory-username"));
  const contentElm = /** @type {HTMLTextAreaElement} */ (document.getElementById("theory-content"));
  const isSpoilerElm = /** @type {HTMLInputElement} */ (document.getElementById("is-spoiler"));

  const movieTitleErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("movie-title-error"));
  const theoryTitleErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("theory-title-error"));
  const usernameErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("theory-username-error"));
  const contentErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("theory-content-error"));

  const inputTheory = /** @type {TheoryRequest} */ ({
    title: titleElm.value.trim(),
    username: usernameElm.value.trim() || "",
    movieId: state.selectedMovieId,
    content: contentElm.value.trim(),
    isSpoiler: isSpoilerElm.checked,
  });

  const validatedResult = validateTheory(inputTheory);
  movieTitleErrorElm.textContent = validatedResult.movieTitleMessage;
  theoryTitleErrorElm.textContent = validatedResult.titleMessage;
  usernameErrorElm.textContent = validatedResult.usernameMessage;
  contentErrorElm.textContent = validatedResult.contentMessage;

  if (validatedResult.hasError) return;

  try {
    const response = await postTheory(inputTheory);
    // 投稿完了画面に遷移後に考察へのリンク生成をするためにパラメータを持たせておく
    const params = new URLSearchParams({
      theoryId: String(response.id),
      movieId: String(response.movieId)
    });
    window.location.replace(`../post-complete.html?${params.toString()}`);
  } catch (error) {
    console.error(error);
  }
}

/**
 * @param {TheoryRequest} input
 */
function validateTheory(input) {
  const result = {
    titleMessage: "",
    usernameMessage: "",
    movieTitleMessage: "",
    contentMessage: "",
    hasError: false,
  };

  if (input.title.length === 0) {
    result.titleMessage = "タイトルが入力されていません。";
    result.hasError = true;
  } else if (input.title.length > 100) {
    result.titleMessage = "タイトルが長すぎます。100文字以下にしてください。";
    result.hasError = true;
  }

  if (input.username.length > 20) {
    result.usernameMessage = "ユーザー名が長すぎます。20文字以下にしてください。";
    result.hasError = true;
  }

  if (input.movieId == null) {
    result.movieTitleMessage = "映画作品が指定されていません。";
    result.hasError = true;
  }

  if (input.content.length === 0) {
    result.contentMessage = "考察内容が入力されていません。";
    result.hasError = true;
  } else if (input.content.length > 3000) {
    result.contentMessage = "考察内容が長すぎます。3000文字以下にしてください。";
    result.hasError = true;
  }

  return result;
}
// #endregion

// #region 4. 映画タイトルサジェスト (movie-title)
function setupMovieInput() {
  document.addEventListener("click", closeSuggestions);
  const inputElm = /** @type {HTMLInputElement} */ (document.getElementById("movie-title"));
  inputElm.addEventListener("input", handleMovieTitleInput);
}

/**
 * @param {InputEvent} event
 */
function handleMovieTitleInput(event) {
  const inputElm = /** @type {HTMLInputElement} */ (event.currentTarget);
  state.selectedMovieId = null;
  clearSearchTimer();

  const query = inputElm.value.trim();
  if (query === "") {
    clearMovieSuggestions();
    return;
  }

  state.searchTimerId = setTimeout(async () => {
    const response = await searchMovies(query);
    renderMovieSuggestions(response.movieList);
  }, 300);
}

/**
 * @param {MovieResponse[]} movieList
 */
function renderMovieSuggestions(movieList) {
  const movieSuggestionsElm = /** @type {HTMLUListElement} */ (document.getElementById("movie-suggestions"));
  const fragment = document.createDocumentFragment();

  if (movieList.length === 0) {
    const messageElm = document.createElement("li");
    messageElm.textContent = "候補が見つかりません。";
    movieSuggestionsElm.replaceChildren(messageElm);
    return;
  }

  movieList.forEach((movie) => {
    const itemElm = /** @type {HTMLLIElement} */ (document.createElement("li"));

    const buttonElm = /** @type {HTMLButtonElement} */ (document.createElement("button"));
    buttonElm.type = "button";
    buttonElm.textContent = movie.title;
    buttonElm.addEventListener("click", () => selectMovie(movie));

    itemElm.appendChild(buttonElm);
    fragment.appendChild(itemElm);
  });

  movieSuggestionsElm.replaceChildren(fragment);
}

/**
 * @param {MovieResponse} movie
 */
function selectMovie(movie) {
  clearSearchTimer();

  state.selectedMovieId = movie.id;
  const inputElm = /** @type {HTMLInputElement} */ (document.getElementById("movie-title"));
  inputElm.value = movie.title;

  clearMovieSuggestions();
}

function clearMovieSuggestions() {
  const movieSuggestionsElm = /** @type {HTMLUListElement} */ (document.getElementById("movie-suggestions"));
  movieSuggestionsElm.replaceChildren();
}

/**
 * @param {Event} event
 */
function closeSuggestions(event) {
  clearSearchTimer();
  const movieSearchWrapperElm = /** @type {HTMLDivElement} */ (document.getElementById("movie-search-wrapper"));
  if (event.target instanceof Node && !movieSearchWrapperElm.contains(event.target)) {
    clearMovieSuggestions();
  }
}

function clearSearchTimer() {
  if (state.searchTimerId !== null) {
    clearTimeout(state.searchTimerId);
    state.searchTimerId = null;
  }
}
// #endregion

document.addEventListener("DOMContentLoaded", init);
