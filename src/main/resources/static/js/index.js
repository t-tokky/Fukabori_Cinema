// @ts-check

import { getMovieList, getTheoryList } from "./api.js";
import { renderMovieList } from "./render-movie.js";
import { renderTheoryList } from "./render-theory.js";

/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./types.js").TheoryResponseList} TheoryResponseList */
/** @typedef {import("./types.js").MovieResponse} MovieResponse */
/** @typedef {import("./types.js").MovieResponseList} MovieResponseList */

const theoryListElm = /** @type {HTMLUListElement} */ (document.getElementById("theory-list"));
const theoryTemplateElm = /** @type {HTMLTemplateElement} */ (document.getElementById("theory-item-template"));

const movieListElm = /** @type {HTMLUListElement} */ (document.getElementById("movie-list"));
const movieTemplateElm = /** @type {HTMLTemplateElement} */ (document.getElementById("movie-item-template"));

const theoryErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("theory-error"));
const movieErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("movie-error"));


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
    showErrorMessage(theoryErrorElm, "考察一覧の読み込みに失敗しました。時間をおいて再度お試しください。");
  }
}

async function loadFeaturedMovieList() {
  try {
    const response = await getMovieList();
    const movieList = pickFeaturedMovies(response.movieList);
    renderMovieList(movieList, movieListElm, movieTemplateElm);
  } catch (error) {
    showErrorMessage(movieErrorElm, "映画リストの読み込みに失敗しました。時間をおいて再度お試しください。");
  }
}

/**
 * エラーメッセージを表示する
 * @param {HTMLElement} errorElm
 * @param {string} message
 */
function showErrorMessage(errorElm, message) {
  errorElm.textContent = message;
  errorElm.hidden = false;
}

document.addEventListener("DOMContentLoaded", init);
