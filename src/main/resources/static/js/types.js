// 型定義を記述するためのファイル

// #region 型定義(Request / Response)

// --- Movie ---
/**
 * 映画一件分のResponse
 * @typedef {object} MovieResponse
 * @property {number} id
 * @property {string} title
 */

/**
 * 映画リストのResponse
 * @typedef {object} MovieResponseList
 * @property {MovieResponse[]} movieList
 */
// --- end ---

// --- Theory ---
/**
 * 考察一件分のResponse
 * @typedef {object} TheoryResponse
 * @property {number} id
 * @property {string} title
 * @property {string} username
 * @property {number} movieId
 * @property {string} movieTitle
 * @property {string} content
 * @property {number} favoriteCount
 * @property {number} commentCount
 * @property {boolean} isSpoiler
 * @property {string} createdAt
 */

/**
 * 考察リストのResponse
 * @typedef {object} TheoryResponseList
 * @property {TheoryResponse[]} theoryList
 * @property {string} movieTitle
 */

/**
 * 考察一件分のRequest
 * @typedef {object} TheoryRequest
 * @property {string} title
 * @property {string} username
 * @property {number} movieId
 * @property {string} content
 * @property {boolean} isSpoiler
 */
// --- end ---

// --- Comment ---
/**
 * コメント一件分のResponse
 * @typedef {object} CommentResponse
 * @property {number} id
 * @property {number} theoryId
 * @property {string} username
 * @property {string} content
 * @property {string} createdAt
 */

/**
 * コメント投稿後のresponse
 * @typedef {object} CommentPostResponse
 * @property {CommentResponse} commentResponse
 * @property {number} commentCount
 */

/**
 * コメントリストのResponse
 * @typedef {object} CommentResponseList
 * @property {CommentResponse[]} commentList
 */

/**
 * コメント一件分のRequest
 * @typedef {object} CommentRequest
 * @property {number} theoryId
 * @property {string} username
 * @property {string} content
 */
// --- end ---

// #endregion

// モジュールとして認識させるための記述
export {};
