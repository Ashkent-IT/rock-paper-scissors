function getComputerChoice() {
    let num = Math.floor(Math.random() * 3);
    switch(num) {
        case 0: return "rock";
        case 1: return "paper";
        case 2: return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("rock, paper, scissors? ");
    return choice.toLowerCase();
}

function playGame() {
    
    let humanScore = 0;
    let computerScore = 0;
    let round = 1

    function playRound() {

        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        if(computerSelection === humanSelection){
            console.log(`Round ${round}: It's a draw`);
            console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
            round++;
        } else if (computerSelection === 'rock' && humanSelection === 'scissors'){
            console.log(`Round ${round}: You lose`);
            console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
            computerScore++;
            round++;
        } else if (computerSelection === 'rock' && humanSelection === 'paper'){
            console.log(`Round ${round}: You win!`);
            console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
            humanScore++;
            round++;
        } else if (computerSelection === 'paper' && humanSelection === 'rock'){
            console.log(`Round ${round}: You lose`);
            console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
            computerScore++;
            round++;
        } else if (computerSelection=== 'paper' && humanSelection === 'scissors'){
            console.log(`Round ${round}: You win!`);
            console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
            humanScore++
            round++;
        } else if (computerSelection === 'scissors' && humanSelection === 'paper'){
            console.log(`Round ${round}: You lose`);
            console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
            computerScore++;
            round++;
        } else if (computerSelection === 'scissors' && humanSelection === 'rock'){
            console.log(`Round ${round}: You win!`);
            console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
            humanScore++;
            round++;
        }
    }
    
}

playGame();