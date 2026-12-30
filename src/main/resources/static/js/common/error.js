// @ts-check

/**
 * エラーメッセージを表示する
 * @param {HTMLElement} errorElm
 * @param {string} message
 */
export function showErrorMessage(errorElm, message) {
  errorElm.textContent = message;
  errorElm.hidden = false;
}

/**
 * エラーメッセージを非表示にする
 * @param {HTMLElement} errorElm
 */
export function clearErrorMessage(errorElm) {
  errorElm.textContent = "";
  errorElm.hidden = true;
}

/**
 * メッセージがすでにあるかどうかで、処理を切り替える
 * @param {HTMLElement} errorElm
 * @param {string} message
 */
export function updateErrorMessage(errorElm, message) {
  if (message) {
    showErrorMessage(errorElm, message);
  } else {
    clearErrorMessage(errorElm);
  }
}
