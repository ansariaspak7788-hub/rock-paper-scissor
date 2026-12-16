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

function getHumanChoice() {
    const input = prompt("Please enter your guess:");
    if (input === null) {
        return null
    } else {
        return input.trim().toLowerCase();
    }
}

function playRound(humanChoice, computerChoice) {
    console.log("Computer choose: ", computerChoice);
    console.log("Human choose: ", humanChoice);
    
    if (humanChoice === computerChoice) {
        console.log("Tie!")
        return "Tie"
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log("You win");
        return "win"
    } else {
        console.log("You lose");
        return "lose"
    }
}


function playGame() {
    let winScore = 0;
    let loseScore = 0;
    let result;

    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "win") {
        winScore += 1;
    } else if (result === "lose") loseScore += 1

    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "win") {
        winScore += 1;
    } else if (result === "lose") loseScore += 1

    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "win") {
        winScore += 1;
    } else if (result === "lose") loseScore += 1

    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "win") {
        winScore += 1;
    } else if (result === "lose") loseScore += 1

    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "win") {
        winScore += 1;
    } else if (result === "lose") loseScore += 1

    console.log(`Final Score -> Wins: ${winScore}, Losses: ${loseScore}`);

   if (winScore > loseScore) {
    console.log("You Win the game!");
   } else if (loseScore > winScore) {
    console.log("You Lose the game!")
   } else {
    console.log("It's Tie overall!")
   }
}

playGame()

