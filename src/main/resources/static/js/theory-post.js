// @ts-check

import { postTheory } from "./api.js";

/** @typedef {import("./types.js").TheoryRequest} TheoryRequest */
/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */

const DEFAULT_USERNAME = "ななし";

const state = {
  selectedMovieId: 1
}

async function init() {
  setupTheoryForm();
}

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
    username: usernameElm.value.trim() || DEFAULT_USERNAME,
    movieId: state.selectedMovieId,
    content: contentElm.value.trim(),
    isSpoiler: isSpoilerElm.checked
  });

  const validatedResult = validateTheory(inputTheory);
  movieTitleErrorElm.textContent = validatedResult.movieTitleMessage;
  theoryTitleErrorElm.textContent = validatedResult.titleMessage;
  usernameErrorElm.textContent = validatedResult.usernameMessage;
  contentErrorElm.textContent = validatedResult.contentMessage;

  if (validatedResult.hasError) return;

  try {
    const postedTheory = await postTheory(inputTheory);
    window.location.href = "../post-success.html";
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
    hasError: false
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

document.addEventListener("DOMContentLoaded", init);