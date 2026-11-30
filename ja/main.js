console.log("main.js を読み込みました");
const hobbyWords = ["趣味", "好きなこと"];
const hometownWords = ["出身", "地元", "どこ"];
const sportsWords = ["スポーツ", "運動"];
const busyWords = ["忙しい", "暇", "ひま"];
const webWords = ["WEB", "Web", "web", "動画", "サイト"];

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
    } else {
        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");
    }
    replyBox.textContent = message;
}