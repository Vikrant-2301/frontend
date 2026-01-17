"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { FaPlay, FaPause, FaRedo, FaTrophy } from "react-icons/fa";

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
  const boardRef = useRef(null); // Ref for the game board div

  // Load Highscore
  useEffect(() => {
    const saved =
      typeof window !== "undefined"
        ? localStorage.getItem("pro_snake_highscore")
        : 0;
    if (saved) setHighScore(parseInt(saved));
  }, []);

  // Update Highscore
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("pro_snake_highscore", score);
    }
  }, [score, highScore]);

  const spawnFood = useCallback((currentSnake) => {
    let newFood,
      valid = false;
    while (!valid) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line
      valid = !currentSnake.some(
        (seg) => seg.x === newFood.x && seg.y === newFood.y,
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

  // Keyboard Controls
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
        case "ArrowUp":
          if (y === 0) setNextDirection({ x: 0, y: -1 });
          break;
        case "ArrowDown":
          if (y === 0) setNextDirection({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
          if (x === 0) setNextDirection({ x: -1, y: 0 });
          break;
        case "ArrowRight":
          if (x === 0) setNextDirection({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [status, direction]);

  // Touch Controls
  const handleTouchStart = (e) => {
    // Prevent default browser scrolling
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e) => {
    // Critical: Prevents scrolling while swiping on the game board
    e.preventDefault();
  };

  const handleTouchEnd = (e) => {
    if (!touchStart.current || status !== "playing") return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;

    // Minimum swipe distance to trigger
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;

    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0 && direction.x === 0) setNextDirection({ x: 1, y: 0 });
      else if (dx < 0 && direction.x === 0) setNextDirection({ x: -1, y: 0 });
    } else {
      if (dy > 0 && direction.y === 0) setNextDirection({ x: 0, y: 1 });
      else if (dy < 0 && direction.y === 0) setNextDirection({ x: 0, y: -1 });
    }
  };

  // Add passive: false listener to prevent scrolling on iOS
  useEffect(() => {
    const node = boardRef.current;
    if (node) {
      node.addEventListener("touchmove", handleTouchMove, { passive: false });
      return () => node.removeEventListener("touchmove", handleTouchMove);
    }
  }, []);

  const startNewGame = () => {
    setSnake([
      { x: 10, y: 10 },
      { x: 10, y: 11 },
    ]);
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setScore(0);
    setStatus("playing");
    setFood(spawnFood([]));
  };

  return (
    <div className="w-full h-full flex flex-col select-none touch-none">
      {/* HUD */}
      <div className="w-full flex justify-between items-center mb-2 shrink-0 h-10">
        <div className="flex gap-4">
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold uppercase text-slate-500 leading-none mb-1">
              Score
            </span>
            <span className="text-sm font-bold text-white leading-none">
              {score}
            </span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold uppercase text-slate-500 leading-none mb-1">
              Best
            </span>
            <span className="text-sm font-bold text-slate-400 leading-none">
              {highScore}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() =>
              status === "playing" ? setStatus("paused") : setStatus("playing")
            }
            className="p-2 rounded bg-slate-800 text-slate-300"
            disabled={status === "gameover" || status === "idle"}
          >
            {status === "paused" ? <FaPlay size={10} /> : <FaPause size={10} />}
          </button>
          <button
            onClick={startNewGame}
            className="p-2 rounded bg-slate-800 text-slate-300"
          >
            <FaRedo size={10} />
          </button>
        </div>
      </div>

      {/* Board Container - Centered and Aspect Ratio Preserved */}
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <div
          ref={boardRef}
          className="relative bg-[#0f1117] rounded-lg border border-slate-800 shadow-inner overflow-hidden touch-none"
          style={{
            aspectRatio: "1/1",
            height: "100%",
            maxHeight: "100%",
            maxWidth: "100%",
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="relative w-full h-full grid"
            style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
          >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
              const x = i % GRID_SIZE;
              const y = Math.floor(i / GRID_SIZE);
              const isFood = food.x === x && food.y === y;
              const isSnake = snake.some((s) => s.x === x && s.y === y);

              if (!isFood && !isSnake) return <div key={i} />;

              return (
                <div key={i} className="relative w-full h-full p-[1px]">
                  {isFood && (
                    <div className="w-full h-full bg-emerald-500 rounded-full shadow-sm animate-pulse" />
                  )}
                  {isSnake && (
                    <div className="w-full h-full bg-indigo-500 rounded-[2px]" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Overlays */}
          {(status === "idle" ||
            status === "gameover" ||
            status === "paused") && (
            <div className="absolute inset-0 bg-[#0f1117]/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 p-4">
              {status === "idle" && (
                <button
                  onClick={startNewGame}
                  className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg text-sm w-full"
                >
                  START GAME
                </button>
              )}
              {status === "paused" && (
                <span className="text-white font-bold tracking-widest">
                  PAUSED
                </span>
              )}
              {status === "gameover" && (
                <div className="text-center w-full">
                  <p className="text-slate-400 font-bold mb-4">GAME OVER</p>
                  <button
                    onClick={startNewGame}
                    className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg text-sm w-full"
                  >
                    TRY AGAIN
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
