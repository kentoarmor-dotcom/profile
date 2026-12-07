console.log("main.js を読み込みました");
const favoriteWords = ["趣味", "好きなもの"];
const sportsWords = ["スポーツ", "運動"];
const scheduleWords = ["予定", "忙しい"];
const webWords = ["Web", "web", "サイト"];
const hometownWords = ["出身", "どこ"];
const celebrityWords = ["芸能人", "推し"];

for (const word of favoriteWords) {
    console.log(word);
}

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

function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("answer-reply");
    replyBox.classList.remove("unknown");
    let message = "";

    if (hasWord(question, favoriteWords)) {
        message = "ゲームとスポーツと映画が好きです。";
    } else if (hasWord(question, sportsWords)) {
        message = "陸上、水泳、体操が好きです。体を大きく動かすものが好きです。";
    } else if (hasWord(question, scheduleWords)) {
        message = "月曜日・水曜日・日曜日はバイトの予定です。";
    } else if (hasWord(question, webWords)) {
        message = "YouTubeをよく使います。";
    } else if (hasWord(question, hometownWords)) {
        message = "栃木生まれ愛知育ちです。";
    } else if (hasWord(question, celebrityWords)) {
        message = "特に決まった好きな芸能人はいません。";
    } else {
        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");
    }

    replyBox.textContent = message;
}

// おすすめデータの配列を用意する
const favorites = [
    { name: "ねこ", comment: "見ているだけで落ち着きます。" },
    { name: "スポーツ", comment: "体を大きく動かすのが好きです。" },
    { name: "映画", comment: "休日にゆっくり見るのが楽しいです。" }
];

console.log(favorites);

// カードを入れる空の箱を取得する
const recommendBox = document.getElementById("recommend");

// おすすめを1つずつ取り出す
for (const item of favorites) {
    // カードの部品を作り、class を付ける
    const card = document.createElement("div");
    card.className = "card";

    // 名前の部品を作り、名前を入れる
    const title = document.createElement("h3");
    title.textContent = item.name;

    // 一言の部品を作り、一言を入れる
    const comment = document.createElement("p");
    comment.textContent = item.comment;

    // 名前と一言をカードに足し、カードを一覧の箱に足す
    card.appendChild(title);
    card.appendChild(comment);
    recommendBox.appendChild(card);
}