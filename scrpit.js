let userScore = 0;
let computerScore = 0;

const userScoreDiv = document.getElementById("user-score");
const computerScoreDiv = document.getElementById("computer-score");
const resultDiv = document.getElementById("result");

const choices = document.querySelectorAll(".choice");
const resetBtn = document.getElementById("reset");

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    playGame(choice.id);
  });
});

resetBtn.addEventListener("click", () => {
  userScore = 0;
  computerScore = 0;
  updateScore();
  resultDiv.textContent = "Make your move!";
});

function playGame(userChoice) {
  const computerChoice = getComputerChoice();
  const winner = getWinner(userChoice, computerChoice);

  if (winner === "user") {
    userScore++;
    resultDiv.textContent = `You Win! ${capitalize(userChoice)} beats ${capitalize(computerChoice)} 🎉`;
  } else if (winner === "computer") {
    computerScore++;
    resultDiv.textContent = `You Lose! ${capitalize(computerChoice)} beats ${capitalize(userChoice)} 😢`;
  } else {
    resultDiv.textContent = `It's a Draw! You both chose ${capitalize(userChoice)} 🤝`;
  }

  updateScore();
}

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

function getWinner(user, computer) {
  if (user === computer) return "draw";
  if (
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissors" && computer === "paper")
  ) {
    return "user";
  }
  return "computer";
}

function updateScore() {
  userScoreDiv.textContent = userScore;
  computerScoreDiv.textContent = computerScore;
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
