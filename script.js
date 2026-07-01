const guessInput = document.getElementById('guessInput');
const guessButton = document.getElementById('guessBtn');
const resetButton = document.getElementById('resetBtn');
const messageEl = document.getElementById('message');
const gameCard = document.querySelector('.game-card');

let targetNumber = 0;
let attempts = 0;

function startNewGame() {
  targetNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  guessInput.value = '';
  guessInput.focus();
  messageEl.textContent = 'New game started! Try again.';
  messageEl.className = 'message';
  document.body.classList.remove('correct-screen');
  gameCard.classList.remove('correct-screen');
}

function checkGuess() {
  const userGuess = Number(guessInput.value);

  if (!Number.isInteger(userGuess) || userGuess < 1 || userGuess > 100) {
    messageEl.textContent = 'Enter a valid number from 1 to 100.';
    messageEl.className = 'message error';
    return;
  }

  attempts += 1;
  guessInput.value = '';
  guessInput.focus();

  if (userGuess === targetNumber) {
    messageEl.textContent = `Correct! You got it in ${attempts} attempt(s).`;
    messageEl.className = 'message success';
    document.body.classList.add('correct-screen');
    gameCard.classList.add('correct-screen');
    return;
  }

  if (userGuess < targetNumber) {
    messageEl.textContent = 'Too low! Try a higher number.';
  } else {
    messageEl.textContent = 'Too high! Try a lower number.';
  }

  messageEl.className = 'message';
}

guessButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', startNewGame);

guessInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    checkGuess();
  }
});

startNewGame();
