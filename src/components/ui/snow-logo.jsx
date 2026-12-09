"use client";

import * as React from "react";

const TAU = Math.PI * 2;

const STYLE = `
.snl-root{position:relative;display:block;width:100%;height:100%;overflow:hidden;isolation:isolate;touch-action:pan-y}
.snl-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.snl-hit{position:absolute;margin:0;padding:0;border:0;background:transparent;border-radius:12%;cursor:pointer;-webkit-tap-highlight-color:transparent}
.snl-hit:focus-visible{outline:2px solid rgb(255 255 255 / .9);outline-offset:6px}
`;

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

function scanEdges(image, width, height) {
  const top = new Float32Array(width).fill(-1);
  const bottom = new Float32Array(width).fill(-1);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d", { willReadFrequently: true });
  if (!g) return null;
  g.drawImage(image, 0, 0, width, height);
  let data;
  try {
    data = g.getImageData(0, 0, width, height).data;
  } catch {
    return null;
  }
  for (let x = 0; x < width; x += 1) {
    for (let y = 0; y < height; y += 1) {
      if ((data[(y * width + x) * 4 + 3] ?? 0) > 110) {
        top[x] = y;
        break;
      }
    }
    for (let y = height - 1; y >= 0; y -= 1) {
      if ((data[(y * width + x) * 4 + 3] ?? 0) > 110) {
        bottom[x] = y;
        break;
      }
    }
  }
  return { top, bottom };
}

/**
 * Find contiguous horizontal ledges along the top of the logo where snow can naturally settle.
 */
function findTopLedges(top, cols, rows) {
  const ledges = [];
  const maxStep = Math.max(3, rows * 0.045);
  let start = -1;
  for (let x = 0; x <= cols; x += 1) {
    const y = x < cols ? (top[x] ?? -1) : -1;
    const prev = x > 0 ? (top[x - 1] ?? -1) : -1;
    const valid = y >= 0 && y < rows * 0.65;
    const continuous = start >= 0 && valid && Math.abs(y - prev) <= maxStep;

    if (start < 0 && valid) {
      start = x;
    } else if (start >= 0 && !continuous) {
      if (x - start >= Math.max(8, cols * 0.05)) {
        ledges.push([start, x - 1]);
      }
      start = valid ? x : -1;
    }
  }
  return ledges;
}

export function SnowLogo({
  src,
  alt = "Logo covered in winter snow",
  logoSize = 0.36,
  logoX = 0.5,
  logoBase = 0.78,
  autoPlay = true,
  delay = 0.15,
  speed = 1,
  snow = 1.15,
  wind = 10,
  interactive = true,
  glint = true,
  actionLabel = "Shake snow from logo",
  apiRef,
  onLand,
  className,
  ref,
  ...rest
}) {
  const rootRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const hitRef = React.useRef(null);
  const live = React.useRef({ logoSize, logoX, logoBase, speed, snow, wind, interactive, glint, onLand });
  live.current = { logoSize, logoX, logoBase, speed, snow, wind, interactive, glint, onLand };
  const engine = React.useRef(null);
  const relayout = React.useRef(null);

  React.useEffect(() => {
    relayout.current?.();
  }, [logoSize, logoX, logoBase, snow]);

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = softDot(48, 0.3);
    const haze = softDot(64, 0.04);
    const image = new Image();

    let topSnow = null;
    let topSnowX = 0;
    let topSnowY = 0;
    let topSnowW = 0;
    let topSnowH = 0;
    let topLedges = [];

    let drift = null;
    let driftX = 0;
    let driftY = 0;
    let driftW = 0;
    let driftH = 0;

    let logoReady = false;
    let W = 1;
    let H = 1;
    let dpr = 1;
    let lx = 0;
    let ly = 0;
    let lw = 1;
    let lh = 1;
    let u = 1;
    let flakes = [];
    let dust = [];
    let time = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let disposed = false;
    let playAt = -1;
    let shakeAt = -1;
    let glintAt = -1;
    let notified = false;

    const seedFlakes = () => {
      const scale = clamp(H / 900, 0.62, 1.3);
      const count = Math.round(clamp((W * H) / 11500, 32, 145) * live.current.snow);
      flakes = [];
      for (let i = 0; i < count; i += 1) {
        const pick = hash(i * 3.17 + 1);
        const z = pick < 0.44 ? 0 : pick < 0.82 ? 1 : 2;
        const a = hash(i * 5.3 + 2);
        const b = hash(i * 7.9 + 3);
        flakes.push({
          x: hash(i * 11.1 + 4) * W,
          y: hash(i * 13.7 + 5) * H,
          z,
          r: (z === 0 ? 0.8 + a * 0.9 : z === 1 ? 1.5 + a * 1.4 : 4 + a * 4.6) * scale,
          vy: (z === 0 ? 17 + b * 13 : z === 1 ? 40 + b * 30 : 92 + b * 56) * scale,
          sway: (z === 2 ? 16 : 9) + a * 12,
          phase: b * TAU,
          rate: 0.45 + a * 0.8,
          alpha: z === 0 ? 0.26 + b * 0.3 : z === 1 ? 0.64 + b * 0.34 : 0.1 + b * 0.16,
        });
      }
    };

    const buildTopSnow = (top, cols, rows) => {
      topSnow = null;
      topLedges = findTopLedges(top, cols, rows);
      if (topLedges.length === 0) return;

      const padX = lw * 0.08;
      const padTop = lh * 0.14;
      topSnowX = lx - padX;
      topSnowY = ly - padTop;
      topSnowW = lw + padX * 2;
      topSnowH = lh + padTop;

      const sprite = document.createElement("canvas");
      sprite.width = Math.max(2, Math.round(topSnowW * dpr));
      sprite.height = Math.max(2, Math.round(topSnowH * dpr));
      const g = sprite.getContext("2d");
      if (!g) return;
      g.scale(dpr, dpr);

      topLedges.forEach(([a, b], idx) => {
        const span = b - a + 1;
        const maxThick = clamp(span * 0.15, lh * 0.035, lh * 0.105);
        const hang = clamp(span * 0.045, lh * 0.012, lh * 0.032);
        const samples = Math.max(24, Math.round(span / 2));

        const traceMound = () => {
          g.beginPath();
          // Top fluffy crest
          for (let k = 0; k <= samples; k += 1) {
            const t = k / samples;
            const col = Math.min(cols - 1, Math.round(a + t * (b - a)));
            const baseY = padTop + (top[col] ?? 0);
            const sx = padX + a + t * (b - a);
            const env = Math.sin(Math.PI * t) ** 0.58;
            const undulation =
              0.78 +
              0.14 * Math.sin(t * 7.5 + idx * 1.9) +
              0.08 * Math.sin(t * 17.3 + idx * 3.1);
            const crestY = baseY - maxThick * env * undulation;
            if (k === 0) g.moveTo(sx, baseY + 1);
            else g.lineTo(sx, crestY);
          }
          // Scalloped snow overhang resting on the logo surface
          for (let k = samples; k >= 0; k -= 1) {
            const t = k / samples;
            const col = Math.min(cols - 1, Math.round(a + t * (b - a)));
            const baseY = padTop + (top[col] ?? 0);
            const sx = padX + a + t * (b - a);
            const env = Math.sin(Math.PI * t) ** 0.7;
            const drip =
              0.55 +
              0.28 * Math.sin(t * 11.4 + idx * 2.3) +
              0.17 * Math.cos(t * 23.1 + idx);
            const lipY = baseY + hang * env * drip;
            g.lineTo(sx, lipY);
          }
          g.closePath();
        };

        // 1. Contact shadow cast onto the logo underneath the snow lip
        g.save();
        traceMound();
        g.shadowColor = "rgb(4 12 46 / 0.52)";
        g.shadowBlur = 7 * u;
        g.shadowOffsetY = 3.5 * u;
        g.fillStyle = "rgb(180 198 232)";
        g.fill();
        g.restore();

        // 2. Main snow body gradient (crisp moonlit top -> cool blue-grey underside)
        const minTopY = padTop + (top[Math.round((a + b) / 2)] ?? 0) - maxThick;
        const maxBotY = padTop + (top[Math.round((a + b) / 2)] ?? 0) + hang;
        const bodyGrad = g.createLinearGradient(0, minTopY, 0, maxBotY);
        bodyGrad.addColorStop(0, "rgb(252 253 255)");
        bodyGrad.addColorStop(0.32, "rgb(232 240 253)");
        bodyGrad.addColorStop(0.72, "rgb(174 194 232)");
        bodyGrad.addColorStop(1, "rgb(122 146 196)");

        traceMound();
        g.fillStyle = bodyGrad;
        g.fill();

        // 3. Soft warm-to-cool rim highlight on the upper crest
        g.save();
        traceMound();
        g.clip();
        const rimGrad = g.createLinearGradient(padX + a, minTopY, padX + b, minTopY + maxThick * 0.7);
        rimGrad.addColorStop(0, "rgb(255 246 226 / 0.55)");
        rimGrad.addColorStop(0.5, "rgb(255 255 255 / 0.7)");
        rimGrad.addColorStop(1, "rgb(220 234 255 / 0.25)");
        g.strokeStyle = rimGrad;
        g.lineWidth = Math.max(1.2, 2.2 * u);
        g.stroke();

        // 4. Subtle snow grain & micro-sparkles inside the mound
        const grainCount = Math.round(span * 0.9);
        for (let i = 0; i < grainCount; i += 1) {
          const rx = hash(i * 19.3 + idx * 71);
          const ry = hash(i * 31.7 + idx * 43);
          const col = Math.min(cols - 1, Math.round(a + rx * (b - a)));
          const baseY = padTop + (top[col] ?? 0);
          const px = padX + a + rx * (b - a);
          const py = baseY - maxThick * 0.85 * ry * Math.sin(Math.PI * rx) + hang * 0.3;
          const r = (0.45 + hash(i * 7.1) * 0.85) * u;
          g.fillStyle = ry > 0.6 ? "rgb(255 255 255 / 0.65)" : "rgb(138 162 210 / 0.28)";
          g.beginPath();
          g.arc(px, py, r, 0, TAU);
          g.fill();
        }
        g.restore();
      });

      topSnow = sprite;
    };

    const buildBottomDrift = (bottom, cols) => {
      drift = null;
      let a = -1;
      let b = -1;
      const rows = Math.round(lh);
      for (let i = 0; i < cols; i += 1) {
        if ((bottom[i] ?? -1) >= rows - Math.max(4, rows * 0.04)) {
          if (a < 0) a = i;
          b = i;
        }
      }
      if (a < 0) {
        a = 0;
        b = cols - 1;
      }

      const reach = lw * 0.42;
      driftW = b - a + reach * 2;
      driftH = lh * 0.34;
      driftX = lx + a - reach;
      const foot = lh * 0.13;
      driftY = ly + lh - foot;

      const sprite = document.createElement("canvas");
      sprite.width = Math.max(2, Math.round(driftW * dpr));
      sprite.height = Math.max(2, Math.round(driftH * dpr));
      const g = sprite.getContext("2d");
      if (!g) return;
      g.scale(dpr, dpr);

      const drawBank = (heightScale, phaseShift, xOffsetFrac, lightColor, midColor, shadeColor, highlightAlpha) => {
        const rise = (t) =>
          lh *
          heightScale *
          Math.sin(Math.PI * clamp(t + xOffsetFrac, 0, 1)) ** 0.78 *
          (0.74 + 0.16 * Math.sin(t * 7.2 + phaseShift) + 0.1 * Math.sin(t * 16.4 + phaseShift * 1.7));

        const trace = () => {
          g.beginPath();
          g.moveTo(0, foot + lh * 0.03);
          for (let k = 0; k <= 96; k += 1) {
            const t = k / 96;
            g.lineTo(driftW * t, foot + lh * 0.015 - rise(t));
          }
          g.lineTo(driftW, foot + lh * 0.03);
        };

        trace();
        g.lineTo(driftW, driftH);
        g.lineTo(0, driftH);
        g.closePath();

        const body = g.createLinearGradient(0, foot - lh * heightScale, 0, driftH);
        body.addColorStop(0, lightColor);
        body.addColorStop(0.32, midColor);
        body.addColorStop(0.75, shadeColor);
        body.addColorStop(1, shadeColor);
        g.fillStyle = body;
        g.fill();

        trace();
        g.strokeStyle = `rgb(255 255 255 / ${highlightAlpha})`;
        g.lineWidth = Math.max(1, 1.5 * u);
        g.shadowColor = "rgb(240 248 255 / 0.45)";
        g.shadowBlur = 5 * u;
        g.stroke();
        g.shadowBlur = 0;
      };

      // Back snow bank (slightly higher, softer cool tone)
      drawBank(0.088, 0.9, -0.04, "rgb(218 230 248)", "rgb(154 176 218)", "rgb(82 102 148)", 0.25);

      // Front snow bank (brighter crest hugging the bottom of the logo)
      drawBank(0.068, 2.3, 0.03, "rgb(244 248 255)", "rgb(186 204 236)", "rgb(94 114 158)", 0.48);

      // Subtle snow grain & frost sparkles across the drift
      const specks = Math.round(driftW * 1.1);
      for (let i = 0; i < specks; i += 1) {
        const sx = hash(i * 17.3 + 5) * driftW;
        const sy = foot - lh * 0.055 + hash(i * 29.1 + 9) * (driftH * 0.65);
        const r = (0.4 + hash(i * 11.7) * 0.9) * u;
        g.fillStyle = hash(i * 41.3) > 0.35 ? "rgb(255 255 255 / 0.42)" : "rgb(112 134 182 / 0.22)";
        g.beginPath();
        g.arc(sx, sy, r, 0, TAU);
        g.fill();
      }

      // Feather edges smoothly into the scene snow
      g.globalCompositeOperation = "destination-in";
      const down = g.createLinearGradient(0, foot - lh * 0.1, 0, driftH);
      down.addColorStop(0, "rgb(0 0 0 / 0.96)");
      down.addColorStop(0.35, "rgb(0 0 0 / 0.85)");
      down.addColorStop(0.68, "rgb(0 0 0 / 0.36)");
      down.addColorStop(1, "rgb(0 0 0 / 0)");
      g.fillStyle = down;
      g.fillRect(0, 0, driftW, driftH);

      const across = g.createLinearGradient(0, 0, driftW, 0);
      across.addColorStop(0, "rgb(0 0 0 / 0)");
      across.addColorStop(0.18, "rgb(0 0 0 / 1)");
      across.addColorStop(0.82, "rgb(0 0 0 / 1)");
      across.addColorStop(1, "rgb(0 0 0 / 0)");
      g.fillStyle = across;
      g.fillRect(0, 0, driftW, driftH);

      drift = sprite;
    };

    const layout = () => {
      const rect = root.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      seedFlakes();
      if (!logoReady) return;

      const options = live.current;
      const ratio = image.naturalWidth / Math.max(1, image.naturalHeight);
      lh = Math.max(24, Math.min(H * options.logoSize, (W * 0.56) / ratio));
      lw = lh * ratio;
      lx = Math.round(W * options.logoX - lw / 2);
      ly = Math.round(H * options.logoBase - lh);
      u = lh / 320;

      const cols = Math.max(16, Math.round(lw));
      const rows = Math.max(16, Math.round(lh));
      const edges = scanEdges(image, cols, rows);

      if (edges) {
        buildTopSnow(edges.top, cols, rows);
        buildBottomDrift(edges.bottom, cols);
      }

      const hit = hitRef.current;
      if (hit) {
        hit.style.left = `${lx}px`;
        hit.style.top = `${ly - lh * 0.08}px`;
        hit.style.width = `${lw}px`;
        hit.style.height = `${lh * 1.12}px`;
      }
    };

    const puff = (x, y, vx, vy, size, life) => {
      if (dust.length > 500) return;
      dust.push({ x, y, vx, vy, r: size, life, age: 0, alpha: 0.5 + Math.random() * 0.45 });
    };

    const shake = () => {
      shakeAt = time;
      if (!logoReady) return;
      for (const [a, b] of topLedges) {
        const count = Math.max(8, Math.round((b - a) * 0.18));
        for (let i = 0; i < count; i += 1) {
          const sx = lx + a + Math.random() * (b - a);
          const sy = ly + Math.random() * (lh * 0.08);
          puff(
            sx,
            sy,
            (Math.random() - 0.5) * 85 * u,
            -(18 + Math.random() * 68) * u,
            (0.45 + Math.random() * 0.9) * u,
            0.7 + Math.random() * 1.1
          );
        }
      }
    };

    const replay = () => {
      playAt = time + 0.02;
      glintAt = playAt + 0.35;
      shakeAt = -1;
      notified = false;
    };

    const api = { replay, tip: shake, toss: shake };
    engine.current = api;
    if (apiRef) apiRef.current = api;

    const step = (dt) => {
      const options = live.current;
      if (playAt >= 0 && !notified && time - playAt >= 0.75) {
        notified = true;
        options.onLand?.();
      }
      for (const flake of flakes) {
        flake.phase += flake.rate * dt;
        flake.y += flake.vy * dt;
        flake.x += (options.wind * (0.5 + flake.z * 0.45) + Math.sin(flake.phase) * flake.sway * 0.55) * dt;
        if (flake.y > H + 14) {
          flake.y = -12 - Math.random() * 20;
          flake.x = Math.random() * W;
        }
        if (flake.x > W + 14) flake.x -= W + 28;
        if (flake.x < -14) flake.x += W + 28;
      }
      for (let i = dust.length - 1; i >= 0; i -= 1) {
        const p = dust[i];
        if (!p) continue;
        p.age += dt;
        p.vy += 260 * u * dt;
        p.vx *= 1 - 1.6 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.age > p.life) dust.splice(i, 1);
      }
    };

    const drawFlakes = (z) => {
      for (const flake of flakes) {
        if (flake.z !== z) continue;
        ctx.globalAlpha = flake.alpha;
        const size = flake.r * (z === 2 ? 1.6 : 1.3);
        ctx.drawImage(z === 2 ? haze : dot, flake.x - size, flake.y - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1;
    };

    const draw = () => {
      const options = live.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);

      if (!logoReady) {
        drawFlakes(0);
        drawFlakes(1);
        drawFlakes(2);
        return;
      }

      const since = reduce ? 9 : playAt < 0 ? -1 : time - playAt;
      const appear = since < 0 ? 0 : clamp(since / 0.55, 0, 1);
      const grow = since < 0 ? 0 : 1 - (1 - clamp(since / 1.05, 0, 1)) ** 4;
      const scale = 0.94 + 0.06 * grow;
      const rise = (1 - grow) * 10 * u;

      let wobbleX = 0;
      let wobbleRot = 0;
      if (shakeAt >= 0 && !reduce) {
        const q = time - shakeAt;
        if (q > 0.7) shakeAt = -1;
        else {
          wobbleX = 4.5 * u * Math.exp(-6.5 * q) * Math.sin(28 * q);
          wobbleRot = 0.018 * Math.exp(-6.5 * q) * Math.sin(28 * q);
        }
      }

      const cx = lx + lw / 2;
      const foot = ly + lh;

      if (appear > 0) {
        // Logo
        ctx.save();
        ctx.translate(cx + wobbleX, foot + rise);
        ctx.rotate(wobbleRot);
        ctx.scale(scale, scale);
        ctx.translate(-cx, -foot);
        ctx.globalAlpha = appear;
        ctx.drawImage(image, lx, ly, lw, lh);
        ctx.globalAlpha = 1;

        // Glint sweep across the logo
        if (options.glint && !reduce && glintAt >= 0) {
          const t = (time - glintAt) / 1.2;
          if (t >= 0 && t <= 1) {
            ctx.globalCompositeOperation = "source-atop";
            const p = -0.35 + 1.7 * (t * t * (3 - 2 * t));
            const gx = lx + lw * p;
            const gy = ly + lh * 0.5;
            const band = lw * 0.2;
            const sweep = ctx.createLinearGradient(gx - band * 0.86, gy - band * 0.5, gx + band * 0.86, gy + band * 0.5);
            sweep.addColorStop(0, "rgb(255 255 255 / 0)");
            sweep.addColorStop(0.5, "rgb(255 255 255 / 0.26)");
            sweep.addColorStop(1, "rgb(255 255 255 / 0)");
            ctx.fillStyle = sweep;
            ctx.fillRect(lx - 4, ly - 4, lw + 8, lh + 8);
          } else if (t > 1) {
            glintAt = time + 5.5;
          }
        }
        ctx.restore();

        // Ambient occlusion shadow under the logo base
        if (drift) {
          ctx.save();
          ctx.globalCompositeOperation = "destination-over";
          const gx = driftX + driftW / 2;
          ctx.translate(gx, foot - lh * 0.012);
          ctx.scale(1, 0.17);
          const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, driftW * 0.48);
          shadow.addColorStop(0, `rgb(2 8 34 / ${(0.65 * appear).toFixed(3)})`);
          shadow.addColorStop(0.58, `rgb(2 8 34 / ${(0.24 * appear).toFixed(3)})`);
          shadow.addColorStop(1, "rgb(2 8 34 / 0)");
          ctx.fillStyle = shadow;
          ctx.beginPath();
          ctx.arc(0, 0, driftW * 0.48, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.globalCompositeOperation = "destination-over";
      drawFlakes(0);
      ctx.globalCompositeOperation = "source-over";

      // Top snow cap settling on the logo
      if (topSnow && appear > 0) {
        const snowAlpha = reduce ? 1 : clamp((since - 0.15) / 0.6, 0, 1);
        if (snowAlpha > 0) {
          ctx.save();
          ctx.translate(cx + wobbleX, foot + rise);
          ctx.rotate(wobbleRot);
          ctx.scale(scale, scale);
          ctx.translate(-cx, -foot);
          ctx.globalAlpha = snowAlpha;
          ctx.drawImage(topSnow, topSnowX, topSnowY, topSnowW, topSnowH);
          ctx.restore();
        }
      }

      // Bottom snow drift hugging the base of the logo
      if (drift && appear > 0) {
        ctx.globalAlpha = appear;
        ctx.drawImage(drift, driftX, driftY, driftW, driftH);
        ctx.globalAlpha = 1;
      }

      drawFlakes(1);
      for (const p of dust) {
        const fade = clamp(1 - p.age / p.life, 0, 1);
        ctx.globalAlpha = p.alpha * fade ** 0.8;
        const size = p.r * 2.6;
        ctx.drawImage(dot, p.x - size, p.y - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1;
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

    const begin = () => {
      if (!logoReady) return;
      layout();
      if (autoPlay && playAt < 0) {
        playAt = time + delay;
        glintAt = playAt + 0.35;
      }
      start();
    };

    relayout.current = () => {
      layout();
      start();
    };

    const resize = new ResizeObserver(() => {
      layout();
      start();
    });
    resize.observe(root);

    const watch = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) start();
    });
    watch.observe(root);

    const onVisibility = () => {
      visible = document.visibilityState !== "hidden";
      if (visible) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    image.onload = () => {
      logoReady = true;
      begin();
    };
    image.onerror = () => {
      if (image.crossOrigin !== null) {
        image.removeAttribute("crossorigin");
        image.src = src;
      }
    };
    image.crossOrigin = "anonymous";
    image.src = src;
    layout();
    start();

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      image.onload = null;
      image.onerror = null;
      relayout.current = null;
      engine.current = null;
      if (apiRef && apiRef.current === api) apiRef.current = null;
    };
  }, [src, autoPlay, delay, apiRef]);

  const setRoot = (node) => {
    rootRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <div ref={setRoot} className={["snl-root", className].filter(Boolean).join(" ")} {...rest}>
      <style>{STYLE}</style>
      <canvas ref={canvasRef} className="snl-canvas" role="img" aria-label={alt} />
      {interactive ? (
        <button
          ref={hitRef}
          type="button"
          className="snl-hit"
          aria-label={actionLabel}
          onPointerEnter={(event) => (event.pointerType === "mouse" ? engine.current?.tip() : undefined)}
          onClick={() => engine.current?.toss()}
        />
      ) : null}
    </div>
  );
}

export default SnowLogo;
