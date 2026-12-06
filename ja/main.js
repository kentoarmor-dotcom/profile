console.log("main.js を読み込みました");
const hobbyWords = ["趣味"];
const hometownWords = ["出身"];
const sportsWords = ["スポーツ"];
const busyWords = ["忙しい"];
const webWords = ["WEB", "Web", "web"];
const foodWords = ["食べ物"];

const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "特に苦手な食べ物はないです。" },
    { words: hobbyWords, reply: "ゲームとスポーツです。" },
    { words: foodWords, reply: "カレーです。" },
    { words: hometownWords, reply: "栃木生まれ愛知育ちです。" },
    { words: sportsWords, reply: "水泳と陸上です。" },
    { words: busyWords, reply: "月水日はひまじゃない！" },
    { words: webWords, reply: "YouTubeです。" },
    { words: ["誕生日"], reply: "11月7日です。" },
    { words: ["好き"], reply: "体を大きく動かすものが好きです。" }
];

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

function findReply(question) {
    for (const rule of rules) {
        if (hasWord(question, rule.words)) {
            return rule.reply;
        }
    }
    return "";
}

function answer() {
    const question = document.getElementById("question").value;
    addMessage(question, "user");
    const message = findReply(question);
    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }
}

// 天気の API の返事から、使う値だけを写した（仮のデータ）
const weather = {
    daily: {
        time: ["2026-12-06", "2026-12-07"],
        temperature_2m_max: [17.6, 11.2],
        temperature_2m_min: [9.4, 6.6]
    }
};
console.log(weather.daily.temperature_2m_max[0]);
console.log(weather.daily.temperature_2m_min[1]);