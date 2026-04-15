/*
Jayden Nguyen
04/06/26
*/

let targetWord = ""; //Initialization of state variables
let wordLength = 0;
let currentRow = 0; 
let currentCol = 0;
let gameOver = false;
let guesses = 6;
/*
*/
function startGame() {
    if (answers.length === 0) {
        showMessage("No words found.");
        return;
    }

    targetWord = answers[Math.floor(Math.random() * answers.length)];
    wordLength = targetWord.length;

    if (wordLength <= 6) {
       guesses = wordLength
    } else {
        guesses = 6;
    }

    currentRow = 0;
    currentCol = 0;
    gameOver = false;

    showMessage("");
    createBoard();
    createKeyboard();

    console.log("Target word: ", targetWord);
}

/*
Function to create the board depending on word length
*/
function createBoard(){
    const board = document.getElementById("board");
    board.innerHTML = "";

    for (let i = 0; i < guesses; i++){
        const row = document.createElement("div");
        row.classList.add("row");
        for (let j = 0; j < wordLength; j++){
            const tile = document.createElement("div");
            tile.classList.add("tile");
            tile.setAttribute("data-row", i);
            tile.setAttribute("data-col", j);
            row.appendChild(tile);
        }
        board.appendChild(row);
    }
}

function getTile(row, col){
    return document.querySelector(`.tile[data-row="${row}"][data-col="${col}"]`);
}

/*
Inserts letter into tile
*/
function insertLetter(letter){
    if (currentCol < wordLength){
        const tile = getTile(currentRow, currentCol);
        tile.textContent = letter
        currentCol++;
    }
}

/*
Remove letter from tile
*/
function deleteLetter(){
    if (currentCol > 0){
        currentCol--;
        const tile = getTile(currentRow, currentCol);
        tile.textContent = "";
    }
}

/*
Get the current guess and makes it uppercase.
*/
function getCurrentGuess() {
    let guess = "";
    for (let i=0; i < wordLength; i++){
        const tile = getTile(currentRow, i);
        guess += tile.textContent.toLowerCase();
    }
    return guess;
}

/*
Function to show error messages
*/
function showMessage(text){
    document.getElementById("message").textContent = text;
}

/*
Function to check if row is complete, get the guess, move to next row, and end game.
*/
function submitGuess(){
    if (currentCol < wordLength){
        showMessage("Not enough letters");
        return;
    }

    const guess = getCurrentGuess();
    const error = getGuessError(guess);
    if (error) {
        showMessage(error);
        return;
    }

    const result = evaluateGuess(guess, targetWord);

    colorRow(result);
    updateKeyboardColor(guess, result);
    showMessage("");

    if (guess === targetWord){
        showMessage("You got it!");
        gameOver = true;
        return;
    }
    currentRow++;
    currentCol = 0;
    if (currentRow === guesses){
        showMessage(`Game over. The word was "${targetWord}".`);
        gameOver = true;
    }
}

/*
*/
function evaluateGuess(guess, target){
    const result = new Array(wordLength).fill("absent");
    const targetLetters = target.split("");

    for (let i = 0; i < wordLength; i++){ //Mark correct letters
        if (guess[i] === target[i]){
            result[i] = "correct";
            targetLetters[i] = null;
        }
    }
    for (let i = 0; i < wordLength; i++) { //Mark letters in wrong index
        if (result[i] === "correct") continue;
        const foundIndex = targetLetters.indexOf(guess[i]);
        if (foundIndex !== -1){
            result[i] = "present";
            targetLetters[foundIndex] = null;
        }
    }
    return result;
}

function colorRow(result){
    for (let i = 0; i < wordLength; i++){
        const tile = getTile(currentRow, i);
        tile.classList.add(result[i]);
    }
}

function createKeyboard() {
    const keyboard = document.getElementById("keyboard");
    keyboard.innerHTML = "";

    const rows = [
        ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
        ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
        ["Enter", "z", "x", "c", "v", "b", "n", "m", "Backspace"]];

    for (let rowKeys of rows) {
        const row = document.createElement("div");
        row.classList.add("keyboard-row");
        for (let key of rowKeys) {
            const button = document.createElement("button");
            button.textContent = key;
            button.classList.add("key");
            button.setAttribute("data-key", key);
            button.addEventListener("click", function(){
                handleKeyInput(key);
            });
            row.appendChild(button);
        }
        keyboard.appendChild(row);
    }
}

function handleKeyInput(key) {
    if (gameOver) return;
    if (/^[a-zA-Z]$/.test(key)){
        insertLetter(key.toLowerCase());
    } else if (key == "Backspace") {
        deleteLetter();
    } else if (key == "Enter") {
        submitGuess();
    }
}

function updateKeyboardColor(guess, result){
    for (let i = 0; i < guess.length; i++){
        const letter = guess[i];
        const keyButton = document.querySelector(`.key[data-key="${letter}"]`)
        if (!keyButton) continue;
        const newStatus = result[i];

        if (keyButton.classList.contains("correct")){
            continue;
        }
        if (keyButton.classList.contains("present") && newStatus == "absent") {
            continue;
        }
        keyButton.classList.remove("correct", "present", "absent");
        keyButton.classList.add(newStatus);
    }
}

function getGuessError(guess) {
    if (guess.length !== wordLength) {
        return "Not enough letters";
    }

    if (!/^[a-z]+$/.test(guess)) {
        return "Only letters allowed";
    }

    if (!dictionary.has(guess)) {
        return "Not in dictionary";
    }

    return "";
}

document.addEventListener("keydown", function(event) {
    handleKeyInput(event.key);
});

let answers = [];
let dictionary = new Set();

async function loadAnswers() {
    const response = await fetch("words.csv");
    const text = await response.text();

    const lines = text.split("\n").map(line => line.trim()).filter(line => line !== "");
    if (lines[0].toLowerCase() === "word") {
        lines.shift();
    }
    answers = lines.map(word => word.toLowerCase());
}

async function loadDictionary() {
    const response = await fetch("dictionary.txt");
    const text = await response.text();

    const lines = text.split("\n").map(line => line.trim().toLowerCase()).filter(line => /^[a-z]+$/.test(line));
    dictionary = new Set(lines);
}
  
async function init() {
    await loadAnswers();
    await loadDictionary();
  
    for (const word of answers) {
      dictionary.add(word);
    }
  
    document.getElementById("new-game").addEventListener("click", function () {
        startGame();
        this.blur();
    });
  
    startGame();
}


init();