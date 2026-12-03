// @ts-check

// #region 型定義
/** @typedef {import("./types.js").MovieResponse} MovieResponse */
/** @typedef {import("./types.js").MovieResponseList} MovieResponseList */
/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./types.js").TheoryResponseList} TheoryResponseList */
/** @typedef {import("./types.js").TheoryRequest} TheoryRequest */
/** @typedef {import("./types.js").CommentResponse} CommentResponse */
/** @typedef {import("./types.js").CommentResponseList} CommentResponseList */
/** @typedef {import("./types.js").CommentRequest} CommentRequest */
// #endregion

/**
 * @returns {Promise<MovieResponseList>}
 */
export async function getMovieList() {
  const response = await fetch("/api/movies");
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * @param {number} movieId
 * @returns {Promise<TheoryResponseList>}
 */
export async function getTheoryList(movieId) {
  const response = await fetch(`/api/theory?movieId=${movieId}`);
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return await response.json();
}