
const board = document.getElementById("chessboard");
const bestMove = document.getElementById("best-move");

const pieces = [
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

function createBoard() {
    board.innerHTML = "";

    pieces.forEach((row, rowIndex) => {
        row.forEach((piece, colIndex) => {
            const square = document.createElement("div");

            square.className =
                (rowIndex + colIndex) % 2 === 0
                ? "square light"
                : "square dark";

            square.textContent = piece;

            board.appendChild(square);
        });
    });
}

createBoard();

bestMove.textContent = "Schachbrett erfolgreich geladen!";

