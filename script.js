const boardElement = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.querySelector('#status span');
const overlay = document.getElementById('screen-overlay');
const winnerText = document.getElementById('winner-text');
const restartBtn = document.getElementById('restart-btn');

let currentPlayer = 'X';
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontais
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Verticais
    [0, 4, 8], [2, 4, 6]             // Diagonais
];

function handleCellClick(e) {
    const clickedCell = e.target;
    const cellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameState[cellIndex] !== "" || !gameActive) return;

    updateCell(clickedCell, cellIndex);
    checkResult();
}

function updateCell(cell, index) {
    gameState[index] = currentPlayer;
    cell.innerText = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
}

function checkResult() {
    let roundWon = false;

    for (let condition of winningConditions) {
        let a = gameState[condition[0]];
        let b = gameState[condition[1]];
        let c = gameState[condition[2]];
        
        if (a === '' || b === '' || c === '') continue;
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        showEndScreen(`Jogador ${currentPlayer} Venceu!`);
        gameActive = false;
        return;
    }

    if (!gameState.includes("")) {
        showEndScreen("Empate!");
        gameActive = false;
        return;
    }

    // Troca de turno
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = currentPlayer;
}

function showEndScreen(message) {
    winnerText.innerText = message;
    overlay.classList.remove('hidden');
}

function restartGame() {
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.innerText = "X";
    overlay.classList.add('hidden');
    
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o');
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);