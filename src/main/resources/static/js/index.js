// @ts-check

import * as Api from "./api.js";

const testBtn = document.getElementById("test");
testBtn?.addEventListener("click", () => {
  console.log(Api.getMovieList());
});
