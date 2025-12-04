let rock = document.querySelector(".rock");
let paper = document.querySelector(".paper");
let scissor = document.querySelector(".scissor");
let input;
let ourscore = 0;
let compscore = 0;

//Random number generator function
let randomNumGenerator = () => {
  let randomnum = Math.floor(Math.random() * 100); // rock=0 paper=1 scissor=2
  let decision = randomnum % 3;
  return decision;
};
// console.log(randomNumGenerator());
// console.log(decision);

let increasingUserScore = () => {
  ourscore += 1;
  document.querySelector(".winUser").innerText = `You: ${ourscore}`;
};

let increasingCompScore = () => {
  compscore += 1;
  document.querySelector(".winComp").innerText = `Computer: ${compscore}`;
};

rock.addEventListener("click", () => {
  let computerChoice = randomNumGenerator();
  input = 0;
  checkWinner(computerChoice, input);
});
paper.addEventListener("click", () => {
  let computerChoice = randomNumGenerator();
  input = 1;
  checkWinner(computerChoice, input);
});
scissor.addEventListener("click", () => {
  let computerChoice = randomNumGenerator();
  input = 2;
  checkWinner(computerChoice, input);
});

//Check winner function
let checkWinner = (computerChoice, input) => {
  // console.log(computerChoice);
  let choices = ["Rock", "Paper", "Scissor"];

  if (computerChoice === input) {
    document.querySelector(".result").innerText =
      "It's a tie , both choose " + choices[input];
  } else if (
    (computerChoice === 0 && input === 1) ||
    (computerChoice === 1 && input === 2) ||
    (computerChoice === 2 && input === 0)
  ) {
    // console.log("You win");
    document.querySelector(".result").innerText =
      "You won! " + choices[input] + " beats " + choices[computerChoice];
    increasingUserScore();
  } else {
    // console.log("Computer wins");
    document.querySelector(".result").innerText =
      "Computer won! " + choices[computerChoice] + " beats " + choices[input];
    increasingCompScore();
  }
};
