// @ts-check

import { searchMovies } from "./api.js";

/** @typedef {import("./types.js").MovieResponse} MovieResponse */
/** @typedef {import("./types.js").MovieResponseList} MovieResponseList */

const state = {
  /** @type {number | null} */
  searchTimerId: null,
};

async function init() {
  await Promise.all([
    await loadPart("site-header", "/components/header.html"),
    await loadPart("site-footer", "/components/footer.html")
  ]);

  setupSearchMovies();
}

/**
 * header, footerを入れ込む処理
 * @param {string} targetId
 * @param {string} filePath
 * @returns
 */
async function loadPart(targetId, filePath) {
  const target = document.getElementById(targetId);
  if (!target) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error();
    }

    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

function setupSearchMovies() {
  const inputElm = /** @type {HTMLInputElement} */ (document.getElementById("header-search-input"));
  inputElm.addEventListener("input", handleSearchMoviesInput);
}

/**
 * @param {InputEvent} event
 */
function handleSearchMoviesInput(event) {
  const inputElm = /** @type {HTMLInputElement} */ (event.currentTarget);
  clearSearchTimer();

  const query = inputElm.value.trim();
  if (query === "") {
    clearSearchSuggestions();
    return;
  }

  state.searchTimerId = setTimeout(async () => {
    const response = await searchMovies(query);
    renderSearchSuggestions(response.movieList);
  }, 300);
}

/**
 * @param {MovieResponse[]} movieList
 */
function renderSearchSuggestions(movieList) {
  const searchSuggestionsElm = /** @type {HTMLUListElement} */ (document.getElementById("header-search-suggestions"));
  const fragment = document.createDocumentFragment();

  if (movieList.length === 0) {
    const messageElm = document.createElement("li");
    messageElm.textContent = "候補が見つかりません。";
    searchSuggestionsElm.replaceChildren(messageElm);
    return;
  }

  movieList.forEach((movie) => {
    const itemElm = /** @type {HTMLLIElement} */ (document.createElement("li"));
    const linkElm = /** @type {HTMLAnchorElement} */ (document.createElement("a"));
    linkElm.textContent = movie.title;
    linkElm.href = `/theory-list.html?movieId=${movie.id}`;
    itemElm.appendChild(linkElm);
    fragment.appendChild(itemElm);
  });

  searchSuggestionsElm.replaceChildren(fragment);
}

function clearSearchSuggestions() {
  const movieSuggestionsElm = /** @type {HTMLUListElement} */ (document.getElementById("header-search-suggestions"));
  movieSuggestionsElm.replaceChildren();
}

function clearSearchTimer() {
  if (state.searchTimerId !== null) {
    clearTimeout(state.searchTimerId);
    state.searchTimerId = null;
  }
}

document.addEventListener("DOMContentLoaded", init);
