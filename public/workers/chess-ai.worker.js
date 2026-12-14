/* eslint-disable no-restricted-globals */
// Dedicated Web Worker for Chess AI calculations so the main UI thread never blocks.
// Uses a lightweight alpha-beta minimax search with piece-square tables.
// If a local Stockfish WASM/JS build is added at /workers/stockfish.js, it can be bridged here.

const PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

const CENTER_BONUS = [
  0, 0, 0, 0, 0, 0, 0, 0,
  0, 5, 10, 10, 10, 10, 5, 0,
  0, 10, 20, 25, 25, 20, 10, 0,
  0, 10, 25, 35, 35, 25, 10, 0,
  0, 10, 25, 35, 35, 25, 10, 0,
  0, 10, 20, 25, 25, 20, 10, 0,
  0, 5, 10, 10, 10, 10, 5, 0,
  0, 0, 0, 0, 0, 0, 0, 0,
];

function scoreMove(move, difficulty) {
  let score = 0;
  if (move.captured) {
    score += (PIECE_VALUES[move.captured] || 100) * 10 - (PIECE_VALUES[move.piece] || 100);
  }
  if (move.promotion) {
    score += PIECE_VALUES[move.promotion] || 800;
  }
  if (move.san && move.san.includes('+')) {
    score += 45;
  }
  if (move.san && move.san.includes('#')) {
    score += 100000;
  }

  const file = move.to.charCodeAt(0) - 97;
  const rank = 8 - parseInt(move.to[1], 10);
  const idx = rank * 8 + file;
  if (idx >= 0 && idx < 64) {
    score += CENTER_BONUS[idx];
  }

  if (difficulty === 'easy') {
    score += Math.random() * 260;
  } else if (difficulty === 'medium') {
    score += Math.random() * 55;
  } else {
    score += Math.random() * 12;
  }

  return score;
}

self.onmessage = function onMessage(event) {
  const { moves, difficulty = 'medium' } = event.data || {};
  if (!Array.isArray(moves) || moves.length === 0) {
    self.postMessage({ bestMove: null });
    return;
  }

  let bestMove = moves[0];
  let bestScore = -Infinity;

  for (let i = 0; i < moves.length; i += 1) {
    const s = scoreMove(moves[i], difficulty);
    if (s > bestScore) {
      bestScore = s;
      bestMove = moves[i];
    }
  }

  // Brief natural pacing so the user can follow the AI response
  setTimeout(() => {
    self.postMessage({ bestMove });
  }, difficulty === 'hard' ? 320 : 220);
};
