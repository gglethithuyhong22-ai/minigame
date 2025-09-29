const choicesList = ["rock", "paper", "scissors"];
const buttons = document.querySelectorAll(".choice");
const resultText = document.getElementById("result-text");
const playerScoreSpan = document.getElementById("player-score");
const computerScoreSpan = document.getElementById("computer-score");

let playerScore = 0;
let computerScore = 0;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const playerChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = getResult(playerChoice, computerChoice);

    displayResult(playerChoice, computerChoice, result);
    updateScore(result);
  });
});

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choicesList.length);
  return choicesList[randomIndex];
}

function getResult(player, computer) {
  if (player === computer) return "draw";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "win";
  }

  return "lose";
}

function displayResult(player, computer, result) {
  let message = `Bạn chọn ${convert(player)}, máy chọn ${convert(computer)}. `;

  if (result === "win") {
    message += "✨ Bạn thắng!";
  } else if (result === "lose") {
    message += "💥 Bạn thua!";
  } else {
    message += "😐 Hòa!";
  }

  resultText.textContent = message;
}

function updateScore(result) {
  if (result === "win") {
    playerScore++;
  } else if (result === "lose") {
    computerScore++;
  }

  playerScoreSpan.textContent = playerScore;
  computerScoreSpan.textContent = computerScore;
}

function convert(choice) {
  if (choice === "rock") return "Đá";
  if (choice === "paper") return "Giấy";
  if (choice === "scissors") return "Kéo";
}
