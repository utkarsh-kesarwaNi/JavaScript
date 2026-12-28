const MAX_ATTEMPTS = 10;

const form = document.querySelector(".form");
const submit = document.querySelector("#submit");
const userInput = document.querySelector("#guessField");
const previousGuesses = document.querySelector(".guesses");
const remainingGuesses = document.querySelector(".remaining");
const lowOrHigh = document.querySelector(".lowOrHigh");
const startOver = document.querySelector(".resultParas");

const newGameContainer = document.createElement("p");
newGameContainer.classList.add("button");
const newGameButton = document.createElement("button");
newGameButton.type = "button";
newGameButton.id = "newGame";
newGameButton.textContent = "Start a new game";
newGameContainer.appendChild(newGameButton);

let correctNumber = generateTarget();
let previousGuess = [];
let numberOfGuesses = 0;
let playGame = true;

function generateTarget() {
  return Math.floor(Math.random() * 100) + 1;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!playGame) return;

  const raw = userInput.value.trim();
  const currentGuess = Number(raw);

  if (raw === "" || !Number.isInteger(currentGuess)) {
    alert("Please enter a valid whole number");
    return;
  }

  validateGuess(currentGuess);
});

function validateGuess(guess) {
  if (guess < 1 || guess > 100) {
    alert("Enter a number between 1 and 100");
    return;
  }

  previousGuess.push(guess);
  numberOfGuesses += 1;
  displayGuess();

  if (guess === correctNumber) {
    displayMessage(`You got it! The number was ${correctNumber}.`);
    endGame();
    return;
  }

  if (numberOfGuesses >= MAX_ATTEMPTS) {
    displayMessage(`Game over, correct number was ${correctNumber}.`);
    endGame();
    return;
  }

  checkGuess(guess);
}

function checkGuess(guess) {
  if (guess < correctNumber) {
    displayMessage("LOW");
  } else {
    displayMessage("HIGH");
  }
}

function displayGuess() {
  userInput.value = "";
  previousGuesses.textContent = previousGuess.join(", ");
  remainingGuesses.textContent = String(MAX_ATTEMPTS - numberOfGuesses);
}

function displayMessage(message) {
  lowOrHigh.textContent = message;
}

function endGame() {
  playGame = false;
  userInput.value = "";
  userInput.disabled = true;
  submit.disabled = true;
  startOver.appendChild(newGameContainer);
}

newGameButton.addEventListener("click", () => {
  correctNumber = generateTarget();
  previousGuess = [];
  numberOfGuesses = 0;
  previousGuesses.textContent = "";
  remainingGuesses.textContent = String(MAX_ATTEMPTS);
  lowOrHigh.textContent = "";
  userInput.disabled = false;
  submit.disabled = false;
  userInput.focus();
  newGameContainer.remove();
  playGame = true;
});
