'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { ArrowUp, Cpu, RotateCcw } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { useLab } from '@/providers/LabProvider';
import { MagneticButton } from '@/components/ui/MagneticButton';

const PIECE_UNICODE = {
  wp: '♙',
  wn: '♘',
  wb: '♗',
  wr: '♖',
  wq: '♕',
  wk: '♔',
  bp: '♟',
  bn: '♞',
  bb: '♝',
  br: '♜',
  bq: '♛',
  bk: '♚',
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];
const DEFAULT_DIFFICULTY = 'medium';

export function ChessRoomSection() {
  const { scrollToSection } = useLab();
  const [game, setGame] = useState(() => new Chess());
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalTargets, setLegalTargets] = useState([]);
  const [aiThinking, setAiThinking] = useState(false);
  const [promotionPending, setPromotionPending] = useState(null);

  const workerRef = useRef(null);

  const getWorker = useCallback(() => {
    if (!workerRef.current && typeof Worker !== 'undefined') {
      workerRef.current = new Worker('/workers/chess-ai.worker.js');
    }
    return workerRef.current;
  }, []);

  useEffect(() => {
    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
    };
  }, []);

  const gameStatus = useMemo(() => {
    if (game.isCheckmate()) {
      return game.turn() === 'w'
        ? 'Checkmate — AI wins'
        : 'Checkmate — You win';
    }
    if (game.isStalemate()) return 'Draw — Stalemate';
    if (game.isThreefoldRepetition()) return 'Draw — Threefold Repetition';
    if (game.isInsufficientMaterial()) return 'Draw — Insufficient Material';
    if (game.isDraw()) return 'Draw';
    if (game.inCheck()) {
      return game.turn() === 'w' ? 'Check — Your Move' : 'Check — AI Thinking';
    }
    return game.turn() === 'w' ? 'Your Move (White)' : 'AI Thinking...';
  }, [game]);

  const triggerAiMove = useCallback(
    (currentFen) => {
      const clone = new Chess(currentFen);
      if (clone.isGameOver() || clone.turn() !== 'b') return;

      const moves = clone.moves({ verbose: true });
      if (moves.length === 0) return;

      setAiThinking(true);
      const worker = getWorker();
      if (!worker) {
        setAiThinking(false);
        return;
      }

      worker.onmessage = (e) => {
        const best = e.data?.bestMove;
        if (best) {
          const next = new Chess(currentFen);
          next.move({
            from: best.from,
            to: best.to,
            promotion: best.promotion || 'q',
          });
          setGame(next);
        }
        setAiThinking(false);
      };

      worker.postMessage({ moves, difficulty: DEFAULT_DIFFICULTY });
    },
    [getWorker]
  );

  const attemptMove = useCallback(
    (from, to, promotionPiece = null) => {
      const clone = new Chess(game.fen());
      const piece = clone.get(from);
      const isPromotion =
        piece?.type === 'p' &&
        ((piece.color === 'w' && to[1] === '8') ||
          (piece.color === 'b' && to[1] === '1'));

      if (isPromotion && !promotionPiece) {
        setPromotionPending({ from, to });
        return;
      }

      try {
        const result = clone.move({
          from,
          to,
          promotion: promotionPiece || undefined,
        });
        if (result) {
          setGame(clone);
          setSelectedSquare(null);
          setLegalTargets([]);
          setPromotionPending(null);
          if (!clone.isGameOver()) {
            triggerAiMove(clone.fen());
          }
        }
      } catch {
        setSelectedSquare(null);
        setLegalTargets([]);
      }
    },
    [game, triggerAiMove]
  );

  const handleSquareClick = (square) => {
    if (aiThinking || game.isGameOver() || game.turn() !== 'w') return;

    if (selectedSquare && legalTargets.includes(square)) {
      attemptMove(selectedSquare, square);
      return;
    }

    const piece = game.get(square);
    if (piece && piece.color === 'w') {
      setSelectedSquare(square);
      const moves = game.moves({ square, verbose: true });
      setLegalTargets(moves.map((m) => m.to));
    } else {
      setSelectedSquare(null);
      setLegalTargets([]);
    }
  };

  const handleRestart = () => {
    setGame(new Chess());
    setSelectedSquare(null);
    setLegalTargets([]);
    setPromotionPending(null);
    setAiThinking(false);
  };

  return (
    <section
      id="chess"
      className="relative z-10 scroll-mt-24 px-5 py-16 sm:px-10 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-lab-cyan/70" />
              <span className="lab-eyebrow">Chamber 10 — The Chess Room</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold text-lab-text sm:text-5xl">
              Strategic Play vs. AI
            </h2>
            <p className="mt-3 max-w-xl text-sm text-lab-muted">
              Play against an off-thread Web Worker AI opponent (automated engine).
            </p>
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-secondary/80 px-5 py-2.5 font-mono text-xs text-lab-text transition-colors hover:border-lab-cyan/50 hover:text-lab-cyan"
          >
            <RotateCcw className="h-3.5 w-3.5 text-lab-cyan" />
            <span>Restart</span>
          </button>
        </div>

        {/* Minimal Centered Chessboard */}
        <div className="lab-surface relative mx-auto mt-10 flex max-w-[540px] flex-col items-center rounded-3xl p-4 sm:mt-12 sm:p-6">
          <div className="mb-4 flex w-full items-center justify-between px-1">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-lab-cyan">
              <Cpu className="h-3.5 w-3.5" />
              <span>{gameStatus}</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-lab-muted">
              {aiThinking ? 'Computing' : 'AI · Medium'}
            </span>
          </div>

          <div className="grid aspect-square w-full grid-cols-8 overflow-hidden rounded-2xl border border-lab-border shadow-2xl shadow-black/70">
            {RANKS.map((rank, rIdx) =>
              FILES.map((file, fIdx) => {
                const square = `${file}${rank}`;
                const isLight = (rIdx + fIdx) % 2 === 0;
                const piece = game.get(square);
                const isSelected = selectedSquare === square;
                const isLegal = legalTargets.includes(square);

                return (
                  <button
                    key={square}
                    type="button"
                    draggable={Boolean(piece && piece.color === 'w')}
                    onDragStart={() => handleSquareClick(square)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (selectedSquare && legalTargets.includes(square)) {
                        attemptMove(selectedSquare, square);
                      }
                    }}
                    onClick={() => handleSquareClick(square)}
                    aria-label={`Square ${square}`}
                    className={`relative flex aspect-square items-center justify-center text-2xl transition-colors sm:text-4xl ${
                      isLight ? 'bg-[#222621]' : 'bg-[#101210]'
                    } ${isSelected ? 'ring-2 ring-inset ring-lab-cyan' : ''}`}
                  >
                    {isLegal && (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute rounded-full ${
                          piece
                            ? 'inset-1 border-2 border-lab-cyan/80'
                            : 'h-3 w-3 bg-lab-cyan/70'
                        }`}
                      />
                    )}
                    {piece && (
                      <span
                        className={
                          piece.color === 'w'
                            ? 'text-[#F5F1E8] drop-shadow-[0_2px_6px_rgba(242,201,138,0.35)]'
                            : 'text-[#C8934F] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
                        }
                      >
                        {PIECE_UNICODE[`${piece.color}${piece.type}`]}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Pawn Promotion Modal */}
          {promotionPending && (
            <div className="lab-glass absolute inset-0 flex items-center justify-center rounded-3xl">
              <div className="rounded-2xl border border-lab-border bg-lab-bg p-5 text-center">
                <p className="font-mono text-xs uppercase tracking-wider text-lab-cyan">
                  Promote Pawn
                </p>
                <div className="mt-4 flex gap-3">
                  {['q', 'r', 'b', 'n'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() =>
                        attemptMove(promotionPending.from, promotionPending.to, p)
                      }
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-lab-border bg-lab-secondary text-2xl text-lab-text hover:border-lab-cyan"
                    >
                      {PIECE_UNICODE[`w${p}`]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Expressive Outro & Return to Top */}
        <footer className="mt-16 border-t border-lab-border/80 pt-10 sm:mt-20">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-semibold tracking-[0.16em] text-lab-text">
                {PROFILE.displayName}
              </p>
              <p className="mt-1 font-mono text-[11px] text-lab-muted">
                {PROFILE.primaryTagline} · {PROFILE.secondaryTagline}
              </p>
            </div>

            <MagneticButton
              onClick={() => scrollToSection('hero')}
              className="inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-secondary/80 px-5 py-2.5 font-mono text-xs text-lab-text hover:border-lab-cyan/50 hover:text-lab-cyan"
            >
              <ArrowUp className="h-3.5 w-3.5 text-lab-cyan" />
              <span>Return to Entrance</span>
            </MagneticButton>
          </div>
        </footer>
      </div>
    </section>
  );
}
