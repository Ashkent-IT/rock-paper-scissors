function getComputerChoice() {
    let num = Math.floor(Math.random() * 3);
    switch(num) {
        case 0: return "rock";
        case 1: return "paper";
        case 2: return "scissors";
    }
}

function playRound(humanSelection) {

    let computerSelection = getComputerChoice();

    if(computerSelection === humanSelection){
        console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
    } else if (computerSelection === 'rock' && humanSelection === 'scissors'){
        console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
    } else if (computerSelection === 'rock' && humanSelection === 'paper'){
        console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
    } else if (computerSelection === 'paper' && humanSelection === 'rock'){
        console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
    } else if (computerSelection=== 'paper' && humanSelection === 'scissors'){
        console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
    } else if (computerSelection === 'scissors' && humanSelection === 'paper'){
        console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
    } else if (computerSelection === 'scissors' && humanSelection === 'rock'){
        console.log(`computer: ${computerSelection} | you chose: ${humanSelection}`);
    }
}

const playerBtn = document.querySelectorAll("button");
playerBtn.forEach((button) => {
    button.addEventListener("click", (e) => {
        playRound(e.currentTarget.id);
    });
});
