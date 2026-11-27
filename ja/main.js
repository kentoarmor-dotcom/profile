+console.log("main.js を読み込みました");

function greet() {
    const nameInput = document.getElementById("guest-name");
    const replyEl = document.getElementById("reply");
    const name = nameInput.value.trim();

    if (!name) {
        replyEl.textContent = "名前を入れてからボタンを押してください！";
        return;
    }

    replyEl.textContent = name + "さん、来てくれてありがとう！";
}
function answer() {
    const question = document.getElementById("question").value;
    let message = "";
        if (question === "趣味は？") {
        message = "ゲームとスポーツです。";
    } else if (question === "好きな食べ物は？") {
        message = "ラーメンです。";
    } else if (question === "出身は？") {
        message = "宇都宮です。";
    } else {
        message = "その質問には、まだ答えられません。";
    }