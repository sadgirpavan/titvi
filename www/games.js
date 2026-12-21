const GAMES_STORAGE_KEY = 'titvi_games_state_v1';

const CHESS_START = [
  ['♜','♞','♝','♛','♚','♝','♞','♜'],
  ['♟','♟','♟','♟','♟','♟','♟','♟'],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['♙','♙','♙','♙','♙','♙','♙','♙'],
  ['♖','♘','♗','♕','♔','♗','♘','♖']
];

const LUDO_COLORS = {
  red: '#ef4444',
  green: '#22c55e',
  yellow: '#eab308',
  blue: '#3b82f6'
};

const DEFAULT_GAMES_STATE = {
  ludoPos: 0,
  lastDice: 1,
  chessTurn: 'White',
  chessMoves: 0,
  chessBoard: structuredClone(CHESS_START)
};

function loadGamesState() {
  try {
    const raw = localStorage.getItem(GAMES_STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_GAMES_STATE);
    const parsed = JSON.parse(raw);
    return {
      ludoPos: Number(parsed.ludoPos) || 0,
      lastDice: Number(parsed.lastDice) || 1,
      chessTurn: parsed.chessTurn === 'Black' ? 'Black' : 'White',
      chessMoves: Number(parsed.chessMoves) || 0,
      chessBoard: Array.isArray(parsed.chessBoard) && parsed.chessBoard.length === 8
        ? parsed.chessBoard
        : structuredClone(CHESS_START)
    };
  } catch {
    return structuredClone(DEFAULT_GAMES_STATE);
  }
}

function saveGamesState() {
  localStorage.setItem(GAMES_STORAGE_KEY, JSON.stringify(gamesState));
}

let gamesState = loadGamesState();
let activeGame = null;
let selectedChessCell = null;

window.openMiniGame = function openMiniGame(gameId) {
  activeGame = gameId;
  selectedChessCell = null;
  window.renderMiniGameView();
};

window.closeMiniGame = function closeMiniGame() {
  activeGame = null;
  selectedChessCell = null;
  if (typeof window.openTab === 'function') {
    window.openTab('gems');
  }
};

window.rollLudoDice = function rollLudoDice() {
  const dice = Math.floor(Math.random() * 6) + 1;
  gamesState.lastDice = dice;
  gamesState.ludoPos = (gamesState.ludoPos + dice) % 24;
  saveGamesState();
  window.renderMiniGameView();
};

window.resetLudoBoard = function resetLudoBoard() {
  gamesState.ludoPos = 0;
  gamesState.lastDice = 1;
  saveGamesState();
  window.renderMiniGameView();
};

window.selectChessSquare = function selectChessSquare(r, c) {
  const piece = gamesState.chessBoard[r][c];
  if (!selectedChessCell) {
    if (!piece) return;
    selectedChessCell = { r, c };
    window.renderMiniGameView();
    return;
  }

  const from = selectedChessCell;
  if (from.r === r && from.c === c) {
    selectedChessCell = null;
    window.renderMiniGameView();
    return;
  }

  gamesState.chessBoard[r][c] = gamesState.chessBoard[from.r][from.c];
  gamesState.chessBoard[from.r][from.c] = '';
  gamesState.chessMoves += 1;
  gamesState.chessTurn = gamesState.chessTurn === 'White' ? 'Black' : 'White';
  selectedChessCell = null;
  saveGamesState();
  window.renderMiniGameView();
};

window.resetChessBoard = function resetChessBoard() {
  gamesState = loadGamesState();
  gamesState.chessBoard = structuredClone(CHESS_START);
  gamesState.chessTurn = 'White';
  gamesState.chessMoves = 0;
  selectedChessCell = null;
  saveGamesState();
  window.renderMiniGameView();
};

window.renderMiniGameView = function renderMiniGameView() {
  const container = document.getElementById('mainView');
  if (!container) return;

  if (activeGame === 'ludo') {
    const cells = Array.from({ length: 24 }, (_, idx) => {
      const active = idx === gamesState.ludoPos;
      return `
        <div style="height:36px;border-radius:8px;display:grid;place-items:center;font-size:12px;font-weight:700;background:${active ? 'linear-gradient(135deg,#34d399,#22d3ee)' : 'rgba(15,23,42,0.85)'};color:${active ? '#070b14' : '#94a3b8'};border:1px solid rgba(255,255,255,0.12);">
          ${active ? '🪙' : idx + 1}
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <button class="back-btn" onclick="window.closeMiniGame()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
        <div style="font-weight:700;font-size:16px;">🎲 लुडो ट्रॅक</div>
        <button onclick="window.resetLudoBoard()" style="padding:6px 10px;border-radius:10px;border:none;background:#fbbf24;color:#070b14;font-weight:700;font-size:11.5px;cursor:pointer;">रीसेट</button>
      </div>
      <div class="shell-card" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;">
        <div>फासा: <strong style="color:#22d3ee;font-size:18px;">${gamesState.lastDice}</strong></div>
        <button onclick="window.rollLudoDice()" style="padding:8px 16px;border-radius:999px;border:none;background:linear-gradient(135deg,#34d399,#22d3ee);color:#070b14;font-weight:700;cursor:pointer;">फासा टाका</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;">${cells}</div>
    `;
    return;
  }

  const boardHtml = gamesState.chessBoard.map((row, r) => row.map((piece, c) => {
    const isDark = (r + c) % 2 === 1;
    const isSelected = selectedChessCell && selectedChessCell.r === r && selectedChessCell.c === c;
    return `
      <button onclick="window.selectChessSquare(${r},${c})" style="aspect-ratio:1/1;border:none;border-radius:6px;font-size:20px;cursor:pointer;background:${isSelected ? '#fbbf24' : isDark ? '#1e293b' : '#cbd5e1'};color:${isDark ? '#f8fafc' : '#0f172a'};display:grid;place-items:center;">
        ${piece}
      </button>
    `;
  }).join('')).join('');

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <button class="back-btn" onclick="window.closeMiniGame()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
      <div style="font-weight:700;font-size:16px;">♟ बुद्धिबळ</div>
      <button onclick="window.resetChessBoard()" style="padding:6px 10px;border-radius:10px;border:none;background:#c084fc;color:#070b14;font-weight:700;font-size:11.5px;cursor:pointer;">रीसेट</button>
    </div>
    <div class="shell-card" style="margin-bottom:10px;display:flex;justify-content:space-between;font-size:12.5px;">
      <span>आळी: <strong>${gamesState.chessTurn}</strong></span>
      <span>चाली: <strong>${gamesState.chessMoves}</strong></span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;padding:6px;border-radius:12px;background:rgba(15,23,42,0.9);border:1px solid rgba(255,255,255,0.14);">
      ${boardHtml}
    </div>
  `;
};
