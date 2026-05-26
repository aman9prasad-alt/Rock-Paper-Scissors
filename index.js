function getComputerChoice() {
    let chance = Math.random()
    if (chance < 0.33 && chance > 0) {
        return "rock";
    } else if (0.33 < chance && chance < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}   

function getHumanChoice() {
    let user = prompt("Let's play Rock, Paper, Scissors");
    return user;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (computerChoice ===  humanChoice) {
        console.log("It's a tie!");  
} else if (computerChoice === "rock" && humanChoice === "paper") {
    humanScore++;
    console.log("You Won!");
} else if (computerChoice === "rock" && humanChoice === "scissors") {
    computerScore++;
    console.log("You Lost!");
} else if (computerChoice === "paper" && humanChoice === "rock") {
    computerScore++;
    console.log("You Lost!");
} else if (computerChoice === "paper" && humanChoice === "scissors") {
    humanScore++;
    console.log("You Won!");
} else if (computerChoice === "scissors" && humanChoice === "paper") {
    computerScore++;
    console.log("You Lost!");
} else if (computerChoice === "scissors" && humanChoice === "rock") {
    humanScore++;
    console.log("You Won!");
}
}
console.log("Round 1")
playRound(getHumanChoice(), getComputerChoice());
console.log("Round 2")
playRound(getHumanChoice(), getComputerChoice());
console.log("Round 3")
playRound(getHumanChoice(), getComputerChoice());
console.log("Round 4")
playRound(getHumanChoice(), getComputerChoice());
console.log("Round 5")
playRound(getHumanChoice(), getComputerChoice());

if (humanScore > computerScore) {
    console.log("Humans Victoryyyy!");
} else if (humanScore < computerScore) {
    console.log("Computer win!");
} else {
    console.log("It's a tie!");
}
}


playGame();