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
