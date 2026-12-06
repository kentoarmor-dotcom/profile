console.log("main.js を読み込みました");
const hobbyWords = ["趣味"];
const hometownWords = ["出身"];
const sportsWords = ["スポーツ"];
const busyWords = ["忙しい"];
const webWords = ["WEB", "Web", "web"];
const foodWords = ["食べ物"];

for (const word of hobbyWords) {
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
    if (hasWord(question, hobbyWords)) {
        message = "ゲームとスポーツです。";
    } else if (hasWord(question, hometownWords)) {
        message = "栃木生まれ愛知育ちです。";
    } else if (hasWord(question, sportsWords)) {
        message = "水泳と陸上です。";
    } else if (hasWord(question, busyWords)) {
        message = "月水日はひまじゃない！";
    } else if (hasWord(question, webWords)) {
        message = "YouTubeです。";
    } else if (hasWord(question, foodWords)) {
        message = "カレーです。";
    } else {
        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");
    }
    replyBox.textContent = message;

    const bubble = document.createElement("p");
    bubble.textContent = `kennnosuke1107：${message}`;
    bubble.classList.add("bubble");
    document.getElementById("log").appendChild(bubble);
}