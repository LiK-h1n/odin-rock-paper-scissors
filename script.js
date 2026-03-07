function getComputerChoice() {
    let choice = Math.floor(Math.random() * 10) % 3 + 1;

    while (choice === 9) {
        choice = Math.floor(Math.random() * 10) % 3 + 1;
    }

    switch (choice) {
        case 1:
            return "rock";
        case 2:
            return "paper";
        case 3:
            return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Enter rock, paper or scissors");
    choice = choice.trim().toLowerCase();
    return choice;
}

let humanScore = 0;
let computerScore = 0;