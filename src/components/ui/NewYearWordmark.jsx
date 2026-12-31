"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";

const WORD = "discoverarch";
const SWAP = [4, 5]; // the "ov" that the balloons replace

// Season window, in the visitor's local time (months are 0-based)
const SEASON_START = new Date(2026, 11, 30);
const SEASON_END = new Date(2027, 0, 8);
const MIDNIGHT = new Date(2027, 0, 1);

const DIGITS = {
    2: "M24 44 C24 12 78 12 77 45 C76 70 36 86 25 114 L79 114",
    6: "M70 25 C40 32 23 62 24 90 C25 126 78 126 77 92 C76 64 38 62 26 85",
    7: "M22 28 L76 28 C62 54 47 82 42 116",
};

const COLORS = ["#fbbf24", "#fde68a", "#60a5fa", "#93c5fd", "#a5b4fc", "#ffffff", "#34d399", "#fb7185"];
const rand = (a, b) => a + Math.random() * (b - a);

/* ── Gold foil balloon digit (pure SVG lighting, no images) ── */
function Balloon({ digit, uid }) {
    const id = `${uid}-${digit}`;
    return (
        <svg viewBox="0 0 100 140" width="100%" height="100%" style={{ overflow: "visible" }} aria-hidden="true">
            <defs>
                <linearGradient id={`${id}-g`} x1="0" y1="0" x2="100" y2="140" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#ffe9a3" />
                    <stop offset="0.35" stopColor="#f2b72c" />
                    <stop offset="0.55" stopColor="#b97a0c" />
                    <stop offset="0.75" stopColor="#f6c645" />
                    <stop offset="1" stopColor="#9a6208" />
                </linearGradient>
                <filter id={`${id}-f`} x="-30" y="-30" width="160" height="200" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bump" />
                    <feDiffuseLighting in="bump" surfaceScale="8" diffuseConstant="1.25" lightingColor="#fff" result="diff">
                        <feDistantLight azimuth="235" elevation="52" />
                    </feDiffuseLighting>
                    <feComposite in="SourceGraphic" in2="diff" operator="arithmetic" k1="0.85" k2="0.25" result="shaded" />
                    <feSpecularLighting in="bump" surfaceScale="9" specularConstant="1.15" specularExponent="24" lightingColor="#fffbe8" result="spec">
                        <feDistantLight azimuth="232" elevation="42" />
                    </feSpecularLighting>
                    <feComposite in="spec" in2="SourceAlpha" operator="in" result="gloss" />
                    <feComposite in="shaded" in2="gloss" operator="arithmetic" k2="1" k3="1" result="lit" />
                    <feComposite in="lit" in2="SourceAlpha" operator="in" />
                </filter>
            </defs>
            <g filter={`url(#${id}-f)`}>
                <path d={DIGITS[digit]} fill="none" stroke={`url(#${id}-g)`} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
            </g>
        </svg>
    );
}

/* ── Fireworks + confetti (squares, triangles and little arches) ── */
function createFx(canvas) {
    const ctx = canvas.getContext("2d");
    let parts = [];
    let raf = 0;
    let last = 0;

    const resize = () => {
        const d = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * d;
        canvas.height = window.innerHeight * d;
        ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = (now) => {
        const dt = Math.min((now - last) / 1000, 0.033);
        last = now;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        parts = parts.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);
        for (const p of parts) {
            p.life -= dt;
            p.vx *= 1 - p.drag * dt;
            p.vy = p.vy * (1 - p.drag * dt) + p.g * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.a += p.spin * dt;
            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
            ctx.fillStyle = ctx.strokeStyle = p.color;
            if (p.shape === "spark") {
                ctx.globalCompositeOperation = "lighter";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045);
                ctx.stroke();
            } else {
                ctx.translate(p.x, p.y);
                ctx.rotate(p.a);
                ctx.scale(1, Math.cos(p.a * 2.3)); // paper flip
                const s = p.size;
                ctx.beginPath();
                if (p.shape === "arch") {
                    ctx.lineWidth = s * 0.35;
                    ctx.moveTo(-s / 2, s / 2);
                    ctx.lineTo(-s / 2, 0);
                    ctx.arc(0, 0, s / 2, Math.PI, 0);
                    ctx.lineTo(s / 2, s / 2);
                    ctx.stroke();
                } else if (p.shape === "tri") {
                    ctx.moveTo(0, -s / 2);
                    ctx.lineTo(s / 2, s / 2);
                    ctx.lineTo(-s / 2, s / 2);
                    ctx.fill();
                } else {
                    ctx.fillRect(-s / 2, -s / 4, s, s / 2);
                }
            }
            ctx.restore();
        }
        raf = parts.length ? requestAnimationFrame(tick) : 0;
    };

    const run = () => {
        if (raf) return;
        last = performance.now();
        raf = requestAnimationFrame(tick);
    };

    return {
        confetti(x, y, n = 140) {
            for (let i = 0; i < n; i++) {
                const angle = rand(-Math.PI, 0);
                const speed = rand(180, 820);
                parts.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    g: 520, drag: 1.6, a: rand(0, 6), spin: rand(-8, 8),
                    size: rand(6, 13), life: rand(1.6, 3.2),
                    color: COLORS[(Math.random() * COLORS.length) | 0],
                    shape: ["rect", "tri", "arch"][i % 3],
                });
            }
            run();
        },
        firework(x, y) {
            const color = COLORS[(Math.random() * COLORS.length) | 0];
            for (let i = 0; i < 70; i++) {
                const angle = (i / 70) * Math.PI * 2;
                const speed = rand(150, 320);
                parts.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    g: 130, drag: 1.7, a: 0, spin: 0, size: 2,
                    life: rand(0.9, 1.6), color, shape: "spark",
                });
            }
            run();
        },
        destroy() {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
        },
    };
}

export default function NewYearWordmark({ children, enabled, repeatEvery = 20, startDelay = 1.5 }) {
    const uid = useId().replace(/:/g, "");
    const rootRef = useRef(null);
    const restRef = useRef(null);
    const stageRef = useRef(null);
    const wordRef = useRef(null);
    const balloonsRef = useRef(null);
    const canvasRef = useRef(null);
    const tlRef = useRef(null);
    const [active, setActive] = useState(false);

    // Decide on the client only, so server and client markup always match
    useEffect(() => {
        const now = new Date();
        const inSeason = enabled ?? (now >= SEASON_START && now < SEASON_END);
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setActive(inSeason && !calm);
    }, [enabled]);

    useEffect(() => {
        if (!active) return;
        const root = rootRef.current;
        const stage = stageRef.current;
        const word = wordRef.current;
        const balloons = balloonsRef.current;
        const fx = createFx(canvasRef.current);
        let midnightTimer;
        let cancelled = false;

        const ctx = gsap.context(() => { });
        const letters = Array.from(word.children);
        const swapped = SWAP.map((i) => letters[i]);
        const others = letters.filter((_, i) => !SWAP.includes(i));
        const [two, six, seven] = balloons.children;

        // Size the word so the spread-out version still fits, then park balloons over "ov"
        const layout = () => {
            word.style.fontSize = "100px";
            const size = Math.min((root.clientWidth / (word.offsetWidth + 150)) * 100, 96);
            word.style.fontSize = `${size}px`;
            const [a, b] = swapped;
            balloons.style.fontSize = `${size}px`;
            balloons.style.left = `${(a.offsetLeft + b.offsetLeft + b.offsetWidth) / 2 + word.offsetLeft}px`;
        };

        const centre = () => {
            const r = balloons.getBoundingClientRect();
            return [r.left, r.top];
        };

        const sky = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            fx.firework(rand(w * 0.08, w * 0.32), rand(h * 0.12, h * 0.4));
            fx.firework(rand(w * 0.68, w * 0.92), rand(h * 0.12, h * 0.4));
        };

        const build = () => {
            const em = parseFloat(word.style.fontSize);
            const side = (i) => (i < SWAP[0] ? -1 : 1);
            const idx = (el) => letters.indexOf(el);

            gsap.set(stage, { autoAlpha: 0 });
            gsap.set(letters, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
            gsap.set([two, six, seven], { scale: 0, scaleX: 0, scaleY: 0, rotation: 0, y: 0 });

            return gsap
                .timeline({ paused: true })
                // 1. swap in the animatable letters
                .to(restRef.current, { autoAlpha: 0, duration: 0.25 }, 0)
                .to(stage, { autoAlpha: 1, duration: 0.25 }, 0)
                // 2. anticipation: everything squeezes inward
                .to(others, { x: (_, el) => -side(idx(el)) * em * 0.14, duration: 0.4, ease: "power2.in" }, 0.3)
                .to(swapped, { scale: 0, rotation: 200, opacity: 0, duration: 0.35, ease: "back.in(2)" }, 0.45)
                // 3. "26" inflates and shoves the word apart
                .to([two, six], { scaleX: 1, scaleY: 1, duration: 1, stagger: 0.1, ease: "elastic.out(1.1, 0.45)" }, 0.75)
                .to(others, {
                    x: (_, el) => side(idx(el)) * em * 0.62,
                    y: (_, el) => (idx(el) % 2 ? 1 : -1) * em * rand(0.1, 0.32),
                    rotation: (_, el) => side(idx(el)) * rand(6, 28),
                    duration: 0.7, ease: "back.out(3)",
                }, 0.78)
                .call(() => fx.confetti(...centre(), 70), null, 0.8)
                // 4. the 6 struggles, deflates...
                .to(six, { rotation: 14, scaleX: 1.2, scaleY: 0.85, duration: 0.09, repeat: 5, yoyo: true }, 1.9)
                .to(six, { scaleX: 0, scaleY: 0, rotation: -220, duration: 0.3, ease: "back.in(2.5)" }, 2.45)
                // 5. ...and the 7 bursts out. Happy 2027!
                .to(seven, { scaleX: 1, scaleY: 1, duration: 1.1, ease: "elastic.out(1.25, 0.38)" }, 2.72)
                .call(() => { fx.confetti(...centre(), 220); sky(); }, null, 2.75)
                .fromTo(balloons, { scale: 1 }, { scale: 1.22, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 2.75)
                .to(others, { y: `-=${em * 0.22}`, duration: 0.2, stagger: { each: 0.035, from: "center" }, yoyo: true, repeat: 1 }, 2.8)
                .call(sky, null, 3.35)
                .call(sky, null, 3.95)
                .to([two, seven], { y: -em * 0.1, rotation: (i) => (i ? 6 : -6), duration: 0.55, yoyo: true, repeat: 3, ease: "sine.inOut" }, 3.3)
                // 6. balloons pop away, the word snaps home
                .to([two, seven], { scaleX: 0, scaleY: 0, y: -em * 1.2, duration: 0.45, stagger: 0.07, ease: "back.in(2)" }, 5.6)
                .call(() => fx.confetti(...centre(), 60), null, 5.95)
                .to(others, { x: 0, y: 0, rotation: 0, duration: 0.9, ease: "elastic.out(1, 0.55)" }, 5.95)
                .to(swapped, { scale: 1, rotation: 360, opacity: 1, duration: 0.7, ease: "back.out(2)" }, 5.95)
                .to(stage, { autoAlpha: 0, duration: 0.4 }, 7)
                .to(restRef.current, { autoAlpha: 1, duration: 0.4 }, 7);
        };

        const play = (delay = 0) => {
            if (tlRef.current?.isActive()) return;
            ctx.add(() => {
                tlRef.current?.kill();
                layout();
                tlRef.current = build();
                tlRef.current.delay(delay).restart(true);
            });
        };

        const replay = () => play();
        let loop;

        document.fonts.ready.then(() => {
            if (cancelled) return;
            play(startDelay);
            root.addEventListener("click", replay);
            if (repeatEvery) loop = setInterval(() => !document.hidden && play(), repeatEvery * 1000);
            // Anyone on the page at the stroke of midnight gets the show
            const wait = MIDNIGHT - Date.now();
            if (wait > 0 && wait < 86400000) midnightTimer = setTimeout(() => {
                tlRef.current?.progress(1);
                tlRef.current?.kill();
                tlRef.current = null;
                play();
            }, wait);
        });

        return () => {
            cancelled = true;
            clearInterval(loop);
            clearTimeout(midnightTimer);
            root.removeEventListener("click", replay);
            tlRef.current?.kill();
            tlRef.current = null;
            ctx.revert();
            fx.destroy();
        };
    }, [active, repeatEvery, startDelay]);

    return (
        <div ref={rootRef} className={active ? "relative cursor-pointer" : "relative"}>
            <div ref={restRef}>{children}</div>

            {active && (
                <div ref={stageRef} aria-hidden="true" style={{ position: "absolute", inset: 0, visibility: "hidden", pointerEvents: "none" }}>
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div
                            ref={wordRef}
                            style={{ position: "relative", display: "flex", whiteSpace: "nowrap", fontFamily: "Raisah, sans-serif", fontWeight: 500, lineHeight: 1, color: "#fff", textShadow: "0 0 24px rgba(147,197,253,0.55)" }}
                        >
                            {WORD.split("").map((c, i) => (
                                <span key={i} style={{ display: "inline-block" }}>{c}</span>
                            ))}
                        </div>
                    </div>

                    <div ref={balloonsRef} style={{ position: "absolute", top: "50%", width: 0, height: 0 }}>
                        {[[2, -1.02], [6, -0.06], [7, -0.06]].map(([digit, left]) => (
                            <div
                                key={digit}
                                style={{ position: "absolute", left: `${left}em`, top: "-0.76em", width: "1.08em", height: "1.51em", filter: "drop-shadow(0 0.1em 0.18em rgba(251,191,36,0.4))" }}
                            >
                                <Balloon digit={digit} uid={uid} />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {active &&
                createPortal(
                    <canvas ref={canvasRef} aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", pointerEvents: "none", zIndex: 60 }} />,
                    document.body
                )}
        </div>
    );
}