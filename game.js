const text = document.getElementById("txt");
const computerChoose = document.getElementById("computerTxt");
const humanChoose = document.getElementById("humanTxt")

function getComputerChoice() {
    const guess = Math.floor(Math.random() * 3);
    if (guess === 0) {
        return "rock";
    } else if (guess === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

let result;

function playRound(humanChoice, computerChoice) {
    computerChoose.textContent = `Computer choose : ${computerChoice}`;
    humanChoose.textContent = `Human choose : ${humanChoice}`;

    if (humanChoice === computerChoice) {
        text.textContent = "Tie!";
        result = "Tie";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        text.textContent = "You win"
        result = "win";
    } else {
        text.textContent = "You lose";
        result = "lose"
    }
}

const rock = document.getElementById("rockBtn");
const paper = document.getElementById("paperBtn");
const scissors = document.getElementById("scissorsBtn");
const resetBtn = document.getElementById("resetBtn");

const winScore = document.getElementById("winScore");
const loseScore = document.getElementById("loseScore");
const tieScore = document.getElementById("tieScore");
const finalScore = document.getElementById("finalResult");

const WINNING_SCORE = 5;
let win = 0;
let lose = 0;
let tie = 0;

resetBtn.hidden = true;


function setChoicesDisabled(disabled) {
    rock.disabled = disabled;
    paper.disabled = disabled;
    scissors.disabled = disabled;
}

function winOrLose() {
    if (result === "win") {
        win += 1;
    } else if (result === "lose") {
        lose += 1;
    } else {
        tie += 1;
    }

    winScore.textContent = `Win => ${win}`;
    loseScore.textContent = `Lose => ${lose}`;
    tieScore.textContent = `Tie => ${tie}`;

    if (win === WINNING_SCORE || lose === WINNING_SCORE) {
        finalScore.textContent =
            win === WINNING_SCORE
                ? "Final Result: You win the match!"
                : "Final Result: Computer wins the match!";
        setChoicesDisabled(true);
        resetBtn.hidden = false;
    }
}

function resetGame() {
    win = 0;
    lose = 0;
    tie = 0;
    result = undefined;

    winScore.textContent = `Win => ${win}`;
    loseScore.textContent = `Lose => ${lose}`;
    tieScore.textContent = `Tie => ${tie}`;
    computerChoose.textContent = "";
    humanChoose.textContent = "";
    finalScore.textContent = "";

    resetBtn.hidden = true;
    setChoicesDisabled(false)
}

rock.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
    winOrLose();
})

paper.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
    winOrLose();
})

scissors.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
    winOrLose();
})

resetBtn.addEventListener("click", resetGame);