// @ts-check
// 動作確認用

import * as Api from "./api.js";

// コンソールからApiオブジェクトを呼べるようになる
/** @type {any} */ (window).Api = Api;

// テストするときは`await Api.関数名`で実行
// apiはpromiseオブジェクトを返すのでawaitが必要(ふつうはawaitのみは使えないが、一番外側？では使えるらしい)
