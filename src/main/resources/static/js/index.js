// @ts-check

import { getMovieList, getTheoryList } from "./common/api.js";
import { showErrorMessage } from "./common/error.js";
import { renderMovieList } from "./common/render-movie.js";
import { renderTheoryList } from "./common/render-theory.js";

/** @typedef {import("./common/types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./common/types.js").TheoryResponseList} TheoryResponseList */
/** @typedef {import("./common/types.js").MovieResponse} MovieResponse */
/** @typedef {import("./common/types.js").MovieResponseList} MovieResponseList */

const theoryListElm = /** @type {HTMLUListElement} */ (document.getElementById("theory-list"));
const theoryTemplateElm = /** @type {HTMLTemplateElement} */ (document.getElementById("theory-item-template"));

const movieListElm = /** @type {HTMLUListElement} */ (document.getElementById("movie-list"));
const movieTemplateElm = /** @type {HTMLTemplateElement} */ (document.getElementById("movie-item-template"));

const theoryErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("theory-list-error"));
const movieErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("movie-list-error"));


const DISPLAY_COUNT = 3;

async function init() {
  await Promise.all([
    loadLatestTheoryList(),
    loadFeaturedMovieList()
  ])
}

/**
 * 表示する考察を抽出する
 * @param {TheoryResponse[]} theoryList
 * @returns {TheoryResponse[]}
 */
function pickLatestTheory(theoryList) {
  return theoryList
      .filter((theory) => !theory.isSpoiler)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, DISPLAY_COUNT);
}

/**
 * TODO: 今後、ランダム・考察数・いいねぇ数など、特定のルールで取り出す処理にする
 * トップページに表示する映画を抽出する
 * @param {MovieResponse[]} movieList
 * @returns {MovieResponse[]}
 */
function pickFeaturedMovies(movieList) {
  return movieList.slice(0, DISPLAY_COUNT);
}

async function loadLatestTheoryList() {
  try {
    const response = await getTheoryList();
    const theoryList = pickLatestTheory(response.theoryList);
    renderTheoryList(theoryList, theoryListElm, theoryTemplateElm);
  } catch (error) {
    console.error(error);
    showErrorMessage(theoryErrorElm, "考察一覧の読み込みに失敗しました。時間をおいて再度お試しください。");
  }
}

async function loadFeaturedMovieList() {
  try {
    const response = await getMovieList();
    const movieList = pickFeaturedMovies(response.movieList);
    renderMovieList(movieList, movieListElm, movieTemplateElm);
  } catch (error) {
    console.error(error);
    showErrorMessage(movieErrorElm, "映画リストの読み込みに失敗しました。時間をおいて再度お試しください。");
  }
}

document.addEventListener("DOMContentLoaded", init);
