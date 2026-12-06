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

function addMessage(text, who) {
    // 吹き出しの部品を作る
    const bubble = document.createElement("p");
    // 吹き出しに文字を入れる
    bubble.textContent = text;
    // 吹き出し用のclassと誰の投稿かのclassを付ける
    bubble.className = "bubble " + who;
    // ログの枠に吹き出しを足す
    document.getElementById("log").appendChild(bubble);
}

function answer() {
    const question = document.getElementById("question").value;
    let message = "";
    let who = "bot";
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
        who = "bot unknown";
    }
    addMessage(question, "user");
    addMessage(message, who);
}