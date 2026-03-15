function getComputerChoice() {
  let choice = Math.floor(Math.random() * 3) + 1;

  switch (choice) {
    case 1:
      return "rock";
    case 2:
      return "paper";
    case 3:
      return "scissors";
  }
}

function playRound(humanChoice, computerChoice) {
  switch (humanChoice) {
    case "rock":
      switch (computerChoice) {
        case "rock":
          ++tie;
          setResult(resultP, "Tie! Both players show Rock.");
          break;
        case "paper":
          ++loss;
          setResult(resultP, "You lose! Paper beats Rock.");
          break;
        case "scissors":
          ++win;
          setResult(resultP, "You win! Rock beats Scissors.");
          break;
      }
      break;
    case "paper":
      switch (computerChoice) {
        case "rock":
          ++win;
          setResult(resultP, "You win! Paper beats Rock.");
          break;
        case "paper":
          ++tie;
          setResult(resultP, "Tie! Both players show Paper.");
          break;
        case "scissors":
          ++loss;
          setResult(resultP, "You lose! Scissors beats Paper.");
          break;
      }
      break;
    case "scissors":
      switch (computerChoice) {
        case "rock":
          ++loss;
          setResult(resultP, "You lose! Rock beats Scissors.");
          break;
        case "paper":
          ++win;
          setResult(resultP, "You win! Scissors beats Paper.");
          break;
        case "scissors":
          ++tie;
          setResult(resultP, "Tie! Both players show Scissors.");
          break;
      }
      break;
  }
}

function setScores() {
  winTd.textContent = win;
  tieTd.textContent = tie;
  lossTd.textContent = loss;
}

function setResult(p, result) {
  p.textContent = result;
}

function playGame(event) {
  let humanChoice = event.target.getAttribute("class");
  let computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice);
  setScores(winTd, tieTd, lossTd);

  if (win + tie + loss === 5) {
    if (win > loss) {
      setResult(finalP, "Victory! Player beats Computer.");
    } else if (loss > win) {
      setResult(finalP, "Defeat! Computer beats Player.");
    } else {
      setResult(finalP, "Draw! A draw between Player and Computer.");
    }

    choiceDiv.removeEventListener("click", playGame);
  }
}

let win = 0;
let tie = 0;
let loss = 0;

const choiceDiv = document.querySelector("#choice");

const winTd = document.querySelector("#win");
const tieTd = document.querySelector("#tie");
const lossTd = document.querySelector("#loss");

const resultP = document.querySelector("#result");
const finalP = document.querySelector("#final");

choiceDiv.addEventListener("click", playGame);
