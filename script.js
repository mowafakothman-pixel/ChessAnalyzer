
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --background: #0b1220;
    --panel: #111c30;
    --card: #17263d;
    --border: #263852;
    --blue: #58a6ff;
    --text: #e8eef8;
    --muted: #91a4bf;
}

body {
    background: var(--background);
    color: var(--text);
    font-family: Arial, sans-serif;
    min-height: 100vh;
}

.topbar {
    background: var(--panel);
    border-bottom: 1px solid var(--border);
    padding: 22px 5%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.topbar h1 {
    font-size: 24px;
    letter-spacing: 2px;
    color: white;
}

.topbar h1 span {
    color: var(--blue);
}

.topbar p {
    color: var(--muted);
    margin-top: 6px;
    font-size: 13px;
}

.version {
    color: var(--blue);
    border: 1px solid var(--border);
    border-radius: 7px;
    padding: 8px 12px;
    font-size: 11px;
    letter-spacing: 1px;
}

.container {
    max-width: 1200px;
    margin: 35px auto;
    padding: 0 20px;
}

.page-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.page-heading h2 {
    font-size: 25px;
    margin-bottom: 7px;
}

.page-heading p {
    color: var(--muted);
    font-size: 14px;
}

.live-indicator {
    color: #7ddba0;
    font-size: 11px;
    letter-spacing: 1px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.live-dot {
    width: 8px;
    height: 8px;
    background: #4ade80;
    border-radius: 50%;
}

.workspace {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(280px, 0.8fr);
    gap: 22px;
    align-items: start;
}

.board-panel,
.info-card {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 15px;
}

.board-panel {
    padding: 22px;
}

.board-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    gap: 10px;
}

.small-label {
    color: var(--muted);
    font-size: 10px;
    letter-spacing: 1.2px;
}

.board-top h3 {
    margin-top: 7px;
    font-size: 17px;
}

.turn-indicator {
    background: #203653;
    color: var(--blue);
    border-radius: 7px;
    padding: 8px 12px;
    font-size: 12px;
}

.board-wrapper {
    width: 100%;
    max-width: 620px;
    margin: auto;
}

.chessboard {
    width: 100%;
    aspect-ratio: 1 / 1;
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    grid-template-rows: repeat(8, 1fr);
    overflow: hidden;
    border: 3px solid #304968;
    border-radius: 5px;
}

.square {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: clamp(24px, 6.5vw, 58px);
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
}

.square.light {
    background: #e5e9f0;
    color: #111827;
}

.square.dark {
    background: #6484a5;
    color: #111827;
}

.square.selected {
    background: #e7c75d !important;
}

.square.possible {
    box-shadow: inset 0 0 0 4px #58a6ff;
}

.square.last-move {
    background: #b7c98b;
}

.square.possible::after {
    content: "";
    position: absolute;
    width: 24%;
    height: 24%;
    border-radius: 50%;
    background: rgba(15, 75, 120, 0.45);
}

.square.possible.has-piece::after {
    width: 88%;
    height: 88%;
    background: transparent;
    border: 4px solid rgba(15, 75, 120, 0.5);
}

.piece {
    position: relative;
    z-index: 1;
    line-height: 1;
    pointer-events: none;
}

.piece.white-piece {
    color: #fffdf4;
    text-shadow:
        -1px -1px 1px #222,
        1px 1px 2px #222;
}

.piece.black-piece {
    color: #171717;
    text-shadow: 0 1px 1px #fff;
}

.coordinates {
    position: absolute;
    left: 3px;
    bottom: 2px;
    font-size: 10px;
    opacity: 0.75;
    pointer-events: none;
}

.board-controls {
    display: flex;
    gap: 12px;
    margin-top: 20px;
}

.board-controls button {
    flex: 1;
    border: none;
    border-radius: 8px;
    padding: 13px;
    color: white;
    font-size: 14px;
    cursor: pointer;
}

.primary-button {
    background: #2563eb;
}

.secondary-button {
    background: #263852;
}

.board-controls button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

.sidebar {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.info-card {
    padding: 19px;
}

.card-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 17px;
}

.card-heading h3 {
    font-size: 15px;
}

.card-icon {
    color: var(--blue);
    font-size: 20px;
}

#status-detail {
    font-size: 14px;
    line-height: 1.5;
}

.status-divider {
    height: 1px;
    background: var(--border);
    margin: 15px 0;
}

.info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
    font-size: 13px;
}

.info-row span {
    color: var(--muted);
}

.info-row strong {
    color: var(--text);
}

.move-history {
    min-height: 35px;
    max-height: 180px;
    overflow-y: auto;
    color: var(--muted);
    font-size: 13px;
    line-height: 2;
    overflow-wrap: anywhere;
}

.move-number {
    color: var(--blue);
    margin-right: 5px;
}

.move-entry {
    display: inline-block;
    margin-right: 12px;
}

.engine-indicator {
    font-size: 10px;
    color: #fbbf24;
    background: #3a3020;
    border-radius: 5px;
    padding: 6px 8px;
}

.engine-indicator.ready {
    color: #7ddba0;
    background: #183728;
}

.evaluation {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.evaluation strong {
    font-size: 32px;
    color: var(--blue);
}

.evaluation p {
    font-size: 12px;
    color: var(--muted);
}

.engine-result {
    display: flex;
    flex-direction: column;
    gap: 9px;
}

.engine-result strong {
    font-size: 22px;
    color: #7ddba0;
}

.engine-status {
    color: var(--muted);
    font-size: 11px;
    line-height: 1.5;
    margin-top: 15px;
}

.promotion {
    margin-top: 15px;
    padding: 12px;
    background: var(--card);
    border-radius: 9px;
}

.promotion span {
    display: block;
    margin-bottom: 10px;
    font-size: 13px;
}

.promotion button {
    font-size: 30px;
    padding: 7px 12px;
    background: #263852;
    color: white;
    border: 0;
    border-radius: 7px;
    margin-right: 7px;
    cursor: pointer;
}

.hidden {
    display: none;
}

footer {
    text-align: center;
    color: #71849f;
    font-size: 12px;
    padding: 35px 10px;
}

@media (max-width: 850px) {
    .workspace {
        grid-template-columns: 1fr;
    }

    .board-wrapper {
        max-width: 620px;
    }

    .sidebar {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .engine-card {
        grid-column: 1 / -1;
    }
}

@media (max-width: 520px) {
    .topbar {
        padding: 18px 15px;
    }

    .topbar h1 {
        font-size: 19px;
    }

    .version {
        font-size: 9px;
        padding: 7px;
    }

    .container {
        margin: 22px auto;
        padding: 0 10px;
    }

    .page-heading h2 {
        font-size: 21px;
    }

    .page-heading p {
        font-size: 12px;
    }

    .live-indicator {
        font-size: 9px;
    }

    .board-panel {
        padding: 12px;
    }

    .square {
        font-size: clamp(24px, 10vw, 46px);
    }

    .sidebar {
        display: flex;
    }

    .board-controls button {
        font-size: 12px;
        padding: 12px 6px;
    }
}
