// Game variables
let gameSeq = [];
let userSeq = [];
let colors = ["red", "blue", "yellow", "green"];

let started = false;
let playerTurn = false;
let level = 1;
let score = 0;

// HTML elements
let startBtn = document.getElementById("startBtn");
let resetBtn = document.getElementById("resetBtn");
let levelEl = document.getElementById("level");
let scoreEl = document.getElementById("score");
let messageEl = document.getElementById("message");

let allBtns = document.querySelectorAll(".simon-button");

// Event listeners
startBtn.addEventListener("click", function () {
    if (!started) {
        started = true;
        score = 0;
        level = 1;
        gameSeq = [];
        userSeq = [];
        startBtn.disabled = true;
        showMessage("Watch the sequence!", "info");
        nextRound();
    }
});

resetBtn.addEventListener("click", resetGame);

for (let btn of allBtns) {
    btn.addEventListener("click", function () {
        if (playerTurn) {
            let color = this.getAttribute("data-color");
            userSeq.push(color);
            flashBtn(color);
            checkMove(userSeq.length - 1);
        }
    });
}

// Game functions
function nextRound() {
    playerTurn = false;
    userSeq = [];
    addToSequence();
    playSequence();
}

function addToSequence() {
    let randIdx = Math.floor(Math.random() * colors.length);
    let randColor = colors[randIdx];
    gameSeq.push(randColor);
}

async function playSequence() {
    for (let i = 0; i < gameSeq.length; i++) {
        await wait(600);
        flashBtn(gameSeq[i]);
        await wait(400);
    }
    playerTurn = true;
    showMessage(`Your turn! Repeat (${gameSeq.length} steps)`, "info");
}

function flashBtn(color) {
    let btn = document.querySelector(`[data-color="${color}"]`);
    btn.classList.add("active");
    setTimeout(function () {
        btn.classList.remove("active");
    }, 300);
}

function checkMove(idx) {
    if (userSeq[idx] !== gameSeq[idx]) {
        gameOver();
        return;
    }

    if (userSeq.length === gameSeq.length) {
        score += level * 10;
        updateDisplay();
        showMessage("Correct! Next level coming up...", "success");

        setTimeout(function () {
            level++;
            updateDisplay();
            nextRound();
        }, 1500);
    }
}

function gameOver() {
    started = false;
    playerTurn = false;
    startBtn.disabled = false;
    showMessage(`Game Over! Final Score: ${score}`, "error");
}

function resetGame() {
    gameSeq = [];
    userSeq = [];
    level = 1;
    score = 0;
    started = false;
    playerTurn = false;
    startBtn.disabled = false;
    updateDisplay();
    showMessage('Press "Start Game" to begin!', "");
}

function updateDisplay() {
    levelEl.textContent = level;
    scoreEl.textContent = score;
}

function showMessage(text, type = "") {
    messageEl.textContent = text;
    messageEl.className = `message ${type}`;
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
