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
  return parseJsonResponse(response);
}

/**
 * @param {number | string | null} [movieId]
 * @returns {Promise<TheoryResponseList>}
 */
export async function getTheoryList(movieId) {
  // != nullでnullとundefindならクエリを作らない(theory-listから引数が入力されない可能性があるため)
  const query = movieId != null ? `?movieId=${encodeURIComponent(movieId)}` : "";

  const response = await fetch(`/api/theories${query}`);
  return parseJsonResponse(response);
}

/**
 * @param {number | string | null} [theoryId]
 * @returns {Promise<TheoryResponse>}
 */
export async function getTheoryDetail(theoryId) {
  if (theoryId == null || theoryId === "") {
    throw new Error("theoryIdは必須です");
  }

  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}`);
  return parseJsonResponse(response);
}

/**
 * @param {number | string | null} [theoryId]
 * @returns {Promise<CommentResponseList>}
 */
export async function getCommentList(theoryId) {
  if (theoryId == null || theoryId === "") {
    throw new Error("theoryIdは必須です");
  }

  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}/comments`);
  return parseJsonResponse(response);
}

/**
 * @param {number | string | null} theoryId
 * @param {CommentRequest} commentRequest
 * @returns {Promise<CommentPostResponse>}
 */
export async function postComment(theoryId, commentRequest) {
  if (theoryId == null || theoryId === "") {
    throw new Error("theoryIdは必須です");
  }

  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commentRequest),
  });

  return parseJsonResponse(response);
}

/**
 * @param {number | string | null} theoryId
 * @returns {Promise<number>}
 */
export async function incrementFavorite(theoryId) {
  if (theoryId == null || theoryId === "") {
    throw new Error("theoryIdは必須です");
  }

  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}/favorite`, { method: "POST" });
  return parseJsonResponse(response);
}

/**
 * @param {number | string | null} theoryId
 * @returns {Promise<number>}
 */
export async function decrementFavorite(theoryId) {
  if (theoryId == null || theoryId === "") {
    throw new Error("theoryIdは必須です");
  }

  const response = await fetch(`/api/theories/${encodeURIComponent(theoryId)}/favorite`, { method: "DELETE" });
  return parseJsonResponse(response);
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

  return parseJsonResponse(response);
}

/**
 * @param {string | null} query
 * @returns {Promise<MovieResponseList>}
 */
export async function searchMovies(query) {
  if (query == null || query === "") {
    throw new Error("クエリが入力されていません");
  }

  const response = await fetch(`/api/movies/search?q=${encodeURIComponent(query)}`);
  return parseJsonResponse(response);
}

/**
 * レスポンス内容を見て、成功ならjson、失敗なら例外を投げる
 * @param {Response} response
 * @returns {Promise<any>}
 */
async function parseJsonResponse(response) {
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return await response.json();
}
