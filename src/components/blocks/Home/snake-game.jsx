"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { FaPlay, FaPause, FaRedo } from "react-icons/fa";
import { Trophy } from "lucide-react";

const GRID_SIZE = 20;
const BASE_SPEED = 120;

const SnakeGame = () => {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 5 });
  const [direction, setDirection] = useState({ x: 0, y: -1 });
  const [nextDirection, setNextDirection] = useState({ x: 0, y: -1 });
  const [status, setStatus] = useState("idle");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const gameLoop = useRef(null);
  const touchStart = useRef(null);
  const boardRef = useRef(null);

  useEffect(() => {
    const saved =
      typeof window !== "undefined"
        ? localStorage.getItem("pro_snake_highscore")
        : 0;
    if (saved) setHighScore(parseInt(saved));
  }, []);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("pro_snake_highscore", score);
    }
  }, [score, highScore]);

  const spawnFood = useCallback((currentSnake) => {
    let newFood, valid = false;
    while (!valid) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line
      valid = !currentSnake.some(
        (seg) => seg.x === newFood.x && seg.y === newFood.y
      );
    }
    return newFood;
  }, []);

  const tick = useCallback(() => {
    setSnake((prev) => {
      const head = prev[0];
      const newHead = {
        x: head.x + nextDirection.x,
        y: head.y + nextDirection.y,
      };

      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE ||
        prev.some((s) => s.x === newHead.x && s.y === newHead.y)
      ) {
        setStatus("gameover");
        return prev;
      }

      const newSnake = [newHead, ...prev];
      setDirection(nextDirection);

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(spawnFood(newSnake));
      } else {
        newSnake.pop();
      }
      return newSnake;
    });
  }, [nextDirection, food, spawnFood]);

  useEffect(() => {
    if (status === "playing") {
      const speed = Math.max(60, BASE_SPEED - Math.floor(score / 50) * 2);
      gameLoop.current = setInterval(tick, speed);
    } else {
      clearInterval(gameLoop.current);
    }
    return () => clearInterval(gameLoop.current);
  }, [status, tick, score]);

  useEffect(() => {
    const handleKey = (e) => {
      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)
      )
        e.preventDefault();

      if (e.key === " ") {
        if (status === "gameover" || status === "idle") startNewGame();
        else setStatus((s) => (s === "playing" ? "paused" : "playing"));
        return;
      }

      if (status !== "playing") return;

      const { x, y } = direction;
      switch (e.key) {
        case "ArrowUp":    if (y === 0) setNextDirection({ x: 0, y: -1 }); break;
        case "ArrowDown":  if (y === 0) setNextDirection({ x: 0, y: 1 });  break;
        case "ArrowLeft":  if (x === 0) setNextDirection({ x: -1, y: 0 }); break;
        case "ArrowRight": if (x === 0) setNextDirection({ x: 1, y: 0 });  break;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [status, direction]);

  const handleTouchStart = (e) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e) => {
    if (e.cancelable) e.preventDefault();
  };

  const handleTouchEnd = (e) => {
    if (!touchStart.current || status !== "playing") return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0 && direction.x === 0) setNextDirection({ x: 1, y: 0 });
      else if (dx < 0 && direction.x === 0) setNextDirection({ x: -1, y: 0 });
    } else {
      if (dy > 0 && direction.y === 0) setNextDirection({ x: 0, y: 1 });
      else if (dy < 0 && direction.y === 0) setNextDirection({ x: 0, y: -1 });
    }
  };

  useEffect(() => {
    const node = boardRef.current;
    if (node) {
      node.addEventListener("touchmove", handleTouchMove, { passive: false });
      return () => node.removeEventListener("touchmove", handleTouchMove);
    }
  }, []);

  const startNewGame = () => {
    setSnake([{ x: 10, y: 10 }, { x: 10, y: 11 }]);
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setScore(0);
    setStatus("playing");
    setFood(spawnFood([]));
  };

  return (
    <div className="w-full h-full flex flex-col select-none touch-none gap-2.5">
      {/* HUD bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl shrink-0">
        <div className="flex gap-4">
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase text-slate-400 tracking-widest mb-0.5">
              Score
            </span>
            <span className="text-sm font-bold text-slate-900 leading-none tabular-nums">
              {score}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase text-slate-400 tracking-widest mb-0.5 flex items-center gap-1">
              <Trophy className="w-2.5 h-2.5 text-amber-500" />
              Best
            </span>
            <span className="text-sm font-bold text-amber-500 leading-none tabular-nums">
              {highScore}
            </span>
          </div>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() =>
              status === "playing" ? setStatus("paused") : setStatus("playing")
            }
            className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 transition-colors disabled:opacity-40"
            disabled={status === "gameover" || status === "idle"}
            aria-label={status === "paused" ? "Resume" : "Pause"}
          >
            {status === "paused" ? <FaPlay size={9} /> : <FaPause size={9} />}
          </button>
          <button
            onClick={startNewGame}
            className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 transition-colors"
            aria-label="Restart"
          >
            <FaRedo size={9} />
          </button>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <div
          ref={boardRef}
          className="relative rounded-xl border border-slate-200 overflow-hidden touch-none bg-white shadow-inner"
          style={{
            aspectRatio: "1/1",
            height: "100%",
            maxHeight: "100%",
            maxWidth: "100%",
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Subtle grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(100,116,139,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.06) 1px, transparent 1px)",
              backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`,
            }}
          />

          {/* Cells */}
          <div
            className="relative w-full h-full grid"
            style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
          >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
              const x = i % GRID_SIZE;
              const y = Math.floor(i / GRID_SIZE);
              const isFood = food.x === x && food.y === y;
              const isHead =
                snake[0] && snake[0].x === x && snake[0].y === y;
              const isSnake =
                !isHead && snake.some((s) => s.x === x && s.y === y);

              if (!isFood && !isHead && !isSnake) return <div key={i} />;

              return (
                <div key={i} className="relative w-full h-full p-[1.5px]">
                  {isFood && (
                    <div className="w-full h-full bg-emerald-500 rounded-full shadow-sm animate-pulse" />
                  )}
                  {isHead && (
                    <div className="w-full h-full bg-blue-700 rounded-[3px] shadow-sm" />
                  )}
                  {isSnake && (
                    <div className="w-full h-full bg-blue-400 rounded-[2px]" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Overlays */}
          {(status === "idle" || status === "gameover" || status === "paused") && (
            <div className="absolute inset-0 backdrop-blur-[2px] bg-white/80 flex flex-col items-center justify-center z-10 p-4">
              {status === "idle" && (
                <div className="text-center">
                  <div className="w-10 h-10 bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <FaPlay size={14} className="text-slate-700 ml-0.5" />
                  </div>
                  <p className="text-slate-500 text-xs mb-4">Use arrow keys or swipe to steer</p>
                  <button
                    onClick={startNewGame}
                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-xs tracking-wide hover:bg-blue-700 transition-colors"
                  >
                    Start Game
                  </button>
                </div>
              )}
              {status === "paused" && (
                <div className="text-center">
                  <p className="text-slate-900 font-bold tracking-[0.2em] text-sm uppercase mb-3">
                    Paused
                  </p>
                  <button
                    onClick={() => setStatus("playing")}
                    className="px-5 py-2 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-blue-700 transition-colors"
                  >
                    Resume
                  </button>
                </div>
              )}
              {status === "gameover" && (
                <div className="text-center w-full max-w-[180px]">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">
                    Game Over
                  </p>
                  <p className="text-3xl font-black text-slate-900 leading-none mb-1">
                    {score}
                  </p>
                  <p className="text-[9px] text-slate-400 mb-4">points scored</p>
                  <button
                    onClick={startNewGame}
                    className="w-full px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-xs tracking-wide hover:bg-blue-700 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;
