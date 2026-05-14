// Hangman Game JavaScript Code

// Word list with hints
const wordList = [
    { word: "hangman", hint: "A word game where you guess letters" },
    { word: "javascript", hint: "A programming language" },
    { word: "python", hint: "A popular programming language" },
    { word: "computer", hint: "An electronic device" },
    { word: "elephant", hint: "A large animal" },
    { word: "sunflower", hint: "A type of flower" },
    { word: "mountain", hint: "A high landform" },
    { word: "ocean", hint: "A large body of water" },
    { word: "guitar", hint: "A musical instrument" },
    { word: "pizza", hint: "A popular food" },
    {word: "guitar", hint: "A musical instrument with strings."},
    {word: "oxygen",hint: "A colorless, odorless gas essential for life."},
    {word: "mountain", hint: "A large natural elevation of the Earth's surface." },
    {word: "painting",hint: "An art form using colors on a surface to create images or expression."},
    {word: "astronomy",hint: "The scientific study of celestial objects and phenomena." },
    {word: "football",hint: "A popular sport played with a spherical ball."},
    {word: "chocolate",hint: "A sweet treat made from cocoa beans."},
    {word: "butterfly", hint: "An insect with colorful wings and a slender body."},
    {word: "history",hint: "The study of past events and human civilization."},
    {word: "volcano",hint: "A mountain that can erupt with lava and ash."},

];

// Game variables
let selectedWord = "";
let selectedHint = "";
let correctLetters = [];
let wrongLetters = [];
let maxWrong = 6;
let wrongCount = 0;

// DOM elements
const wordDisplay = document.querySelector(".word-display");
const hintText = document.querySelector(".hint-text b");
const guessText = document.querySelector(".guess-text b");
const keyboard = document.querySelector(".keyboard");
const hangmanImg = document.querySelector(".hangman-container img");
const modal = document.querySelector(".modal");
const modalImg = document.querySelector(".over img");
const modalTitle = document.querySelector(".over h1");
const modalText = document.querySelector(".over p b");
const playAgainBtn = document.querySelector(".play-again");

// Initialize game
function initGame() {
    // Reset variables
    correctLetters = [];
    wrongLetters = [];
    wrongCount = 0;

    // Select random word
    const randomIndex = Math.floor(Math.random() * wordList.length);
    selectedWord = wordList[randomIndex].word.toUpperCase();
    selectedHint = wordList[randomIndex].hint;
    console.log("Selected Word:", selectedWord); // For debugging

    // Update UI
    hintText.innerText = selectedHint;
    guessText.innerText = `${wrongCount}/${maxWrong}`;
    hangmanImg.src = `./images/hangman-${wrongCount}.svg`;

    // Clear word display
    wordDisplay.innerHTML = "";
    for (let i = 0; i < selectedWord.length; i++) {
        const li = document.createElement("li");
        li.classList.add("letter");
        wordDisplay.appendChild(li);
    }

    // Create keyboard buttons
    keyboard.innerHTML = "";
    for (let i = 65; i <= 90; i++) {
        const button = document.createElement("button");
        button.innerText = String.fromCharCode(i);
        keyboard.appendChild(button);
        button.addEventListener("click", (e) => handleKeyClick(e.target, String.fromCharCode(i)));
    }

    // Hide modal
    modal.style.display = "none";
}

// Handle key click
function handleKeyClick(button, letter) {
    if (correctLetters.includes(letter) || wrongLetters.includes(letter)) return;

    if (selectedWord.includes(letter)) {
        // Correct letter
        correctLetters.push(letter);
        button.classList.add("correct");
        updateWordDisplay();
        checkWin();
    } else {
        // Wrong letter
        wrongLetters.push(letter);
        wrongCount++;
        button.classList.add("wrong");
        guessText.innerText = `${wrongCount}/${maxWrong}`;
        hangmanImg.src = `./images/hangman-${wrongCount}.svg`;
        checkLose();
    }
    button.disabled = true;
}

// Update word display
function updateWordDisplay() {
    const letters = wordDisplay.querySelectorAll(".letter");
    letters.forEach((li, index) => {
        const letter = selectedWord[index];
        if (correctLetters.includes(letter)) {
            li.innerText = letter;
        } else {
            li.innerText = "";
        }
    });
}

// Check win condition
function checkWin() {
    const letters = wordDisplay.querySelectorAll(".letter");
    const allRevealed = Array.from(letters).every(li => li.innerText !== "");
    if (allRevealed) {
        showModal("You Won!", `${selectedWord}`);
    }
}

// Check lose condition
function checkLose() {
    if (wrongCount >= maxWrong) {
        showModal("You Lost!", ` ${selectedWord}`);
    }
}

// Show modal
function showModal(title, text) {
    modalTitle.innerText = title;
    if (title === "You Won!") {
        modalImg.src = "./images/victory.gif";
        modalTitle.innerText = "🎉 You Won! 🎉";
        modalText.innerText = `${selectedWord} 🎊`;
    } else {
        modalImg.src = "./images/lost.gif";
        modalText.innerText = text;
    }
    modal.style.display = "flex";
}

// Play again
playAgainBtn.addEventListener("click", initGame);

// Start the game
initGame();