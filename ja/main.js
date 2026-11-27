console.log("main.js を読み込みました");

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
    const question = document.getElementById("question").value.trim();
    const answerEl = document.getElementById("answer-reply");
    let message = "";
    if (question.includes("趣味")) {
        message = "ゲームと散歩です。";
    } else if (question.includes("食べ物")) {
        message = "カレーです。";
    } else if (question.includes("出身")) {
        message = "名古屋です。";
    } else if (question.includes("好き")) {
        message = "ねこが好きです。";
    } else {
        message = "その質問には、まだ答えられません。";
    }
    answerEl.textContent = message;
}