
const board = document.getElementById("chessboard");
const status = document.getElementById("status");
const historyDisplay = document.getElementById("move-history");
const bestMove = document.getElementById("best-move");

const game = new Chess();

let selectedSquare = null;
let possibleMoves = [];

const symbols = {
    w: {
        k: "♔", q: "♕", r: "♖",
        b: "♗", n: "♘", p: "♙"
    },
    b: {
        k: "♚", q: "♛", r: "♜",
        b: "♝", n: "♞", p: "♟"
    }
};

function createBoard() {
    board.innerHTML = "";

    const position = game.board();

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {

            const square = document.createElement("div");

            square.classList.add("square");

            const isLight = (row + col) % 2 === 0;
            square.classList.add(isLight ? "light" : "dark");

            const file = "abcdefgh"[col];
            const rank = 8 - row;
            const squareName = file + rank;

            const piece = position[row][col];

            if (piece) {
                square.textContent =
                    symbols[piece.color][piece.type];
            }

            if (selectedSquare === squareName) {
                square.classList.add("selected");
            }

            if (possibleMoves.some(move => move.to === squareName)) {
                square.classList.add("possible");
            }

            square.addEventListener("click", () => {
                handleSquareClick(squareName);
            });

            board.appendChild(square);
        }
    }

    updateStatus();
}

function handleSquareClick(square) {

    const piece = game.get(square);

    if (selectedSquare) {

        const move = game.move({
            from: selectedSquare,
            to: square,
            promotion: "q"
        });

        if (move) {
            selectedSquare = null;
            possibleMoves = [];

            createBoard();
            updateHistory();
            return;
        }

        if (piece && piece.color === game.turn()) {
            selectPiece(square);
            return;
        }

        selectedSquare = null;
        possibleMoves = [];

        createBoard();
        return;
    }

    if (piece && piece.color === game.turn()) {
        selectPiece(square);
    }
}

function selectPiece(square) {
    selectedSquare = square;

    possibleMoves = game.moves({
        square: square,
        verbose: true
    });

    createBoard();
}

function updateStatus() {

    if (game.in_checkmate()) {
        status.textContent = "Schachmatt!";
    } else if (game.in_draw()) {
        status.textContent = "Remis!";
    } else if (game.in_check()) {
        status.textContent =
            (game.turn() === "w" ? "Weiß" : "Schwarz") +
            " ist im Schach!";
    } else {
        status.textContent =
            (game.turn() === "w" ? "Weiß" : "Schwarz") +
            " ist am Zug.";
    }
}

function updateHistory() {

    const moves = game.history();

    historyDisplay.textContent =
        moves.length ? moves.join(" ") : "Noch keine Züge";
}

document.getElementById("undo").addEventListener("click", () => {
    game.undo();

    selectedSquare = null;
    possibleMoves = [];

    createBoard();
    updateHistory();
});

document.getElementById("reset").addEventListener("click", () => {
    game.reset();

    selectedSquare = null;
    possibleMoves = [];

    createBoard();
    updateHistory();

    bestMove.textContent = "Engine noch nicht verbunden.";
});

bestMove.textContent = "Engine noch nicht verbunden.";

createBoard();
updateHistory();
