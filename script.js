//Create a function named getComputerChoice
//Use Math.random to generate a number between 0 and 1
//Use Math.floor to rounds the number down to the largest integer
//Use console.log/dev tool to test the value
//Assign the generated value to the following string 'rock paper scissors'
//Use switch case to assign string to the generated num

function getComputerChoice() {
    let num = Math.floor(Math.random() * 3);
    switch(num) {
        case 0: return "rock";
        case 1: return "paper";
        case 2: return "scissors";
    }
}

//Create a function named getHumanChoice
//initialize a variable that will get the user input
//return the variable

function getHumanChoice() {
    let choice = prompt("rock, paper, scissors? ");
    return choice.toLowerCase();
}

//Create function to play a single round
//Declare 2 parameters for human choice and computer choice
//Use if-else statements to compare values
//Make human choice case insensitive with .toLowerCase() method
//Increment the round winner's score
//Display win or lose

let humanSelection = getHumanChoice();
let computerSelection = getComputerChoice();

//Move the playRound function and score variables inside the playGame function
function playGame() {
    
    let humanScore = 0;
    let computerScore = 0;

    function playRound(computerChoice,humanChoice) {
        if(computerChoice === humanChoice){
            console.log("It's a draw");
        } else if (computerChoice === 'rock' && humanChoice === 'scissors'){
            console.log("You lose");
            computerScore++;
        } else if (computerChoice === 'rock' && humanChoice === 'paper'){
            console.log("You win!");
            humanScore++;
        } else if (computerChoice === 'paper' && humanChoice === 'rock'){
            console.log("You lose");
            computerScore++;
        } else if (computerChoice === 'paper' && humanChoice === 'scissors'){
            console.log("You win!");
            humanScore++
        } else if (computerChoice === 'scissors' && humanChoice === 'paper'){
            console.log("You lose");
            computerScore++;
        } else if (computerChoice === 'scissors' && humanChoice === 'rock'){
            console.log("You win!");
            humanScore++;
        }
    }
    
    playRound(computerSelection, humanSelection);
    resetValue();
}

//this will clear the value of humanSelection and computerSelection variables
function resetValue() {
    humanSelection = "";
    computerSelection ="";
}