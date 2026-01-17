"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { FaRedo } from "react-icons/fa";

const TowerGame = () => {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [status, setStatus] = useState("idle");
  const [stack, setStack] = useState([]);
  const [activeBlock, setActiveBlock] = useState(null);

  const INITIAL_WIDTH = 50;
  const INITIAL_SPEED = 1.5;
  const frameId = useRef(null);

  useEffect(() => {
    const saved =
      typeof window !== "undefined"
        ? localStorage.getItem("pro_tower_highscore")
        : 0;
    if (saved) setHighScore(parseInt(saved));
  }, []);

  const updateHighScore = (newScore) => {
    if (newScore > highScore) {
      setHighScore(newScore);
      localStorage.setItem("pro_tower_highscore", newScore);
    }
  };

  const initGame = () => {
    setStack([{ width: INITIAL_WIDTH, x: 50 - INITIAL_WIDTH / 2, hue: 0 }]);
    setActiveBlock({
      width: INITIAL_WIDTH,
      x: 0,
      direction: 1,
      speed: INITIAL_SPEED,
      hue: 20,
    });
    setScore(0);
    setStatus("playing");
  };

  const tick = useCallback(() => {
    if (status !== "playing" || !activeBlock) return;
    setActiveBlock((prev) => {
      let newX = prev.x + prev.speed * prev.direction;
      if (newX <= 0) {
        newX = 0;
        return { ...prev, x: newX, direction: 1 };
      } else if (newX + prev.width >= 100) {
        newX = 100 - prev.width;
        return { ...prev, x: newX, direction: -1 };
      }
      return { ...prev, x: newX };
    });
    frameId.current = requestAnimationFrame(tick);
  }, [status, activeBlock]);

  useEffect(() => {
    if (status === "playing") frameId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId.current);
  }, [status, tick]);

  const placeBlock = () => {
    if (status !== "playing") return;
    const topStack = stack[stack.length - 1];
    const current = activeBlock;
    const stackLeft = topStack.x;
    const stackRight = topStack.x + topStack.width;
    const activeLeft = current.x;
    const activeRight = current.x + current.width;
    const overlapLeft = Math.max(stackLeft, activeLeft);
    const overlapRight = Math.min(stackRight, activeRight);
    const overlapWidth = overlapRight - overlapLeft;

    if (overlapWidth <= 0) {
      setStatus("gameover");
      updateHighScore(score);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      const newStackBlock = {
        width: overlapWidth,
        x: overlapLeft,
        hue: (topStack.hue + 20) % 360,
      };
      setStack((prev) => [...prev, newStackBlock]);
      const newSpeed = current.speed + (newScore % 5 === 0 ? 0.2 : 0);
      setActiveBlock({
        width: overlapWidth,
        x: current.direction === 1 ? 0 : 100 - overlapWidth,
        direction: current.direction,
        speed: newSpeed,
        hue: (current.hue + 20) % 360,
      });
    }
  };

  const handleInput = (e) => {
    // Prevent default scrolling or zooming
    if (
      e.type === "mousedown" ||
      e.type === "touchstart" ||
      e.type === "keydown"
    ) {
      // Allow F5/Reload but block spacebar scrolling
      if (e.type === "keydown" && e.key !== " ") return;
      if (e.type !== "keydown") e.preventDefault();
    }

    if (status === "idle" || status === "gameover") initGame();
    else if (status === "playing") placeBlock();
  };

  useEffect(() => {
    window.addEventListener("keydown", handleInput);
    return () => window.removeEventListener("keydown", handleInput);
  }, [status, activeBlock, stack]);

  return (
    <div className="w-full h-full flex flex-col select-none touch-none">
      {/* HUD */}
      <div className="w-full flex justify-between items-center mb-2 shrink-0 h-10">
        <div className="flex gap-4">
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold uppercase text-slate-500 leading-none mb-1">
              Height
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
        <div>
          <button
            onClick={initGame}
            className="p-2 rounded bg-slate-800 text-slate-300"
          >
            <FaRedo size={10} />
          </button>
        </div>
      </div>

      {/* Game Board Container */}
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <div
          className="relative bg-[#0f1117] rounded-lg border border-slate-800 shadow-inner overflow-hidden cursor-pointer touch-none"
          style={{
            aspectRatio: "4/5",
            height: "100%",
            maxHeight: "100%",
            maxWidth: "100%",
          }}
          onMouseDown={handleInput}
          onTouchStart={handleInput}
        >
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
              backgroundSize: `40px 40px`,
            }}
          />

          <div
            className="absolute bottom-0 w-full transition-all duration-500 ease-out"
            style={{
              height: "100%",
              transform: `translateY(${Math.max(0, stack.length * 30 - 250)}px)`,
            }}
          >
            {stack.map((block, i) => (
              <div
                key={i}
                className="absolute bottom-0 h-[30px] rounded-sm transition-all duration-300"
                style={{
                  width: `${block.width}%`,
                  left: `${block.x}%`,
                  bottom: `${i * 30}px`,
                  backgroundColor: `hsl(${220}, 70%, ${Math.min(80, 40 + (i % 20) * 2)}%)`,
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3)",
                }}
              />
            ))}
            {status === "playing" && activeBlock && (
              <div
                className="absolute h-[30px] rounded-sm bg-indigo-500 shadow-lg shadow-indigo-500/30"
                style={{
                  width: `${activeBlock.width}%`,
                  left: `${activeBlock.x}%`,
                  bottom: `${stack.length * 30}px`,
                }}
              />
            )}
          </div>

          {(status === "idle" || status === "gameover") && (
            <div className="absolute inset-0 bg-[#0f1117]/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 pointer-events-none p-4">
              {status === "idle" && (
                <div className="text-center w-full">
                  <button
                    className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg text-sm w-full pointer-events-auto"
                    onClick={initGame}
                  >
                    TAP TO START
                  </button>
                </div>
              )}
              {status === "gameover" && (
                <div className="text-center w-full animate-in zoom-in duration-300">
                  <p className="text-4xl font-bold text-white mb-1">{score}</p>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                    Blocks Stacked
                  </p>
                  <button
                    className="px-6 py-3 bg-white text-slate-900 font-bold rounded-lg text-sm w-full pointer-events-auto"
                    onClick={initGame}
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

export default TowerGame;
