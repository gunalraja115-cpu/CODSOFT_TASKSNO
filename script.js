
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const humanScoreText = document.getElementById("humanScore");
const aiScoreText = document.getElementById("aiScore");
const drawScoreText = document.getElementById("drawScore");

const restartBtn = document.getElementById("restartBtn");
const resetBtn = document.getElementById("resetBtn");

let board = ["", "", "", "", "", "", "", "", ""];

let gameActive = true;
let humanScore = 0;
let aiScore = 0;
let drawScore = 0;

const HUMAN = "X";
const AI = "O";

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle human player click

cells.forEach(cell => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (!gameActive || board[index] !== "") {
            return;
        }

        makeMove(index, HUMAN);

        if (!gameActive) return;

        statusText.textContent = "AI is thinking...";

        setTimeout(() => {
            const bestMove = findBestMove();

            if (bestMove !== -1) {
                makeMove(bestMove, AI);
            }
        }, 400);

    });

});

// Make a move

function makeMove(index, player) {

    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = player;

    cells[index].textContent = player;

    const result = checkWinner(board);

    if (result) {
        endGame(result);
        return;
    }

    if (board.every(cell => cell !== "")) {

        gameActive = false;
        drawScore++;

        drawScoreText.textContent = drawScore;

        statusText.textContent = "🤝 Game Draw!";

        return;
    }

    if (player === HUMAN) {
        statusText.textContent = "AI is thinking...";
    } else {
        statusText.textContent = "Your Turn! Choose a box.";
    }

}

// Check winner

function checkWinner(currentBoard) {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            currentBoard[a] !== "" &&
            currentBoard[a] === currentBoard[b] &&
            currentBoard[b] === currentBoard[c]
        ) {

            return {
                winner: currentBoard[a],
                combination: combination
            };

        }

    }

    return null;

}

// Minimax Algorithm

function minimax(currentBoard, depth, isMaximizing) {

    const result = checkWinner(currentBoard);

    if (result) {

        if (result.winner === AI) {
            return 10 - depth;
        }

        if (result.winner === HUMAN) {
            return depth - 10;
        }

    }

    if (currentBoard.every(cell => cell !== "")) {
        return 0;
    }

    if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {

            if (currentBoard[i] === "") {

                currentBoard[i] = AI;

                let score = minimax(
                    currentBoard,
                    depth + 1,
                    false
                );

                currentBoard[i] = "";

                bestScore = Math.max(bestScore, score);

            }

        }

        return bestScore;

    } else {

        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {

            if (currentBoard[i] === "") {

                currentBoard[i] = HUMAN;

                let score = minimax(
                    currentBoard,
                    depth + 1,
                    true
                );

                currentBoard[i] = "";

                bestScore = Math.min(bestScore, score);

            }

        }

        return bestScore;

    }

}

// Find the best AI move

function findBestMove() {

    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = AI;

            let score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {

                bestScore = score;
                bestMove = i;

            }

        }

    }

    return bestMove;

}

// End game

function endGame(result) {

    gameActive = false;

    result.combination.forEach(index => {
        cells[index].classList.add("win");
    });

    if (result.winner === HUMAN) {

        humanScore++;

        humanScoreText.textContent = humanScore;

        statusText.textContent = "🎉 Congratulations! You Won!";

    } else {

        aiScore++;

        aiScoreText.textContent = aiScore;

        statusText.textContent = "🤖 AI Wins! Try Again!";

    }

}

// Restart game

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";
        cell.classList.remove("win");

    });

    statusText.textContent = "Your Turn! Choose a box.";

}

// Reset scoreboard

function resetScore() {

    humanScore = 0;
    aiScore = 0;
    drawScore = 0;

    humanScoreText.textContent = 0;
    aiScoreText.textContent = 0;
    drawScoreText.textContent = 0;

    restartGame();

}

restartBtn.addEventListener("click", restartGame);

resetBtn.addEventListener("click", resetScore);
