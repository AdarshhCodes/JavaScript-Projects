let randomNumber = Math.floor(Math.random() * 100 + 1);

const userInput = document.querySelector('#Guessfield');
const submit = document.querySelector('#submit');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResults');
const startOver = document.querySelector('.resultsParas');
const lowOrHigh = document.querySelector('.lowOrHigh');

const p = document.createElement('p');

let prevGuesses = [];
let numGuesses = 1;
let playGame = true;

if (playGame) {
  submit.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess) || guess < 1 || guess > 100) {
    displayMessage("⛔ Please enter a number between 1 and 100");
  } else {
    prevGuesses.push(guess);
    if (numGuesses === 10) {
      displayGuess(guess);
      displayMessage(`❌ Game Over! The number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}

function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage("🎉 You guessed it right!");
    endGame();
  } else if (guess < randomNumber) {
    displayMessage("📉 Too low!");
  } else {
    displayMessage("📈 Too high!");
  }
}

function displayGuess(guess) {
  userInput.value = '';
  guessSlot.textContent = prevGuesses.join(', ');
  remaining.textContent = 10 - numGuesses;
  numGuesses++;
}

function displayMessage(message) {
  lowOrHigh.innerHTML = `<h2>${message}</h2>`;
}

function endGame() {
  userInput.value = '';
  userInput.setAttribute('disabled', '');
  submit.setAttribute('disabled', '');
  p.classList.add('button');
  p.innerHTML = `<h2 id="newGame">🔄 Start New Game</h2>`;
  startOver.appendChild(p);
  newGame();
}

function newGame() {
  const newGameButton = document.querySelector('#newGame');
  newGameButton.addEventListener('click', function () {
    randomNumber = Math.floor(Math.random() * 100 + 1);
    prevGuesses = [];
    numGuesses = 1;
    guessSlot.textContent = '';
    remaining.textContent = '';
    lowOrHigh.innerHTML = '';
    userInput.removeAttribute('disabled');
    submit.removeAttribute('disabled');
    startOver.removeChild(p);
    playGame = true;
  });
}
