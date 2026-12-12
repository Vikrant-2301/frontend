"use client";

import * as React from "react";
import Link from "next/link";
import { RotateCcw, Trophy, Layers } from "lucide-react";
import { SnowLogo } from "@/components/ui/snow-logo";

const LOGO = "/assets/ui/logo%20light.png";
const SCENE = "https://cdn.21st.dev/assets/mirror/da/daaf1487edb2c385da5d15488af8ff1d124cffc435750754dd41164505a49d25.webp";
const SCENE_RATIO = 3072 / 1786;
const SCENE_FOCUS = 0.7;
const SNOW_LINE = 0.776;
const HAT_REACH = 1.45;

const LIGHTS = [
  [6.4, 7.6, 2.6, 0, 3.4, 0],
  [10.1, 17.9, 2.2, 0, 4.2, 1.1],
  [8.5, 25.8, 2.8, 0, 3.8, 0.4],
  [3.9, 29.3, 2, 1, 4.6, 2.2],
  [10.1, 35.5, 2.4, 0, 3.6, 0.8],
  [12.1, 41.7, 2.2, 0, 4.4, 1.7],
  [3.7, 48.7, 2.4, 0, 4, 0.2],
  [15.6, 50.5, 2, 0, 3.2, 2.6],
  [17.6, 2.2, 2.2, 0, 3.9, 1.4],
  [51, 1.1, 2.2, 0, 4.3, 0.6],
];

const WINTER_STYLE = `
.shd-demo{color:oklch(0.97 0.014 80)}
.shd-stage{position:relative;isolation:isolate;width:100%;height:min(100svh,1200px);min-height:560px;overflow:clip;background-color:oklch(0.17 0.03 50)}
.shd-bg{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% 70%;user-select:none;pointer-events:none}
.shd-veil{position:absolute;inset:0;pointer-events:none;background:radial-gradient(64% 50% at 50% 58%,rgb(14 7 3 / 0),rgb(14 7 3 / .42) 100%),linear-gradient(180deg,rgb(14 7 3 / .68),rgb(14 7 3 / 0) 34%)}
.shd-logo{position:absolute;inset:0}
@keyframes shd-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes shd-twinkle{0%,100%{opacity:.16}50%{opacity:.9}}
.shd-copy>*{animation:shd-rise 1.1s cubic-bezier(.16,1,.3,1) both}
.shd-copy>*:nth-child(2){animation-delay:.12s}
.shd-copy>*:nth-child(3){animation-delay:.26s}
.shd-lights{position:absolute;pointer-events:none}
.shd-lights i{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s) * -.5);border-radius:50%;background:radial-gradient(closest-side,var(--c),transparent);animation:shd-twinkle var(--t) ease-in-out var(--d) infinite;mix-blend-mode:screen}
.shd-copy{position:absolute;left:0;right:0;top:clamp(72px,11%,104px);display:flex;flex-direction:column;align-items:center;gap:.55em;padding:0 20px;text-align:center;pointer-events:none}
.shd-eyebrow{font-size:clamp(10px,.84vw,12.5px);letter-spacing:.32em;text-transform:uppercase;font-weight:600;color:oklch(0.86 0.1 84)}
.shd-title{margin:0;font-family:"Playfair Display",Georgia,"Times New Roman",serif;font-style:italic;font-weight:500;font-size:clamp(34px,min(6.2vw,9.2vh),80px);line-height:1.02;letter-spacing:-.012em;text-shadow:0 2px 26px rgb(14 6 2 / .7)}
.shd-text{margin:.2em 0 0;max-width:34em;font-size:clamp(12.5px,1.06vw,15.5px);line-height:1.5;color:oklch(0.94 0.02 80 / .84);text-shadow:0 1px 12px rgb(14 6 2 / .7)}
.shd-foot{position:absolute;left:0;right:0;bottom:clamp(16px,4.5%,42px);display:flex;flex-wrap:wrap;justify-content:center;gap:10px;padding:0 16px;pointer-events:none}
.shd-button{pointer-events:auto;display:inline-flex;align-items:center;gap:.55em;height:2.75em;padding:0 1.35em;border:1px solid rgb(255 255 255 / .2);border-radius:999px;font:inherit;font-size:clamp(12px,1vw,14px);font-weight:600;letter-spacing:.01em;color:oklch(0.98 0.01 80);background:rgb(26 13 7 / .64);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 10px 30px rgb(14 6 2 / .45);cursor:pointer;text-decoration:none;transition:transform .5s cubic-bezier(.2,.8,.2,1),background-color .3s ease}
.shd-button-primary{background:rgba(29,78,216,.82);border-color:rgba(147,197,253,.42)}
.shd-button:hover{background:rgb(44 22 11 / .78);transform:translateY(-1px)}
.shd-button-primary:hover{background:rgba(37,99,235,.94);transform:translateY(-1px)}
.shd-button:active{transform:translateY(0) scale(.98)}
.shd-button:focus-visible{outline:2px solid rgb(255 255 255 / .9);outline-offset:3px}
.shd-button svg{width:1.05em;height:1.05em}
@media (max-height:600px){.shd-text{display:none}}
@media (prefers-reduced-motion:reduce){.shd-button{transition:none}.shd-copy>*,.shd-lights i{animation:none}}
`;

export function WinterBanner({ autoplay = true }) {
  const stageRef = React.useRef(null);
  const api = React.useRef(null);
  const timers = React.useRef([]);
  const auto = React.useRef(autoplay);
  const [box, setBox] = React.useState({ base: 0.78, size: 0.34, left: 0, top: 0, width: 0, height: 0 });
  const [round, setRound] = React.useState(0);

  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const w = stage.clientWidth;
      const h = Math.max(1, stage.clientHeight);
      const imageH = Math.max(h, w / SCENE_RATIO);
      const imageW = imageH * SCENE_RATIO;
      const top = (h - imageH) * SCENE_FOCUS;
      const line = (top + imageH * SNOW_LINE) / h;
      const base = Math.min(0.86, Math.max(0.7, line));
      setBox({
        base,
        size: Math.min(0.36, (base - 0.275) / HAT_REACH),
        left: (w - imageW) / 2,
        top,
        width: imageW,
        height: imageH,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const clear = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  React.useEffect(() => clear, []);

  const stop = () => {
    auto.current = false;
    clear();
  };

  const schedule = () => {
    clear();
    if (!auto.current) return;
    timers.current = [
      window.setTimeout(() => api.current?.tip(), 2300),
      window.setTimeout(() => api.current?.toss(), 4100),
      window.setTimeout(() => api.current?.replay(), 7600),
    ];
  };

  return (
    <section aria-label="DiscoverArch Winter Hero" className="shd-demo w-full">
      <style dangerouslySetInnerHTML={{ __html: WINTER_STYLE }} />
      <div ref={stageRef} className="shd-stage" onPointerDown={stop} onKeyDown={stop}>
        <img className="shd-bg" src={SCENE} alt="" draggable={false} fetchPriority="high" decoding="async" />
        <div className="shd-veil" aria-hidden="true" />
        <div
          className="shd-lights"
          aria-hidden="true"
          style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
        >
          {LIGHTS.map((light, index) => (
            <i
              key={index}
              style={{
                left: `${light[0]}%`,
                top: `${light[1]}%`,
                "--s": `clamp(14px,${light[2]}vw,${(light[2] ?? 2) * 16}px)`,
                "--c": light[3] ? "rgb(255 96 72 / .5)" : "rgb(255 206 128 / .5)",
                "--t": `${light[4]}s`,
                "--d": `${light[5]}s`,
              }}
            />
          ))}
        </div>

        <SnowLogo
          className="shd-logo"
          src={LOGO}
          alt="DiscoverArch logo covered in winter snow"
          logoSize={box.size}
          logoBase={box.base}
          apiRef={api}
          onLand={schedule}
        />

        <div className="shd-copy" key={round}>
          <div className="shd-eyebrow">Winter Edition</div>
          <h1 className="shd-title">Season of Design</h1>
          <p className="shd-text">
            Empowering India&apos;s next generation of architects and students to design, showcase, and connect globally.
          </p>
        </div>

        <div className="shd-foot">
          <Link href="/competitions" className="shd-button shd-button-primary">
            <Trophy aria-hidden="true" />
            Explore Competitions
          </Link>
          <Link href="/auth/signup" className="shd-button">
            <Layers aria-hidden="true" />
            Build Portfolio
          </Link>
          <button
            type="button"
            className="shd-button"
            onClick={() => {
              setRound((n) => n + 1);
              api.current?.replay();
            }}
          >
            <RotateCcw aria-hidden="true" />
            Replay
          </button>
        </div>
      </div>
    </section>
  );
}

export default WinterBanner;
