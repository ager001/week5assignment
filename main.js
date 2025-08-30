// Part 1: Variable Declarations and Conditionals
const maxNumber = 100;
let randomNumber = Math.floor(Math.random() * maxNumber) + 1;
let attempts = 0;
let gameActive = true;

const feedbackElement = document.getElementById('feedback');
const attemptsElement = document.getElementById('attempts');
const guessInput = document.getElementById('guessInput');
const submitButton = document.getElementById('submitGuess');
const resetButton = document.getElementById('resetGame');

// Part 2: Custom Functions
// Function to check the user's guess
function checkGuess(guess) {
    if (!gameActive) return;
    
    attempts++;
    if (guess < 1 || guess > maxNumber) {
        return `Tafadhali weka nambari kati ya  1 and ${maxNumber}`;
    } else if (guess === randomNumber) {
        gameActive = false;
        resetButton.style.display = 'block';
        return `Hongera! Umepata baada ya  ${attempts} majaribio!`;
    } else if (guess < randomNumber) {
        return 'Chini sana! Jaribu Tena.';
    } else {
        return 'Juu sana! Jaribu Tena.';
    }
}
// Function to reset the game
function resetGame() {
    randomNumber = Math.floor(Math.random() * maxNumber) + 1;
    attempts = 0;
    gameActive = true;
    feedbackElement.textContent = '';
    attemptsElement.textContent = 'Attempts: 0';
    guessInput.value = '';
    resetButton.style.display = 'none';
}

// Part 3: Loop Examples
// Loop 1: While loop to validate input
function validateInputLoop(input) {
    let guess = parseInt(input);
    while (isNaN(guess)) {
        feedbackElement.textContent = 'Please enter a valid number';
        return false;
    }
    return true;
}

// Loop 2: For loop to log previous attempts (simplified for console)
function logAttempts() {
    for (let i = 1; i <= attempts; i++) {
        console.log(`Attempt ${i} recorded`);
    }
}

// Part 4: DOM Interactions
// Interaction 1: Update feedback text
submitButton.addEventListener('click', () => {
    if (validateInputLoop(guessInput.value)) {
        let guess = parseInt(guessInput.value);
        feedbackElement.textContent = checkGuess(guess);
        logAttempts();
    }
});

// Interaction 2: Update attempts counter
submitButton.addEventListener('click', () => {
    if (gameActive && !isNaN(parseInt(guessInput.value))) {
        attemptsElement.textContent = `Attempts: ${attempts}`;
    }
});

// Interaction 3: Reset game on button click
resetButton.addEventListener('click', () => {
    resetGame();
});