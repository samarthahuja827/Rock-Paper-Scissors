let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const userScorePara = document.querySelector("#userscore");
const compScorePara = document.querySelector("#compscore");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return options[randomIndex];
};
drawGame = () => {
  console.log("Game was Draw");
  msg.innerText = "Game DRAW";
  msg.style.backgroundColor = "orange";
};
showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    console.log("You WON");
    msg.innerText = `You WIN, your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    console.log("You LOST");
    msg.innerText = `You LOST, ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  console.log("User Choice =", userChoice);
  //Generating computer choice
  const compChoice = genCompChoice();
  console.log("Computer choice=", compChoice);
  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors or paper
      userWin = compChoice === "scissors" ? true : false;
    } else if (userChoice === "paper") {
      //rock or scissors
      userWin = compChoice === "rock" ? true : false;
    } else if (userChoice === "scissors") {
      //rock or paper
      userWin = compChoice === "paper" ? true : false;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  // console.log(choice)
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    // console.log("Choice Was Clicked", userChoice);
    playGame(userChoice);
  });
});
