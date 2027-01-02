let statement = "";
let isAutoPlay = false;
let gameStatus = "";
let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  loses: 0,
  ties: 0,
};

let computerMove;
let intervalId;

function resetScore() {
  score.wins = 0;
  score.loses = 0;
  score.ties = 0;
  storeScore();
  document.querySelector(".js-status").innerHTML = null;
  document.querySelector(".js-moves").innerHTML = null;
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins}, Losses: ${score.loses}, Ties: ${score.ties}`;
}

function getComputerMove() {
  let target = Math.random();
  if (target >= 0 && target <= 1 / 3) {
    return "rock";
  } else if (target <= 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

function storeScore() {
  localStorage.setItem("score", JSON.stringify(score));
}

function decideWinner(choice) {
  let computerMove = getComputerMove();

  if (computerMove === choice) {
    score.ties++;
    gameStatus = "You Tie";
  } else if (
    (computerMove === "rock" && choice === "scissors") ||
    (computerMove === "paper" && choice === "rock") ||
    (computerMove === "scissors" && choice === "paper")
  ) {
    score.loses++;
    gameStatus = "You lose.";
  } else {
    score.wins++;
    gameStatus = "You win.";
  }
  localStorage.setItem("score", JSON.stringify(score));
  document.querySelector(".js-status").innerHTML = gameStatus;
  document.querySelector(".js-moves").innerHTML =
    `You 
          <img src="/assets/${choice}-emoji.png" class="move-icon"> 
           <img src="/assets/${computerMove}-emoji.png" class="move-icon"> 
           Computer`;
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins}, Losses: ${score.loses}, Ties: ${score.ties}`;
}

function autoplay() {
  const autoplayElement = document.querySelector('.js-auto-play-btn');
  if (!isAutoPlay) {
    intervalId = setInterval(() => {
      const playerMove = getComputerMove();
      decideWinner(playerMove);
    }, 1000);
    isAutoPlay = true;
    autoplayElement.innerHTML = 'Stop Auto Play'
  } else {
    clearInterval(intervalId);
    isAutoPlay = false;
    autoplayElement.innerHTML = 'Auto Play'
  }
}



document.querySelector('.js-rock-btn').addEventListener('click', () => {
  decideWinner('rock');
});
document.querySelector('.js-paper-btn').addEventListener('click', () => {
  decideWinner('paper');
})
document.querySelector('.js-scissors-btn').addEventListener('click', () => {
  decideWinner('scissors');
})

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r' || event.key === 'R') {
    decideWinner('rock');
  }
  else if (event.key === 's' || event.key === 'S') {
    decideWinner('scissors');
  }
  else if (event.key === 'p' || event.key === 'P') {
    decideWinner('paper');
  }
})