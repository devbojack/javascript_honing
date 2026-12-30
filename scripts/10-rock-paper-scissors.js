let statement = "";
      status = "";
      let score = JSON.parse(localStorage.getItem("score")) || {
        wins: 0,
        loses: 0,
        ties: 0,
      };

      let computerMove;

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
          status = "You Tie";
        } else if (
          (computerMove === "rock" && choice === "scissors") ||
          (computerMove === "paper" && choice === "rock") ||
          (computerMove === "scissors" && choice === "paper")
        ) {
          score.loses++;
          status = "You lose.";
        } else {
          score.wins++;
          status = "You win.";
        }
        localStorage.setItem("score", JSON.stringify(score));
        document.querySelector(".js-status").innerHTML = status;
        document.querySelector(".js-moves").innerHTML =
          `You 
          <img src="/assets/${choice}-emoji.png" class="move-icon"> 
           <img src="/assets/${computerMove}-emoji.png" class="move-icon"> 
           Computer`;
        document.querySelector(".js-score").innerHTML =
          `Wins: ${score.wins}, Losses: ${score.loses}, Ties: ${score.ties}`;
      }