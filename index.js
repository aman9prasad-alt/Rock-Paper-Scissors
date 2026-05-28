let humanScore = 0;
let computerScore = 0;

let button = document.querySelectorAll('.btn');
let result = document.querySelector('.result');
let score = document.querySelector('.score');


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

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (computerChoice ===  humanChoice) {
        result.textContent = `You chose ${humanChoice} and the computer chose ${computerChoice}. It's a tie!`;  
} else if (computerChoice === "rock" && humanChoice === "paper") {
    humanScore++;
    result.textContent = `You chose ${humanChoice} and the computer chose ${computerChoice}. You Won!`;
} else if (computerChoice === "rock" && humanChoice === "scissors") {
    computerScore++;
    result.textContent = `You chose ${humanChoice} and the computer chose ${computerChoice}. You Lost!`;
} else if (computerChoice === "paper" && humanChoice === "rock") {
    computerScore++;
    result.textContent = `You chose ${humanChoice} and the computer chose ${computerChoice}. You Lost!`;
} else if (computerChoice === "paper" && humanChoice === "scissors") {
    humanScore++;
    result.textContent = `You chose ${humanChoice} and the computer chose ${computerChoice}. You Won!`;
} else if (computerChoice === "scissors" && humanChoice === "paper") {
    computerScore++;
    result.textContent = `You chose ${humanChoice} and the computer chose ${computerChoice}. You Lost!`;
} else if (computerChoice === "scissors" && humanChoice === "rock") {
    humanScore++;
    result.textContent = `You chose ${humanChoice} and the computer chose ${computerChoice}. You Won!`;
}
score.textContent = `Your score: ${humanScore} Computer score: ${computerScore}`;
if (humanScore === 5) {
    result.textContent = "Human win!";
    button.forEach(button => button.disabled = true);
} else if (computerScore === 5) {
    result.textContent = "Computer win!";
    button.forEach(button => button.disabled = true);
}
}
button.forEach(button => button.addEventListener('click', () => {
    let humanChoices = button.textContent;
    let computerChoices = getComputerChoice();
    playRound(humanChoices, computerChoices);
}))


