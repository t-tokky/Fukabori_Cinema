// @ts-check

// #region 型定義
/** @typedef {import("./types.js").MovieResponse} MovieResponse */
/** @typedef {import("./types.js").MovieResponseList} MovieResponseList */
/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./types.js").TheoryResponseList} TheoryResponseList */
/** @typedef {import("./types.js").TheoryRequest} TheoryRequest */
/** @typedef {import("./types.js").CommentResponse} CommentResponse */
/** @typedef {import("./types.js").CommentPostResponse} CommentPostResponse */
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
 * @param {number | string | null} [movieId]
 * @returns {Promise<TheoryResponseList>}
 */
export async function getTheoryList(movieId) {
  // != nullでnullとundefindならクエリを作らない(theory-listから引数が入力されない可能性があるため)
  const query = movieId != null ? `?movieId=${encodeURIComponent(movieId)}` : "";
  const response = await fetch(`/api/theories${query}`);
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * @param {number | string | null} [theoryId]
 * @returns {Promise<TheoryResponse>}
 */
export async function getTheoryDetail(theoryId) {
  if (theoryId == null) {
    throw new Error("theoryIdは必須です");
  }

  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}`);
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * @param {number | string | null} [theoryId]
 * @returns {Promise<CommentResponseList>}
 */
export async function getCommentList(theoryId) {
  if (theoryId == null) {
    throw new Error("theoryIdは必須です");
  }

  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}/comments`);
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * @param {number} theoryId
 * @param {CommentRequest} commentRequest
 * @returns {Promise<CommentPostResponse>}
 */
export async function postComment(theoryId, commentRequest) {
  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commentRequest),
  });

  if (!response.ok) {
    throw new Error("コメント投稿に失敗しました");
  }

  return await response.json();
}

/**
 * @param {number} theoryId
 * @returns {Promise<number>}
 */
export async function incrementFavorite(theoryId) {
  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}/favorite`, { method: "POST" });

  if (!response.ok) {
    throw new Error("いいねぇの加算に失敗しました");
  }

  return await response.json();
}

/**
 * @param {number} theoryId
 * @returns {Promise<number>}
 */
export async function decrementFavorite(theoryId) {
  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}/favorite`, { method: "DELETE" });

  if (!response.ok) {
    throw new Error("いいねぇの減算に失敗しました");
  }

  return await response.json();
}

/**
 * @param {TheoryRequest} theory
 * @returns {Promise<TheoryResponse>}
 */
export async function postTheory(theory) {
  const response = await fetch("/api/theories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(theory),
  });

  if (!response.ok) {
    throw new Error("考察投稿で失敗しました");
  }

  return await response.json();
}

/**
 * @param {string} query
 * @returns {Promise<MovieResponseList>}
 */
export async function searchMovies(query) {
  const response = await fetch(`/api/movies/search?q=${encodeURIComponent(query)}`);
  return await response.json();
}
