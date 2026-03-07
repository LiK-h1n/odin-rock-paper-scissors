function getComputerChoice() {
  let choice = (Math.floor(Math.random() * 10) % 3) + 1;

  while (choice === 9) {
    choice = (Math.floor(Math.random() * 10) % 3) + 1;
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

function playGame() {
  function playRound(humanChoice, computerChoice) {
    switch (humanChoice) {
      case "rock":
        switch (computerChoice) {
          case "rock":
            console.log("Tie! Both players show Rock");
            break;
          case "paper":
            ++computerScore;
            console.log("You lose! Paper beats Rock");
            break;
          case "scissors":
            ++humanScore;
            console.log("You win! Rock beats Scissors");
            break;
        }
        break;
      case "paper":
        switch (computerChoice) {
          case "rock":
            ++humanScore;
            console.log("You win! Paper beats Rock");
            break;
          case "paper":
            console.log("Tie! Both players show Paper");
            break;
          case "scissors":
            ++computerScore;
            console.log("You lose! Scissors beats Paper");
            break;
        }
        break;
      case "scissors":
        switch (computerChoice) {
          case "rock":
            ++computerScore;
            console.log("You lose! Rock beats Scissors");
            break;
          case "paper":
            ++humanScore;
            console.log("You win! Scissors beats Paper");
            break;
          case "scissors":
            console.log("Tie! Both players show Scissors");
            break;
        }
        break;
    }
  }

  let humanScore = 0;
  let computerScore = 0;

  for (let index = 0; index < 5; index++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    console.log(`Round ${index + 1}:`);
    playRound(humanSelection, computerSelection);
  }

  console.log("Result:");

  if (humanScore > computerScore) {
    console.log("You win! Player beats Computer");
  } else if (computerScore > humanScore) {
    console.log("You lose! Computer beats Player");
  } else {
    console.log("Tie! A draw between Player and Computer");
  }

  console.log(`Score: ${humanScore}-${computerScore}`);
}

playGame();
