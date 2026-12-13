```[cite: 5, 8, 9, 11, 14, 17]

---

### 2. JavaScript（`main.js`）

```javascript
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

function addMessage(text, type) {
    const bubble = document.createElement("p");
    bubble.className = "bubble " + type;
    bubble.textContent = text;
    document.getElementById("log").appendChild(bubble);
    const log = document.getElementById("log");
    log.scrollTop = log.scrollHeight;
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
    if (question.trim() !== "") {
        addMessage(question, "user");
        addMessage(message, "bot");
    }
}

const favorites = [
    { name: "ねこ", comment: "見ているだけで落ち着きます。" },
    { name: "スポーツ", comment: "体を大きく動かすのが好きです。" },
    { name: "映画", comment: "休日にゆっくり見るのが楽しいです。" }
];

console.log(favorites);

const recommendBox = document.getElementById("recommend");

for (const item of favorites) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const comment = document.createElement("p");
    comment.textContent = item.comment;

    card.appendChild(title);
    card.appendChild(comment);
    recommendBox.appendChild(card);
}

let count = 0;

function showLength() {
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}

function clearLog() {
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

function send(event) {
    event.preventDefault();
    answer();
    document.getElementById("question").value = "";
    showLength();
    count = count + 1;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("greet-button").addEventListener("click", greet);
document.getElementById("question").addEventListener("input", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);
```[cite: 7, 9, 10, 12, 14, 15, 18, 21, 22]