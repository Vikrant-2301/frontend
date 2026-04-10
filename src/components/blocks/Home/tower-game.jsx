"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { FaRedo } from "react-icons/fa";
import { Trophy } from "lucide-react";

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
    setStack([{ width: INITIAL_WIDTH, x: 50 - INITIAL_WIDTH / 2, hue: 220 }]);
    setActiveBlock({
      width: INITIAL_WIDTH,
      x: 0,
      direction: 1,
      speed: INITIAL_SPEED,
      hue: 220,
    });
    setScore(0);
    setStatus("playing");
  };

  const tick = useCallback(() => {
    setActiveBlock((prev) => {
      if (!prev) return prev;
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
  }, []);

  useEffect(() => {
    let id;
    const loop = () => {
      tick();
      id = requestAnimationFrame(loop);
    };
    if (status === "playing") {
      id = requestAnimationFrame(loop);
    }
    return () => cancelAnimationFrame(id);
  }, [status, tick]);

  const placeBlock = () => {
    if (status !== "playing") return;
    const topStack = stack[stack.length - 1];
    const current = activeBlock;
    const overlapLeft = Math.max(topStack.x, current.x);
    const overlapRight = Math.min(topStack.x + topStack.width, current.x + current.width);
    const overlapWidth = overlapRight - overlapLeft;

    if (overlapWidth <= 0) {
      setStatus("gameover");
      updateHighScore(score);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      const lightness = Math.min(65, 35 + (stack.length % 15) * 2);
      const newStackBlock = {
        width: overlapWidth,
        x: overlapLeft,
        lightness,
      };
      setStack((prev) => [...prev, newStackBlock]);
      const newSpeed = current.speed + (newScore % 5 === 0 ? 0.2 : 0);
      setActiveBlock({
        width: overlapWidth,
        x: current.direction === 1 ? 0 : 100 - overlapWidth,
        direction: current.direction,
        speed: newSpeed,
        lightness: lightness + 5,
      });
    }
  };

  const handleInput = (e) => {
    if (e.target.closest && e.target.closest('button')) return;
    if (e.type === "keydown" && e.key !== " ") return;
    if (e.type !== "keydown" && e.cancelable) e.preventDefault();
    if (status === "idle" || status === "gameover") initGame();
    else if (status === "playing") placeBlock();
  };

  useEffect(() => {
    window.addEventListener("keydown", handleInput);
    return () => window.removeEventListener("keydown", handleInput);
  }, [status, activeBlock, stack]);

  const boardRef = useRef(null);
  useEffect(() => {
    const node = boardRef.current;
    const preventScroll = (e) => {
      if (e.cancelable) e.preventDefault();
    };
    if (node) {
      node.addEventListener("touchmove", preventScroll, { passive: false });
      return () => node.removeEventListener("touchmove", preventScroll);
    }
  }, []);

  return (
    <div className="w-full h-full flex flex-col select-none touch-none gap-2.5">
      {/* HUD */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl shrink-0">
        <div className="flex gap-4">
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase text-slate-400 tracking-widest mb-0.5">
              Height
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
        <button
          onClick={initGame}
          className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 transition-colors"
          aria-label="Restart"
        >
          <FaRedo size={9} />
        </button>
      </div>

      {/* Board */}
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <div
          ref={boardRef}
          className="relative rounded-xl border border-slate-200 overflow-hidden cursor-pointer touch-none bg-white shadow-inner"
          style={{
            aspectRatio: "3/4",
            height: "100%",
            maxHeight: "100%",
            maxWidth: "100%",
          }}
          onMouseDown={handleInput}
          onTouchStart={handleInput}
        >
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(30,41,59,1) 1px, transparent 1px), linear-gradient(90deg, rgba(30,41,59,1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Stack */}
          <div
            className="absolute bottom-0 w-full"
            style={{
              height: "100%",
              transform: `translateY(${Math.max(0, stack.length * 28 - 220)}px)`,
              transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            {stack.map((block, i) => (
              <div
                key={i}
                className="absolute h-[28px] rounded-md"
                style={{
                  width: `${block.width}%`,
                  left: `${block.x}%`,
                  bottom: `${i * 28}px`,
                  background: `hsl(220, 70%, ${block.lightness ?? Math.min(65, 35 + (i % 15) * 2)}%)`,
                  boxShadow: "0 -2px 4px rgba(0,0,0,0.08)",
                }}
              />
            ))}

            {/* Moving block */}
            {status === "playing" && activeBlock && (
              <div
                className="absolute h-[28px] rounded-md"
                style={{
                  width: `${activeBlock.width}%`,
                  left: `${activeBlock.x}%`,
                  bottom: `${stack.length * 28}px`,
                  background: "hsl(220, 80%, 65%)",
                  boxShadow: "0 0 12px rgba(59,130,246,0.4)",
                }}
              />
            )}
          </div>

          {/* Overlays */}
          {(status === "idle" || status === "gameover") && (
            <div className="absolute inset-0 backdrop-blur-[2px] bg-white/85 flex flex-col items-center justify-center z-10 p-4">
              {status === "idle" && (
                <div className="text-center">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-4 border border-slate-200"
                    style={{ background: "hsl(220, 70%, 55%)" }}
                  >
                    <div className="w-4 h-[3px] bg-white rounded" />
                  </div>
                  <p className="text-slate-500 text-xs mb-4 max-w-[140px] leading-relaxed">
                    Tap or press Space to drop a block
                  </p>
                  <button
                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-xs tracking-wide hover:bg-blue-700 transition-colors pointer-events-auto"
                    onClick={initGame}
                  >
                    Start Stacking
                  </button>
                </div>
              )}
              {status === "gameover" && (
                <div className="text-center w-full max-w-[180px]">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">
                    Collapsed!
                  </p>
                  <p className="text-3xl font-black text-slate-900 leading-none mb-1">
                    {score}
                  </p>
                  <p className="text-[9px] text-slate-400 mb-4">blocks stacked</p>
                  <button
                    className="w-full px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-xs tracking-wide hover:bg-blue-700 transition-colors pointer-events-auto"
                    onClick={initGame}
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

export default TowerGame;
