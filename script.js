
const board = document.getElementById("chessboard");
const status = document.getElementById("status");
const statusDetail = document.getElementById("status-detail");
const historyDisplay = document.getElementById("move-history");
const bestMoveDisplay = document.getElementById("best-move");
const evaluationDisplay = document.getElementById("evaluation");
const evaluationDescription = document.getElementById("evaluation-description");
const engineStatus = document.getElementById("engine-status");
const engineIndicator = document.getElementById("engine-indicator");
const engineDepth = document.getElementById("engine-depth");
const currentPlayer = document.getElementById("current-player");
const turnIndicator = document.getElementById("turn-indicator");
const moveCount = document.getElementById("move-count");

const undoButton = document.getElementById("undo");
const resetButton = document.getElementById("reset");

const promotionPanel = document.getElementById("promotion");
const promotionOptions = document.getElementById("promotion-options");

const game = new Chess();

let selectedSquare = null;
let possibleMoves = [];
let pendingPromotion = false;

let engine = null;
let engineReady = false;
let analysisStarted = false;
let currentAnalysisFen = null;
let analysisId = 0;
let engineBestMove = null;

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

const promotionSymbols = {
    q: { w: "♕", b: "♛" },
    r: { w: "♖", b: "♜" },
    b: { w: "♗", b: "♝" },
    n: { w: "♘", b: "♞" }
};

// =====================================
// SCHACHBRETT
// =====================================

function createBoard() {
    board.innerHTML = "";

    const position = game.board();
    const history = game.history({ verbose: true });

    const lastMove = history.length
        ? history[history.length - 1]
        : null;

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
                const pieceElement = document.createElement("span");

                pieceElement.className =
                    "piece " +
                    (piece.color === "w" ? "white-piece" : "black-piece");

                pieceElement.textContent =
                    symbols[piece.color][piece.type];

                square.appendChild(pieceElement);
            }

            if (selectedSquare === squareName) {
                square.classList.add("selected");
            }

            const isPossible = possibleMoves.some(
                move => move.to === squareName
            );

            if (isPossible) {
                square.classList.add("possible");

                if (piece) {
                    square.classList.add("has-piece");
                }
            }

            if (
                lastMove &&
                (lastMove.from === squareName ||
                 lastMove.to === squareName)
            ) {
                square.classList.add("last-move");
            }

            if (col === 0) {
                const coordinate = document.createElement("span");
                coordinate.className = "coordinates";
                coordinate.textContent = rank;
                square.appendChild(coordinate);
            }

            if (row === 7) {
                const coordinate = document.createElement("span");
                coordinate.className = "coordinates";
                coordinate.textContent = file;
                square.appendChild(coordinate);
            }

            square.addEventListener("click", () => {
                handleSquareClick(squareName);
            });

            board.appendChild(square);
        }
    }

    updateStatus();
    updateHistory();
    updateControls();

    drawBestMoveArrow();
}

// =====================================
// FIGUREN BEWEGEN
// =====================================

function handleSquareClick(square) {

    if (game.game_over() || pendingPromotion) return;

    const piece = game.get(square);

    if (selectedSquare) {

        const choices = possibleMoves.filter(
            move => move.to === square
        );

        if (choices.length > 1) {
            showPromotion(choices);
            return;
        }

        if (choices.length === 1) {
            makeMove(choices[0]);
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

function makeMove(move) {

    const result = game.move({
        from: move.from,
        to: move.to,
        promotion: move.promotion || "q"
    });

    if (!result) return;

    selectedSquare = null;
    possibleMoves = [];
    pendingPromotion = false;

    hidePromotion();
    createBoard();
    analyzePosition();
}

// =====================================
// BAUERNUMWANDLUNG
// =====================================

function showPromotion(choices) {

    pendingPromotion = true;
    promotionOptions.innerHTML = "";

    const color = game.turn();

    choices.forEach(move => {

        const button = document.createElement("button");

        button.textContent =
            promotionSymbols[move.promotion][color];

        button.addEventListener("click", () => {
            makeMove(move);
        });

        promotionOptions.appendChild(button);
    });

    promotionPanel.classList.remove("hidden");
}

function hidePromotion() {
    promotionPanel.classList.add("hidden");
    promotionOptions.innerHTML = "";
}

// =====================================
// SPIELSTATUS
// =====================================

function updateStatus() {

    const whiteToMove = game.turn() === "w";
    const player = whiteToMove ? "Weiß" : "Schwarz";

    currentPlayer.textContent = player;
    turnIndicator.textContent = player;

    if (game.in_checkmate()) {

        const winner = whiteToMove ? "Schwarz" : "Weiß";

        status.textContent = "Schachmatt!";
        statusDetail.textContent = winner + " gewinnt!";

    } else if (game.in_stalemate()) {

        status.textContent = "Remis!";
        statusDetail.textContent = "Patt – keine legalen Züge.";

    } else if (game.in_draw()) {

        status.textContent = "Remis!";
        statusDetail.textContent = "Die Partie ist unentschieden.";

    } else if (game.in_check()) {

        status.textContent = "Schach!";
        statusDetail.textContent = player + " steht im Schach.";

    } else {

        status.textContent = player + " ist am Zug.";
        statusDetail.textContent = "Die Partie läuft.";
    }

    moveCount.textContent =
        Math.ceil(game.history().length / 2);
}

// =====================================
// ZUGVERLAUF
// =====================================

function updateHistory() {

    const moves = game.history({ verbose: true });

    historyDisplay.innerHTML = "";

    if (!moves.length) {
        historyDisplay.textContent = "Noch keine Züge";
        return;
    }

    for (let i = 0; i < moves.length; i += 2) {

        const entry = document.createElement("span");
        entry.className = "move-entry";

        const number = document.createElement("strong");
        number.className = "move-number";
        number.textContent = (Math.floor(i / 2) + 1) + ".";

        const white = document.createElement("span");
        white.textContent = moves[i].san;

        entry.appendChild(number);
        entry.appendChild(white);

        if (moves[i + 1]) {
            const black = document.createElement("span");
            black.textContent = " " + moves[i + 1].san;
            entry.appendChild(black);
        }

        historyDisplay.appendChild(entry);
    }

    historyDisplay.scrollTop = historyDisplay.scrollHeight;
}

// =====================================
// BEDIENELEMENTE
// =====================================

function updateControls() {
    undoButton.disabled = game.history().length === 0;
}

undoButton.addEventListener("click", () => {

    if (!game.history().length) return;

    game.undo();

    selectedSquare = null;
    possibleMoves = [];
    pendingPromotion = false;

    hidePromotion();
    createBoard();
    analyzePosition();
});

resetButton.addEventListener("click", () => {

    game.reset();

    selectedSquare = null;
    possibleMoves = [];
    pendingPromotion = false;

    hidePromotion();
    createBoard();
    analyzePosition();
});

// =====================================
// STOCKFISH
// =====================================

const ENGINE_BASE =
    "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/";

function setEngineStatus(message) {
    engineStatus.textContent = message;
}

function initializeEngine() {

    try {

        setEngineStatus("Stockfish wird geladen ...");

        const workerCode = `
            self.Module = {
                locateFile: function(path) {
                    return "${ENGINE_BASE}" + path;
                }
            };

            importScripts(
                "${ENGINE_BASE}stockfish-19-lite-single.js"
            );
        `;

        const blob = new Blob(
            [workerCode],
            { type: "application/javascript" }
        );

        const workerURL = URL.createObjectURL(blob);

        engine = new Worker(workerURL);

        engine.onmessage = handleEngineMessage;

        engine.onerror = function(error) {

            engineReady = false;

            engineIndicator.textContent = "FEHLER";
            engineIndicator.classList.remove("ready");

            setEngineStatus(
                "Stockfish konnte nicht geladen werden. " +
                "Bitte Internetverbindung prüfen."
            );

            console.error("Stockfish:", error);
        };

        engine.postMessage("uci");

    } catch (error) {

        setEngineStatus("Engine konnte nicht gestartet werden.");

        console.error(error);
    }
}

// =====================================
// ENGINE NACHRICHTEN
// =====================================

function handleEngineMessage(event) {

    const message = String(event.data).trim();

    if (message === "uciok") {
        engine.postMessage("isready");
        return;
    }

    if (message === "readyok") {

        engineReady = true;

        engineIndicator.textContent = "ONLINE";
        engineIndicator.classList.add("ready");

        setEngineStatus("Stockfish ist bereit.");

        analyzePosition();
        return;
    }

    if (message.startsWith("info ")) {

        if (!analysisStarted) return;

        if (!message.includes(" score ")) return;

        updateEvaluation(message);
        return;
    }

    if (message.startsWith("bestmove ")) {

        if (!analysisStarted || !currentAnalysisFen) return;

        const uciMove = message.split(/\s+/)[1];

        if (!uciMove || uciMove === "(none)") {
            bestMoveDisplay.textContent = "Kein Zug verfügbar";
            return;
        }

        displayBestMove(uciMove);
    }
}

// =====================================
// POSITION ANALYSIEREN
// =====================================

function analyzePosition() {

    if (!engine || !engineReady) return;

    analysisId++;

    const fen = game.fen();

    engineBestMove = null;
    drawBestMoveArrow();

    if (game.game_over()) {

        engine.postMessage("stop");

        analysisStarted = false;
        currentAnalysisFen = null;

        bestMoveDisplay.textContent = "Partie beendet";
        evaluationDescription.textContent = "Endstellung";
        engineDepth.textContent = "--";

        return;
    }

    engine.postMessage("stop");

    currentAnalysisFen = fen;
    analysisStarted = true;

    evaluationDisplay.textContent = "--";
    evaluationDescription.textContent = "Analyse läuft ...";
    bestMoveDisplay.textContent = "Berechnung ...";
    engineDepth.textContent = "--";

    setEngineStatus("Stellung wird analysiert ...");

    engine.postMessage("position fen " + fen);

    engine.postMessage("go depth 12");
}

// =====================================
// BEWERTUNG
// =====================================

function updateEvaluation(message) {

    if (game.fen() !== currentAnalysisFen) return;

    const depthMatch = message.match(/\bdepth (\d+)/);

    const scoreMatch = message.match(
        /\bscore (cp|mate) (-?\d+)/
    );

    if (depthMatch) {
        engineDepth.textContent = depthMatch[1];
    }

    if (!scoreMatch) return;

    const type = scoreMatch[1];
    let score = Number(scoreMatch[2]);

    if (game.turn() === "b") {
        score = -score;
    }

    if (type === "mate") {

        evaluationDisplay.textContent =
            score > 0 ? "Matt +" + score : "Matt " + score;

        evaluationDescription.textContent =
            "Erzwungenes Matt aus Sicht von Weiß.";

    } else {

        const pawns = score / 100;

        evaluationDisplay.textContent =
            (pawns > 0 ? "+" : "") + pawns.toFixed(2);

        if (pawns > 0.5) {
            evaluationDescription.textContent = "Weiß steht besser.";
        } else if (pawns < -0.5) {
            evaluationDescription.textContent = "Schwarz steht besser.";
        } else {
            evaluationDescription.textContent =
                "Ungefähr ausgeglichene Stellung.";
        }
    }
}

// =====================================
// ENGINE-PFEIL
// =====================================

function drawBestMoveArrow() {

    const oldArrow = board.querySelector(".engine-arrow");

    if (oldArrow) {
        oldArrow.remove();
    }

    if (!engineBestMove) return;

    const svgNS = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(svgNS, "svg");

    svg.classList.add("engine-arrow");

    svg.setAttribute("viewBox", "0 0 800 800");
    svg.setAttribute("preserveAspectRatio", "none");

    const from = engineBestMove.from;
    const to = engineBestMove.to;

    const x1 = "abcdefgh".indexOf(from[0]) * 100 + 50;
    const y1 = (8 - Number(from[1])) * 100 + 50;

    const x2 = "abcdefgh".indexOf(to[0]) * 100 + 50;
    const y2 = (8 - Number(to[1])) * 100 + 50;

    const defs = document.createElementNS(svgNS, "defs");

    const marker = document.createElementNS(svgNS, "marker");

    marker.setAttribute("id", "engine-arrowhead");
    marker.setAttribute("markerWidth", "12");
    marker.setAttribute("markerHeight", "12");
    marker.setAttribute("refX", "10");
    marker.setAttribute("refY", "6");
    marker.setAttribute("orient", "auto");
    marker.setAttribute("markerUnits", "userSpaceOnUse");

    const arrowHead = document.createElementNS(svgNS, "path");

    arrowHead.setAttribute("d", "M0,0 L12,6 L0,12 Z");
    arrowHead.setAttribute("fill", "#ff7900");

    marker.appendChild(arrowHead);
    defs.appendChild(marker);
    svg.appendChild(defs);

    const line = document.createElementNS(svgNS, "line");

    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);

    line.setAttribute("stroke", "#ff7900");
    line.setAttribute("stroke-width", "9");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("marker-end", "url(#engine-arrowhead)");

    svg.appendChild(line);

    board.appendChild(svg);
}

// =====================================
// BESTEN ZUG ANZEIGEN
// =====================================

function displayBestMove(uciMove) {

    if (game.fen() !== currentAnalysisFen) return;

    const from = uciMove.substring(0, 2);
    const to = uciMove.substring(2, 4);
    const promotion = uciMove.substring(4, 5);

    const temporaryGame = new Chess(currentAnalysisFen);

    const move = temporaryGame.move({
        from: from,
        to: to,
        promotion: promotion || "q"
    });

    if (!move) {
        bestMoveDisplay.textContent = "Nicht verfügbar";
        return;
    }

    engineBestMove = {
        from: from,
        to: to
    };

    bestMoveDisplay.textContent =
        move.san + " (" + from + " → " + to + ")";

    drawBestMoveArrow();

    setEngineStatus("Analyse abgeschlossen.");
}

// =====================================
// START
// =====================================

createBoard();
initializeEngine();
