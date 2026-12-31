"use client";

import * as React from "react";

const TAU = Math.PI * 2;

function clamp(value, low, high) {
  return value < low ? low : value > high ? high : value;
}

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function softDot(size, core) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d");
  if (g) {
    const half = size / 2;
    const fill = g.createRadialGradient(half, half, 0, half, half, half);
    fill.addColorStop(0, "rgb(255 255 255 / 1)");
    fill.addColorStop(core, "rgb(255 255 255 / .9)");
    fill.addColorStop(1, "rgb(255 255 255 / 0)");
    g.fillStyle = fill;
    g.fillRect(0, 0, size, size);
  }
  return canvas;
}

/**
 * Scan the top pixel edge of rendered text (e.g. "discoverarch" in Raisah)
 * at 1:1 SVG dimensions so snow settles directly along each letter's top curves.
 */
function scanTextTopEdges(text, fontStr, letterSpacing, width, height) {
  const w = Math.max(8, Math.round(width));
  const h = Math.max(8, Math.round(height));
  const top = new Float32Array(w).fill(-1);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d", { willReadFrequently: true });
  if (!g) return top;

  g.clearRect(0, 0, w, h);
  g.fillStyle = "#ffffff";
  if ("letterSpacing" in g) g.letterSpacing = letterSpacing || "0px";
  g.font = fontStr;
  g.textBaseline = "alphabetic";

  const m1 = g.measureText(text);
  const rawW = (m1.actualBoundingBoxLeft || 0) + (m1.actualBoundingBoxRight || m1.width);
  const baseFontSize = parseFloat(fontStr) || 100;
  const scale = rawW > 0 ? w / rawW : 1;
  const fittedSize = Math.max(12, baseFontSize * scale);
  g.font = fontStr.replace(/\d+(\.\d+)?px/, `${fittedSize}px`);

  const m2 = g.measureText(text);
  const drawX = m2.actualBoundingBoxLeft || 0;
  const drawY = (m2.actualBoundingBoxAscent || fittedSize * 0.72) + 2;
  g.fillText(text, drawX, drawY);

  let data;
  try {
    data = g.getImageData(0, 0, w, h).data;
  } catch {
    return top;
  }

  for (let x = 0; x < w; x += 1) {
    for (let y = 0; y < h; y += 1) {
      if ((data[(y * w + x) * 4 + 3] ?? 0) > 90) {
        top[x] = y;
        break;
      }
    }
  }
  return top;
}

/**
 * Interactive snowfall + cursor wake + snow collection on the bottom edge AND
 * on tagged `[data-snow-surface]` elements (wordmark text, pills, buttons, cards).
 */
export function BannerSnow({
  intensity = 0.95,
  wind = 10,
  speed = 1,
  initialSnow = 0.38,
  maxSnowHeight = 26,
  snowLight = "rgb(241 246 255)",
  snowShade = "rgb(142 174 235)",
  className = "",
}) {
  const canvasRef = React.useRef(null);
  const live = React.useRef({
    intensity,
    wind,
    speed,
    initialSnow,
    maxSnowHeight,
    snowLight,
    snowShade,
  });
  live.current = {
    intensity,
    wind,
    speed,
    initialSnow,
    maxSnowHeight,
    snowLight,
    snowShade,
  };

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = softDot(48, 0.3);
    const haze = softDot(64, 0.04);

    let W = 1;
    let H = 1;
    let dpr = 1;
    let cols = 0;
    let h = new Float32Array(0);
    let hs = new Float32Array(0);
    let grain = new Float32Array(0);
    let surfaces = [];
    let surfacesReadyAt = performance.now() + 1850;
    let flakes = [];
    let dust = [];
    let time = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let disposed = false;

    let pointerX = -9999;
    let pointerY = -9999;
    let pointerVx = 0;
    let pointerVy = 0;
    let pointerT = 0;
    let pointerActive = false;

    const maxAt = (i) => {
      const t = i / Math.max(1, cols - 1);
      const contour =
        0.58 +
        0.22 * Math.cos(t * Math.PI * 2) +
        0.12 * Math.sin(t * 7.3 + 0.8) +
        0.08 * Math.sin(t * 15.1 + 2.1);
      return live.current.maxSnowHeight * clamp(contour, 0.35, 1.15);
    };

    const seedFlakes = () => {
      const scale = clamp(H / 900, 0.65, 1.25);
      const count = Math.round(clamp((W * H) / 6800, 45, 240) * live.current.intensity);
      flakes = [];
      for (let i = 0; i < count; i += 1) {
        const pick = hash(i * 3.17 + 1);
        const z = pick < 0.42 ? 0 : pick < 0.84 ? 1 : 2;
        const a = hash(i * 5.3 + 2);
        const b = hash(i * 7.9 + 3);
        flakes.push({
          x: hash(i * 11.1 + 4) * W,
          y: hash(i * 13.7 + 5) * H,
          vx: 0,
          vyBoost: 0,
          z,
          r: (z === 0 ? 0.85 + a * 0.85 : z === 1 ? 1.5 + a * 1.35 : 3.8 + a * 4.2) * scale,
          vy: (z === 0 ? 16 + b * 12 : z === 1 ? 38 + b * 26 : 86 + b * 48) * scale,
          sway: (z === 2 ? 14 : 8) + a * 11,
          phase: b * TAU,
          rate: 0.45 + a * 0.75,
          alpha: z === 0 ? 0.24 + b * 0.26 : z === 1 ? 0.58 + b * 0.32 : 0.08 + b * 0.14,
        });
      }
    };

    const measureSurfaces = () => {
      const parentRect = parent.getBoundingClientRect();
      // Only settle snow on explicitly tagged buttons and cards (never wordmarks/text)
      const els = parent.querySelectorAll(
        '[data-snow-surface="pill"], [data-snow-surface="card"]'
      );
      const prevMap = new Map(surfaces.map((s) => [s.el, s]));
      const next = [];

      els.forEach((el) => {
        const kind = el.getAttribute("data-snow-surface") || "card";
        if (kind !== "pill" && kind !== "card") return;
        const rect = el.getBoundingClientRect();
        if (rect.width < 12 || rect.height < 8) return;

        const x = rect.left - parentRect.left;
        const y = rect.top - parentRect.top;
        const w = rect.width;
        const height = rect.height;
        const sCols = Math.max(16, Math.round(w / 2));
        const maxCap = kind === "pill" ? 10.5 : 14;

        const top = new Float32Array(sCols).fill(-1);
        const cap = new Float32Array(sCols).fill(0);
        const link = new Uint8Array(sCols).fill(0);

        // Exact rounded-corner geometry from computed border-radius
        const computed = getComputedStyle(el);
        const maxR = Math.min(height / 2, w / 2);
        const rawTL = parseFloat(computed.borderTopLeftRadius) || (kind === "pill" ? height / 2 : 16);
        const rawTR = parseFloat(computed.borderTopRightRadius) || (kind === "pill" ? height / 2 : 16);
        const rLeft = clamp(rawTL, 0, maxR);
        const rRight = clamp(rawTR, 0, maxR);

        // Start/end well inside the shoulder where the curve is gentle so snow never wings out
        const stepX = w / Math.max(1, sCols - 1);
        const leftStart = kind === "pill" ? rLeft * 0.62 : rLeft * 0.38;
        const rightEnd = kind === "pill" ? w - rRight * 0.62 : w - rRight * 0.38;

        for (let i = 0; i < sCols; i += 1) {
          const px = i * stepX;
          let curveY = 0;
          let slopeFactor = 1;

          if (rLeft > 0 && px < rLeft) {
            const dx = rLeft - px;
            const inner = Math.max(0, rLeft * rLeft - dx * dx);
            curveY = rLeft - Math.sqrt(inner);
            const edgeT = clamp((px - leftStart) / Math.max(1, rLeft - leftStart), 0, 1);
            slopeFactor = Math.sin(edgeT * (Math.PI / 2)) ** 1.15;
          } else if (rRight > 0 && px > w - rRight) {
            const dx = px - (w - rRight);
            const inner = Math.max(0, rRight * rRight - dx * dx);
            curveY = rRight - Math.sqrt(inner);
            const edgeT = clamp((rightEnd - px) / Math.max(1, rightEnd - (w - rRight)), 0, 1);
            slopeFactor = Math.sin(edgeT * (Math.PI / 2)) ** 1.15;
          }

          if (px <= leftStart || px >= rightEnd || slopeFactor <= 0.04) {
            top[i] = -1;
            cap[i] = 0;
            link[i] = 0;
          } else {
            // Sit flush right on the curved top border with zero air gap
            top[i] = curveY + 0.25;
            cap[i] = clamp(slopeFactor * (0.88 + 0.12 * Math.sin(i * 0.18 + 0.7)), 0, 1);
            link[i] = 1;
          }
        }

        const old = prevMap.get(el);
        const sH = new Float32Array(sCols);
        const sHs = new Float32Array(sCols);
        if (old && old.h.length) {
          for (let i = 0; i < sCols; i += 1) {
            const srcIdx = Math.min(old.h.length - 1, Math.round((i / sCols) * old.h.length));
            sH[i] = Math.min(maxCap * cap[i], old.h[srcIdx] ?? 0);
          }
        }

        next.push({
          el,
          kind,
          x,
          y,
          w,
          height,
          cols: sCols,
          maxCap,
          top,
          cap,
          link,
          h: sH,
          hs: sHs,
        });
      });

      surfaces = next;
    };

    const layout = () => {
      const rect = parent.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      const prevCols = cols;
      const prevH = h;
      cols = Math.max(16, Math.round(W / 2));
      h = new Float32Array(cols);
      hs = new Float32Array(cols);
      grain = new Float32Array(cols);

      for (let i = 0; i < cols; i += 1) {
        grain[i] =
          Math.sin(i * 0.08 + 1.2) * 0.55 +
          Math.sin(i * 0.21 + 3.9) * 0.3 +
          Math.sin(i * 0.44 + 0.5) * 0.15;
        if (prevCols > 0) {
          const srcIdx = Math.min(prevCols - 1, Math.round((i / cols) * prevCols));
          h[i] = prevH[srcIdx] ?? maxAt(i) * live.current.initialSnow;
        } else {
          h[i] = maxAt(i) * live.current.initialSnow;
        }
      }

      seedFlakes();
      measureSurfaces();
    };

    const puff = (x, y, vx, vy, r, life, kind) => {
      if (dust.length > 950) return;
      const alpha =
        kind === 2
          ? 0.06 + Math.random() * 0.08
          : kind === 1
          ? 0.48 + Math.random() * 0.28
          : 0.34 + Math.random() * 0.54;
      dust.push({
        x,
        y,
        vx,
        vy,
        r,
        life,
        age: 0,
        alpha,
        kind,
        weight: kind === 2 ? 0.18 : kind === 1 ? 0.95 : 0.32 + Math.random() * 0.55,
      });
    };

    const step = (dt) => {
      const options = live.current;
      const nowMs = performance.now();
      const surfacesActive = nowMs >= surfacesReadyAt;

      // Bottom drift accumulation (keeps building lush wind-sculpted drifts)
      const growth = 0.048 * dt;
      for (let i = 0; i < cols; i += 1) {
        const m = maxAt(i) * 1.45;
        const now = h[i] ?? 0;
        h[i] = now + growth * m * Math.max(0.18, Math.sqrt(clamp(1 - now / Math.max(0.01, m), 0, 1)));
      }

      for (let pass = 0; pass < 3; pass += 1) {
        for (let i = 0; i < cols - 1; i += 1) {
          const d = (h[i] ?? 0) - (h[i + 1] ?? 0);
          if (Math.abs(d) > 0.38) {
            const move = (d - Math.sign(d) * 0.38) * 0.25;
            h[i] -= move;
            h[i + 1] += move;
          }
        }
      }

      // Surface snow accumulation (buttons & cards) — continuously builds and naturally sheds puffs
      if (surfacesActive) {
        const sGrowth = 0.14 * dt;
        for (const s of surfaces) {
          let peak = 0;
          let peakIdx = -1;
          for (let i = 0; i < s.cols; i += 1) {
            const m = s.maxCap * (s.cap[i] ?? 0);
            if (m <= 0.05 || s.top[i] < 0) {
              s.h[i] = 0;
              continue;
            }
            const cur = s.h[i] ?? 0;
            const nextVal = Math.min(
              m * 1.08,
              cur + sGrowth * m * Math.max(0.16, Math.sqrt(clamp(1 - cur / m, 0, 1)))
            );
            s.h[i] = nextVal;
            if (nextVal > peak && nextVal >= m * 0.92) {
              peak = nextVal;
              peakIdx = i;
            }
          }

          // Natural mini snow-slide when heavy, shedding powder & rebuilding endlessly
          if (peakIdx >= 0 && Math.random() < dt * 0.65) {
            const stepX = s.w / Math.max(1, s.cols - 1);
            const px = s.x + peakIdx * stepX;
            const base = s.y + (s.top[peakIdx] ?? 0);
            const take = 1.4 + Math.random() * 1.6;
            for (let k = -4; k <= 4; k += 1) {
              const j = peakIdx + k;
              if (j < 0 || j >= s.cols || s.top[j] < 0) continue;
              const falloff = Math.exp(-(k * k) / 9);
              s.h[j] = Math.max(0.8, (s.h[j] ?? 0) - take * falloff);
            }
            for (let p = 0; p < 3; p += 1) {
              puff(
                px + (Math.random() - 0.5) * 8,
                base - peak * 0.5,
                (Math.random() - 0.5) * 32 + options.wind * 0.6,
                14 + Math.random() * 28,
                1.0 + Math.random() * 1.2,
                0.75 + Math.random() * 0.7,
                0
              );
            }
          }

          for (let pass = 0; pass < 3; pass += 1) {
            for (let i = 0; i < s.cols - 1; i += 1) {
              if (!s.link[i]) continue;
              const d = (s.h[i] ?? 0) - (s.h[i + 1] ?? 0);
              if (Math.abs(d) > 0.28) {
                const move = (d - Math.sign(d) * 0.28) * 0.24;
                s.h[i] -= move;
                s.h[i + 1] += move;
              }
            }
          }
        }
      }

      // Update falling snowflakes + cursor swirl + landing on surfaces & bottom
      for (const flake of flakes) {
        const before = flake.y;
        flake.phase += flake.rate * dt;

        if (pointerActive && flake.z !== 0) {
          const dx = flake.x - pointerX;
          const dy = flake.y - pointerY;
          const distSq = dx * dx + dy * dy;
          const wakeR = 115;
          if (distSq < wakeR * wakeR && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / wakeR) * (flake.z === 2 ? 1.35 : 1);
            flake.vx += ((dx / dist) * 140 + pointerVx * 0.16) * force * dt;
            flake.vyBoost += ((dy / dist) * 90 + pointerVy * 0.1) * force * dt;
          }
        }

        flake.vx *= Math.exp(-3.2 * dt);
        flake.vyBoost *= Math.exp(-3.5 * dt);

        flake.y += (flake.vy + flake.vyBoost) * dt;
        flake.x +=
          (options.wind * (0.5 + flake.z * 0.45) +
            Math.sin(flake.phase) * flake.sway * 0.55 +
            flake.vx) *
          dt;

        let landed = false;

        // Check mid-layer flake landing on tagged text/cards/buttons
        if (flake.z === 1 && surfacesActive) {
          for (const s of surfaces) {
            if (flake.x < s.x || flake.x > s.x + s.w) continue;
            const col = clamp(Math.round(((flake.x - s.x) / s.w) * (s.cols - 1)), 0, s.cols - 1);
            const tY = s.top[col] ?? -1;
            if (tY < 0 || (s.cap[col] ?? 0) <= 0.08) continue;
            const surfaceY = s.y + tY - (s.h[col] ?? 0);
            if (before < surfaceY && flake.y >= surfaceY) {
              const span = 4;
              for (let k = -span; k <= span; k += 1) {
                const j = col + k;
                if (j < 0 || j >= s.cols || s.top[j] < 0) continue;
                const m = s.maxCap * (s.cap[j] ?? 0);
                s.h[j] = Math.min(
                  m * 1.05,
                  (s.h[j] ?? 0) +
                    0.55 *
                      Math.exp(-(k * k) / (span * span * 0.45)) *
                      clamp(1.05 - (s.h[j] ?? 0) / Math.max(0.01, m), 0, 1)
                );
              }
              flake.y = -12 - Math.random() * 28;
              flake.x = Math.random() * W;
              flake.vx = 0;
              flake.vyBoost = 0;
              landed = true;
              break;
            }
          }
        }

        // Otherwise check bottom snowdrift
        if (!landed && flake.z === 1) {
          const col = clamp(Math.round(flake.x / 2), 0, cols - 1);
          const surface = H - (h[col] ?? 0);
          if (before < surface && flake.y >= surface) {
            const span = 5;
            for (let k = -span; k <= span; k += 1) {
              const j = col + k;
              if (j < 0 || j >= cols) continue;
              const m = maxAt(j);
              h[j] = Math.min(
                m * 1.05,
                (h[j] ?? 0) +
                  0.45 *
                    Math.exp(-(k * k) / (span * span * 0.45)) *
                    clamp(1.05 - (h[j] ?? 0) / Math.max(0.01, m), 0, 1)
              );
            }
            flake.y = -12 - Math.random() * 28;
            flake.x = Math.random() * W;
            flake.vx = 0;
            flake.vyBoost = 0;
          }
        }

        if (flake.y > H + 16) {
          flake.y = -12 - Math.random() * 24;
          flake.x = Math.random() * W;
          flake.vx = 0;
          flake.vyBoost = 0;
        }
        if (flake.x > W + 16) flake.x -= W + 32;
        if (flake.x < -16) flake.x += W + 32;
      }

      // Dust puffs
      const gravity = 520;
      const floor = H + 6;
      for (let i = dust.length - 1; i >= 0; i -= 1) {
        const p = dust[i];
        p.age += dt;
        p.vy += gravity * dt * p.weight;
        p.vx *= 1 - 1.5 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y > floor) p.life = Math.min(p.life, p.age + 0.08);
        if (p.age > p.life) dust.splice(i, 1);
      }

      if (pointerActive && nowMs - pointerT > 160) {
        pointerActive = false;
      }
    };

    const drawFlakes = (z) => {
      for (const flake of flakes) {
        if (flake.z !== z) continue;
        ctx.globalAlpha = flake.alpha;
        const size = flake.r * (z === 2 ? 1.65 : 1.3);
        ctx.drawImage(z === 2 ? haze : dot, flake.x - size, flake.y - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1;
    };

    const drawSurfaceSnow = (s, options) => {
      // Smooth snow heights
      const wide = 3;
      for (let i = 0; i < s.cols; i += 1) {
        let sum = 0;
        let weight = 0;
        for (let k = -wide; k <= wide; k += 1) {
          const j = i + k;
          if (j < 0 || j >= s.cols || s.top[j] < 0) continue;
          if (Math.abs(s.top[j] - s.top[i]) > 3) continue;
          const w = wide + 1 - Math.abs(k);
          sum += (s.h[j] ?? 0) * w;
          weight += w;
        }
        s.hs[i] = Math.max(0, weight ? sum / weight : 0);
      }

      // Group contiguous runs
      const runs = [];
      let start = -1;
      for (let i = 0; i < s.cols; i += 1) {
        const on = s.top[i] >= 0 && (s.hs[i] ?? 0) > 0.45;
        if (on && start < 0) start = i;
        const cut = !on || i === s.cols - 1 || !s.link[i] || (s.hs[i + 1] ?? 0) <= 0.45;
        if (start >= 0 && cut) {
          const end = on ? i : i - 1;
          if (end - start >= 2) runs.push([start, end]);
          start = -1;
        }
      }

      for (const [a, b] of runs) {
        let high = Infinity;
        let low = -Infinity;
        const stepX = s.w / Math.max(1, s.cols - 1);

        // Soft contact shadow directly beneath the snow mound for physical weight
        ctx.beginPath();
        for (let i = a; i <= b; i += 1) {
          const px = s.x + i * stepX;
          const base = s.y + s.top[i] + 2.4;
          if (i === a) ctx.moveTo(px, base);
          else ctx.lineTo(px, base);
        }
        ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.stroke();

        // Main pillowy snow body
        ctx.beginPath();
        for (let i = a; i <= b; i += 1) {
          const px = s.x + i * stepX;
          const base = s.y + s.top[i] + 1.5;
          const crest = base - (s.hs[i] ?? 0);
          high = Math.min(high, crest);
          low = Math.max(low, base);
          if (i === a) ctx.moveTo(px, base);
          ctx.lineTo(px, crest);
        }
        for (let i = b; i >= a; i -= 1) {
          const px = s.x + i * stepX;
          const base = s.y + s.top[i] + 2.1;
          ctx.lineTo(px, base);
        }
        ctx.closePath();

        // Multi-stop subsurface scattering gradient (bright white crest -> cool ice shade)
        const fill = ctx.createLinearGradient(0, high, 0, low + 2);
        fill.addColorStop(0, "rgba(255, 255, 255, 0.98)");
        fill.addColorStop(0.32, options.snowLight);
        fill.addColorStop(0.76, "rgba(195, 217, 248, 0.95)");
        fill.addColorStop(1, options.snowShade);
        ctx.fillStyle = fill;
        ctx.shadowColor = "rgba(186, 218, 255, 0.55)";
        ctx.shadowBlur = 7;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowColor = "transparent";

        // Crisp moonlit rim highlight along the top curve
        ctx.beginPath();
        for (let i = a; i <= b; i += 1) {
          const px = s.x + i * stepX;
          const crest = s.y + s.top[i] + 1.5 - (s.hs[i] ?? 0);
          if (i === a) ctx.moveTo(px, crest);
          else ctx.lineTo(px, crest);
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        ctx.lineWidth = 1.05;
        ctx.lineJoin = "round";
        ctx.stroke();

        // Tiny twinkling ice-crystal sparkles on accumulated mounds
        if (!reduce && b - a > 12) {
          for (let k = 0; k < 3; k += 1) {
            const idx = a + Math.floor(hash((a + 1) * 13.7 + k * 7.3) * (b - a));
            const hVal = s.hs[idx] ?? 0;
            if (hVal < 3) continue;
            const twinkle = Math.max(0, Math.sin(time * (1.8 + k * 0.45) + idx * 0.7)) ** 10;
            if (twinkle < 0.14) continue;
            const sx = s.x + idx * stepX;
            const sy = s.y + s.top[idx] + 1.2 - hVal * 0.6;
            const arm = 1.3 + 2.0 * twinkle;
            ctx.globalAlpha = twinkle * 0.9;
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(sx - arm, sy);
            ctx.lineTo(sx + arm, sy);
            ctx.moveTo(sx, sy - arm);
            ctx.lineTo(sx, sy + arm);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
    };

    const draw = () => {
      const options = live.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);

      // Far flakes
      drawFlakes(0);

      // Snow collected on texts, pills, buttons & cards
      if (performance.now() >= surfacesReadyAt) {
        for (const s of surfaces) {
          drawSurfaceSnow(s, options);
        }
      }

      // Smooth bottom snowdrift profile
      const wide = 4;
      for (let i = 0; i < cols; i += 1) {
        let sum = 0;
        let weight = 0;
        for (let k = -wide; k <= wide; k += 1) {
          const j = i + k;
          if (j < 0 || j >= cols) continue;
          const w = wide + 1 - Math.abs(k);
          sum += (h[j] ?? 0) * w;
          weight += w;
        }
        const smooth = weight ? sum / weight : 0;
        hs[i] = Math.max(0, smooth * (1 + (grain[i] ?? 0) * 0.06));
      }

      let maxH = 0;
      for (let i = 0; i < cols; i += 1) {
        if (hs[i] > maxH) maxH = hs[i];
      }

      if (maxH > 0.5) {
        ctx.beginPath();
        ctx.moveTo(0, H + 2);
        for (let i = 0; i < cols; i += 1) {
          const x = (i / (cols - 1)) * W;
          const y = H - (hs[i] ?? 0);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H + 2);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, H - maxH, 0, H);
        grad.addColorStop(0, options.snowLight);
        grad.addColorStop(0.42, options.snowShade);
        grad.addColorStop(1, "rgba(2, 9, 26, 0.92)");

        ctx.fillStyle = grad;
        ctx.shadowColor = "rgba(191, 219, 254, 0.45)";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowColor = "transparent";

        ctx.beginPath();
        for (let i = 0; i < cols; i += 1) {
          const x = (i / (cols - 1)) * W;
          const y = H - (hs[i] ?? 0);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        if (!reduce) {
          for (let k = 0; k < 8; k += 1) {
            const i = Math.floor(hash(k * 19.7 + 3.1) * cols);
            if ((hs[i] ?? 0) < 4) continue;
            const glow = Math.max(0, Math.sin(time * (1.3 + k * 0.25) + k * 2.4)) ** 8;
            if (glow < 0.08) continue;
            const sx = (i / (cols - 1)) * W;
            const sy = H - (hs[i] ?? 0) * (0.4 + 0.45 * hash(i + k));
            const arm = 2 + 2.8 * glow;
            ctx.globalAlpha = glow * 0.85;
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(sx - arm, sy);
            ctx.lineTo(sx + arm, sy);
            ctx.moveTo(sx, sy - arm);
            ctx.lineTo(sx, sy + arm);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      // Mid flakes
      drawFlakes(1);

      // Brushed snow dust puffs
      for (const p of dust) {
        const fade = clamp(1 - p.age / p.life, 0, 1);
        const rise = clamp(p.age / 0.1, 0, 1);
        ctx.globalAlpha = p.alpha * rise * fade ** (p.kind === 2 ? 1.4 : 0.8);
        const size = p.kind === 2 ? p.r * (1 + (0.65 * p.age) / p.life) : p.r * 2.4;
        ctx.drawImage(p.kind === 0 ? dot : haze, p.x - size, p.y - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1;

      // Near foreground bokeh flakes
      drawFlakes(2);
    };

    const tick = (now) => {
      frame = 0;
      if (disposed) return;
      const dt = clamp((now - last) / 1000, 0, 0.05) * live.current.speed;
      last = now;
      time += dt;
      step(dt);
      draw();
      if (visible) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduce) {
        draw();
        return;
      }
      if (!frame && visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const onMove = (event) => {
      if (reduce) return;
      const rect = parent.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const now = performance.now();
      const dt = Math.max(8, now - pointerT) / 1000;
      pointerVx = clamp((x - pointerX) / dt, -900, 900);
      pointerVy = clamp((y - pointerY) / dt, -900, 900);
      pointerX = x;
      pointerY = y;
      pointerT = now;
      pointerActive = true;

      const moved = Math.hypot(pointerVx, pointerVy);
      if (moved < 18) return;

      // Brush snow off tagged text/cards/buttons
      if (now >= surfacesReadyAt) {
        for (const s of surfaces) {
          if (x < s.x - 24 || x > s.x + s.w + 24) continue;
          const stepX = s.w / Math.max(1, s.cols - 1);
          const radiusCols = Math.round(22 / Math.max(1, stepX));
          const centerCol = Math.round((x - s.x) / stepX);
          for (
            let i = Math.max(0, centerCol - radiusCols);
            i <= Math.min(s.cols - 1, centerCol + radiusCols);
            i += 1
          ) {
            const height = s.h[i] ?? 0;
            const tY = s.top[i] ?? -1;
            if (tY < 0 || height < 0.4) continue;
            const base = s.y + tY;
            if (y < base - height - 22 || y > base + 14) continue;

            const w = 1 - Math.abs(i - centerCol) / Math.max(1, radiusCols);
            const take = Math.min(height, w * w * (1.5 + moved * 0.012));
            s.h[i] = height - take;
            const px = s.x + i * stepX;

            if (Math.random() < take * 0.55) {
              puff(
                px,
                base - height * 0.5,
                clamp(pointerVx * 0.22, -240, 240) + (Math.random() - 0.5) * 65,
                clamp(pointerVy * 0.12, -120, 60) - 30 - Math.random() * 50,
                0.85 + Math.random() * 1.0,
                0.6 + Math.random() * 0.85,
                0
              );
            }
          }
        }
      }

      // Brush snow off the bottom edge of the banner
      const radiusCols = 24;
      const centerCol = Math.round(x / 2);
      for (
        let i = Math.max(0, centerCol - radiusCols);
        i <= Math.min(cols - 1, centerCol + radiusCols);
        i += 1
      ) {
        const height = h[i] ?? 0;
        if (height < 0.6) continue;
        const surfaceY = H - height;
        if (y < surfaceY - 36 || y > H + 12) continue;

        const w = 1 - Math.abs(i - centerCol) / radiusCols;
        const take = Math.min(height, w * w * (1.8 + moved * 0.014));
        h[i] = height - take;
        const px = (i / (cols - 1)) * W;

        if (Math.random() < take * 0.45) {
          puff(
            px,
            surfaceY + Math.random() * 4,
            clamp(pointerVx * 0.22, -240, 240) + (Math.random() - 0.5) * 65,
            clamp(pointerVy * 0.12, -120, 60) - 35 - Math.random() * 55,
            0.9 + Math.random() * 1.1,
            0.65 + Math.random() * 0.85,
            0
          );
        }
        if (Math.random() < take * 0.035) {
          puff(
            px,
            surfaceY,
            clamp(pointerVx * 0.09, -80, 80),
            -12 - Math.random() * 18,
            8 + Math.random() * 7,
            0.85 + Math.random() * 0.6,
            2
          );
        }
      }
    };

    const resize = new ResizeObserver(() => {
      layout();
      start();
    });
    resize.observe(parent);

    // Re-measure after GSAP entrance animation & font loading completes
    const settleTimers = [1200, 1850, 2400].map((ms) =>
      window.setTimeout(() => {
        measureSurfaces();
      }, ms)
    );

    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) measureSurfaces();
    });

    const watch = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) start();
    });
    watch.observe(parent);

    const onVisibility = () => {
      visible = document.visibilityState !== "hidden";
      if (visible) start();
    };

    document.addEventListener("visibilitychange", onVisibility);
    parent.addEventListener("pointermove", onMove, { passive: true });

    layout();
    start();

    return () => {
      alive = false;
      disposed = true;
      settleTimers.forEach((id) => window.clearTimeout(id));
      if (frame) cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      parent.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[20] block h-full w-full ${className}`}
    />
  );
}

export default BannerSnow;
