'use strict'

/*---ドライブ---*/

/*表示する画像を配列*/
const driveimages = ["images/drive1.jpg", "images/drive2.jpg"];
/*HTML上の画像タグを取得*/
const driveimg = document.getElementById('driveimg');
/*「前へ」「次へ」ボタンを取得*/
const prev1 = document.getElementById('prev1');
const next1 = document.getElementById('next1');
/*現在表示している画像のインデックス*/
let current1 = 0;
/* 次へボタンをクリックした時の処理 */
next1.addEventListener('click', function() {
/*配列の次のインデックスに進む、最後の画像の次は最初に戻る*/
  current1 = (current1 + 1) % driveimages.length;
/*画像タグの src を切り替えて表示*/
  driveimg.src = driveimages[current1];
});

/*前へボタンをクリックした時の処理*/
prev1.addEventListener('click', function() {
/*配列の前のインデックスに戻る、0の前は最後の画像に戻る*/
  current1 = (current1 - 1 + driveimages.length) % driveimages.length;
/*画像タグの src を切り替えて表示*/
  driveimg.src = driveimages[current1];
});


/*---旅行---*/
const travelimages = ["images/travel1.jpeg", "images/travel2.jpeg"];
const travelimg = document.getElementById('travelimg');
const prev2 = document.getElementById('prev2');
const next2 = document.getElementById('next2');
let current2 = 0;

/*進むボタンで画像切り替え*/
next2.addEventListener('click', function() {
  current2 = (current2 + 1) % travelimages.length;
  travelimg.src = travelimages[current2];
});

/*戻るボタンで画像切り替え*/
prev2.addEventListener('click', function() {
  current2 = (current2 - 1 + travelimages.length) % travelimages.length;
  travelimg.src = travelimages[current2];
});


/*---ページ読み込み完了したらローディングをめくって消す---*/

/*ページ読み込み完了時に処理*/
window.addEventListener("load", () => {
/*ローディング画面の要素を取得*/
  const loading = document.querySelector(".loading");
/*CSSクラス 'hide' を追加 → 回転してめくれるアニメーション開*/
  loading.classList.add("hide");

  // ページが完全にめくれた後にDOMから削除（クリック不可などを防ぐ）
  loading.addEventListener("transitionend", () => {
/*完全に DOM から削除 → クリック不可などを防ぐ*/
    loading.remove();
  });
});
