function getComputerChoice() {
    let num = Math.floor(Math.random() * 3);
    switch(num) {
        case 0: return "rock";
        case 1: return "paper";
        case 2: return "scissors";
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanSelection) {

    let computerSelection = getComputerChoice();

    if(computerSelection === humanSelection){
        results.textContent = `computer: ${computerSelection} | you chose: ${humanSelection}`;
    } else if (computerSelection === 'rock' && humanSelection === 'scissors'){
        results.textContent = `computer: ${computerSelection} | you chose: ${humanSelection}`;
        computerScore++;
        score.textContent = `Computer: ${computerScore} | You: ${humanScore}`;
    } else if (computerSelection === 'rock' && humanSelection === 'paper'){
        results.textContent = `computer: ${computerSelection} | you chose: ${humanSelection}`;
        humanScore++;
        score.textContent = `Computer: ${computerScore} | You: ${humanScore}`;
    } else if (computerSelection === 'paper' && humanSelection === 'rock'){
        results.textContent = `computer: ${computerSelection} | you chose: ${humanSelection}`;
        computerScore++
        score.textContent = `Computer: ${computerScore} | You: ${humanScore}`;        
    } else if (computerSelection === 'paper' && humanSelection === 'scissors'){
        results.textContent = `computer: ${computerSelection} | you chose: ${humanSelection}`;
        humanScore++
        score.textContent = `Computer: ${computerScore} | You: ${humanScore}`;        
    } else if (computerSelection === 'scissors' && humanSelection === 'paper'){
        results.textContent = `computer: ${computerSelection} | you chose: ${humanSelection}`;
        computerScore++
        score.textContent = `Computer: ${computerScore} | You: ${humanScore}`;        
    } else if (computerSelection === 'scissors' && humanSelection === 'rock'){
        results.textContent = `computer: ${computerSelection} | you chose: ${humanSelection}`;
        humanScore++
        score.textContent = `Computer: ${computerScore} | You: ${humanScore}`;        
    }

    if (humanScore === 5) {
        alert("YOU WIN");
        humanScore = 0;
        computerScore = 0;
    } else if(computerScore === 5) {
    alert("YOU LOSE");
        humanScore = 0;
        computerScore = 0;
    }
}

const playerBtn = document.querySelectorAll("button");
playerBtn.forEach((button) => {
    button.addEventListener("click", (e) => {
        playRound(e.currentTarget.id);
    });
});

const results = document.querySelector("#results");
const score = document.querySelector("#score");