let randomNumber = Math.floor(Math.random() * 100) + 1;

const form = document.querySelector('#guessForm');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const newGameArea = document.querySelector('#newGameArea');
const submitButton = document.querySelector('#subt');

let previousGuesses = [];
let guessesLeft = 10;
let gameRunning = true;


// Submit guess
form.addEventListener('submit', function (e) {

    e.preventDefault();

    if (!gameRunning) {
        return;
    }

    const guess = Number(userInput.value);

    validateGuess(guess);
});


// Validate user's guess
function validateGuess(guess) {

    if (userInput.value === '' || Number.isNaN(guess)) {

        displayMessage('Please enter a number.');

        return;
    }

    if (guess < 1 || guess > 100) {

        displayMessage('Please enter a number between 1 and 100.');

        return;
    }

    previousGuesses.push(guess);

    displayGuess();


    // Correct guess
    if (guess === randomNumber) {

        displayMessage('You guessed it right! 🎉');

        endGame();

        return;
    }


    // No attempts left
    if (guessesLeft === 0) {

        displayMessage(
            `Game Over! The number was ${randomNumber}.`
        );

        endGame();

        return;
    }


    // Give hint
    if (guess < randomNumber) {

        displayMessage('Number is TOO LOW ↓');

    } else {

        displayMessage('Number is TOO HIGH ↑');

    }
}


// Display previous guesses and remaining attempts
function displayGuess() {

    guessSlot.textContent = previousGuesses.join(', ');

    guessesLeft--;

    remaining.textContent = guessesLeft;

    userInput.value = '';

    userInput.focus();
}


// Display message
function displayMessage(message) {

    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}


// End the game
function endGame() {

    gameRunning = false;

    userInput.disabled = true;

    submitButton.disabled = true;


    const newGameButton = document.createElement('button');

    newGameButton.id = 'newGame';

    newGameButton.textContent = 'Start New Game';


    const wrapper = document.createElement('div');

    wrapper.classList.add('new-game');

    wrapper.appendChild(newGameButton);

    newGameArea.appendChild(wrapper);


    newGameButton.addEventListener('click', startNewGame);
}


// Start a new game
function startNewGame() {

    randomNumber = Math.floor(Math.random() * 100) + 1;

    previousGuesses = [];

    guessesLeft = 10;

    gameRunning = true;


    guessSlot.textContent = '';

    remaining.textContent = '10';

    lowOrHi.innerHTML = '';


    userInput.disabled = false;

    submitButton.disabled = false;

    newGameArea.innerHTML = '';

    userInput.focus();
}