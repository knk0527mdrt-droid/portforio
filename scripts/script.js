'use strict'

// ページ読み込み完了したらローディングをめくって消す
window.addEventListener("load", () => {
  const loading = document.querySelector(".loading");
  loading.classList.add("hide");

  // ページが完全にめくれた後にDOMから削除（クリック不可などを防ぐ）
  loading.addEventListener("transitionend", () => {
    loading.remove();
  });
});


// マウスカーソル
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove' , e => {
  cursor.computedStyleMap.left = e.pageX + 'px';
  cursor.computedStyleMap.top = e.pageY + 'px';
});