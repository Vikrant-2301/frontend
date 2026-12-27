'use client';
import React, { useEffect, useRef, useCallback, useMemo, useState } from 'react';

const DEFAULT_INNER_GRADIENT = 'linear-gradient(145deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)';

const ANIMATION_CONFIG = {
  INITIAL_DURATION: 1200,
  INITIAL_X_OFFSET: 70,
  INITIAL_Y_OFFSET: 60,
  DEVICE_BETA_OFFSET: 20,
  ENTER_TRANSITION_MS: 180
};

const clamp = (v, min = 0, max = 100) => Math.min(Math.max(v, min), max);
const round = (v, precision = 3) => parseFloat(v.toFixed(precision));
const adjust = (v, fMin, fMax, tMin, tMax) =>
  round(tMin + ((tMax - tMin) * (v - fMin)) / (fMax - fMin));

// Inject keyframes once
if (typeof document !== 'undefined' && !document.getElementById('pc-keyframes')) {
  const style = document.createElement('style');
  style.id = 'pc-keyframes';
  style.textContent = `
    @keyframes pc-holo-bg {
      0%   { background-position: 0 var(--background-y), 0 0, center; }
      100% { background-position: 0 var(--background-y), 90% 90%, center; }
    }
    @keyframes pc-holo-shine {
      0%   { opacity: 0; }
      25%  { opacity: 1; }
      75%  { opacity: 1; }
      100% { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

const ProfileCardComponent = ({
  avatarUrl,
  iconUrl = '/assets/ui/logo.png',
  innerGradient,
  behindGlowEnabled = true,
  behindGlowColor,
  behindGlowSize,
  className = '',
  enableTilt = true,
  enableMobileTilt = false,
  mobileTiltSensitivity = 5,
  miniAvatarUrl,
  name = 'Team Member',
  title = 'DiscoverArch',
  handle,
  status = 'Core',
  contactText = 'LinkedIn',
  showUserInfo = true,
  onContactClick
}) => {
  const wrapRef = useRef(null);
  const shellRef = useRef(null);
  const sectionRef = useRef(null);
  const enterTimerRef = useRef(null);
  const leaveRafRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgErrored, setImgErrored] = useState(false);
  const avatarImgRef = useRef(null);

  useEffect(() => {
    if (avatarImgRef.current?.complete && avatarImgRef.current?.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, [avatarUrl]);

  const tiltEngine = useMemo(() => {
    if (!enableTilt) return null;

    let rafId = null;
    let running = false;
    let lastTs = 0;
    let currentX = 0, currentY = 0, targetX = 0, targetY = 0;
    const DEFAULT_TAU = 0.14;
    const INITIAL_TAU = 0.6;
    let initialUntil = 0;

    const setVarsFromXY = (x, y) => {
      const shell = shellRef.current;
      const wrap = wrapRef.current;
      if (!shell || !wrap) return;
      const width = shell.clientWidth || 1;
      const height = shell.clientHeight || 1;
      const percentX = clamp((100 / width) * x);
      const percentY = clamp((100 / height) * y);
      const centerX = percentX - 50;
      const centerY = percentY - 50;
      const props = {
        '--pointer-x': `${percentX}%`,
        '--pointer-y': `${percentY}%`,
        '--background-x': `${adjust(percentX, 0, 100, 35, 65)}%`,
        '--background-y': `${adjust(percentY, 0, 100, 35, 65)}%`,
        '--pointer-from-center': `${clamp(Math.hypot(percentY - 50, percentX - 50) / 50, 0, 1)}`,
        '--pointer-from-top': `${percentY / 100}`,
        '--pointer-from-left': `${percentX / 100}`,
        '--rotate-x': `${round(-(centerX / 5))}deg`,
        '--rotate-y': `${round(centerY / 4)}deg`
      };
      for (const [k, v] of Object.entries(props)) wrap.style.setProperty(k, v);
    };

    const step = ts => {
      if (!running) return;
      if (lastTs === 0) lastTs = ts;
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;
      const tau = ts < initialUntil ? INITIAL_TAU : DEFAULT_TAU;
      const k = 1 - Math.exp(-dt / tau);
      currentX += (targetX - currentX) * k;
      currentY += (targetY - currentY) * k;
      setVarsFromXY(currentX, currentY);
      const stillFar = Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05;
      if (stillFar || document.hasFocus()) {
        rafId = requestAnimationFrame(step);
      } else {
        running = false; lastTs = 0;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      }
    };

    const start = () => { if (running) return; running = true; lastTs = 0; rafId = requestAnimationFrame(step); };

    return {
      setImmediate(x, y) { currentX = x; currentY = y; setVarsFromXY(x, y); },
      setTarget(x, y) { targetX = x; targetY = y; start(); },
      toCenter() {
        const shell = shellRef.current;
        if (!shell) return;
        this.setTarget(shell.clientWidth / 2, shell.clientHeight / 2);
      },
      beginInitial(ms) { initialUntil = performance.now() + ms; start(); },
      getCurrent() { return { x: currentX, y: currentY, tx: targetX, ty: targetY }; },
      cancel() {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null; running = false; lastTs = 0;
      }
    };
  }, [enableTilt]);

  const getOffsets = (evt, el) => {
    const rect = el.getBoundingClientRect();
    return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
  };

  const handlePointerMove = useCallback(event => {
    const shell = shellRef.current;
    if (!shell || !tiltEngine) return;
    const { x, y } = getOffsets(event, shell);
    tiltEngine.setTarget(x, y);
  }, [tiltEngine]);

  const handlePointerEnter = useCallback(event => {
    const shell = shellRef.current;
    if (!shell || !tiltEngine) return;
    setIsHovered(true);
    shell.classList.add('active', 'entering');
    if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
    enterTimerRef.current = window.setTimeout(() => shell.classList.remove('entering'), ANIMATION_CONFIG.ENTER_TRANSITION_MS);
    const { x, y } = getOffsets(event, shell);
    tiltEngine.setTarget(x, y);
    // Enable tilt on section
    if (sectionRef.current) {
      sectionRef.current.style.transition = 'none';
      sectionRef.current.style.transform = 'translateZ(0) rotateX(var(--rotate-y)) rotateY(var(--rotate-x))';
    }
  }, [tiltEngine]);

  const handlePointerLeave = useCallback(() => {
    const shell = shellRef.current;
    if (!shell || !tiltEngine) return;
    setIsHovered(false);
    tiltEngine.toCenter();
    if (sectionRef.current) {
      sectionRef.current.style.transition = 'transform 1s ease';
      sectionRef.current.style.transform = 'translateZ(0) rotateX(0deg) rotateY(0deg)';
    }
    const checkSettle = () => {
      const { x, y, tx, ty } = tiltEngine.getCurrent();
      const settled = Math.hypot(tx - x, ty - y) < 0.6;
      if (settled) { shell.classList.remove('active'); leaveRafRef.current = null; }
      else leaveRafRef.current = requestAnimationFrame(checkSettle);
    };
    if (leaveRafRef.current) cancelAnimationFrame(leaveRafRef.current);
    leaveRafRef.current = requestAnimationFrame(checkSettle);
  }, [tiltEngine]);

  const handleDeviceOrientation = useCallback(event => {
    const shell = shellRef.current;
    if (!shell || !tiltEngine) return;
    const { beta, gamma } = event;
    if (beta == null || gamma == null) return;
    const centerX = shell.clientWidth / 2;
    const centerY = shell.clientHeight / 2;
    const x = clamp(centerX + gamma * mobileTiltSensitivity, 0, shell.clientWidth);
    const y = clamp(centerY + (beta - ANIMATION_CONFIG.DEVICE_BETA_OFFSET) * mobileTiltSensitivity, 0, shell.clientHeight);
    tiltEngine.setTarget(x, y);
  }, [tiltEngine, mobileTiltSensitivity]);

  useEffect(() => {
    if (!enableTilt || !tiltEngine) return;
    const shell = shellRef.current;
    if (!shell) return;

    shell.addEventListener('pointerenter', handlePointerEnter);
    shell.addEventListener('pointermove', handlePointerMove);
    shell.addEventListener('pointerleave', handlePointerLeave);

    const handleClick = () => {
      if (!enableMobileTilt || location.protocol !== 'https:') return;
      const anyMotion = window.DeviceMotionEvent;
      if (anyMotion && typeof anyMotion.requestPermission === 'function') {
        anyMotion.requestPermission().then(state => {
          if (state === 'granted') window.addEventListener('deviceorientation', handleDeviceOrientation);
        }).catch(console.error);
      } else {
        window.addEventListener('deviceorientation', handleDeviceOrientation);
      }
    };
    shell.addEventListener('click', handleClick);

    const initialX = (shell.clientWidth || 0) - ANIMATION_CONFIG.INITIAL_X_OFFSET;
    tiltEngine.setImmediate(initialX, ANIMATION_CONFIG.INITIAL_Y_OFFSET);
    tiltEngine.toCenter();
    tiltEngine.beginInitial(ANIMATION_CONFIG.INITIAL_DURATION);

    return () => {
      shell.removeEventListener('pointerenter', handlePointerEnter);
      shell.removeEventListener('pointermove', handlePointerMove);
      shell.removeEventListener('pointerleave', handlePointerLeave);
      shell.removeEventListener('click', handleClick);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
      if (leaveRafRef.current) cancelAnimationFrame(leaveRafRef.current);
      tiltEngine.cancel();
      shell.classList.remove('entering');
    };
  }, [enableTilt, enableMobileTilt, tiltEngine, handlePointerMove, handlePointerEnter, handlePointerLeave, handleDeviceOrientation]);

  const cardRadius = '24px';
  const displayHandle = handle || name.replace(/\s+/g, '').toLowerCase();

  const cardStyle = useMemo(() => ({
    '--icon': iconUrl ? `url(${iconUrl})` : 'none',
    '--inner-gradient': innerGradient ?? DEFAULT_INNER_GRADIENT,
    '--behind-glow-color': behindGlowColor ?? 'rgba(99, 102, 241, 0.6)',
    '--behind-glow-size': behindGlowSize ?? '60%',
    '--pointer-x': '50%',
    '--pointer-y': '50%',
    '--pointer-from-center': '0',
    '--pointer-from-top': '0.5',
    '--pointer-from-left': '0.5',
    '--rotate-x': '0deg',
    '--rotate-y': '0deg',
    '--background-x': '50%',
    '--background-y': '50%',
    '--card-radius': cardRadius,
    '--sunpillar-1': 'hsl(2, 100%, 73%)',
    '--sunpillar-2': 'hsl(53, 100%, 69%)',
    '--sunpillar-3': 'hsl(93, 100%, 69%)',
    '--sunpillar-4': 'hsl(176, 100%, 76%)',
    '--sunpillar-5': 'hsl(228, 100%, 74%)',
    '--sunpillar-6': 'hsl(283, 100%, 73%)',
    '--sunpillar-clr-1': 'var(--sunpillar-1)',
    '--sunpillar-clr-2': 'var(--sunpillar-2)',
    '--sunpillar-clr-3': 'var(--sunpillar-3)',
    '--sunpillar-clr-4': 'var(--sunpillar-4)',
    '--sunpillar-clr-5': 'var(--sunpillar-5)',
    '--sunpillar-clr-6': 'var(--sunpillar-6)'
  }), [iconUrl, innerGradient, behindGlowColor, behindGlowSize, cardRadius]);

  const handleContactClick = useCallback(() => { onContactClick?.(); }, [onContactClick]);


  // Glare - pointer light on hover
  const glareStyle = {
    position: 'absolute',
    inset: 0,
    borderRadius: cardRadius,
    zIndex: 5,
    pointerEvents: 'none',
    opacity: isHovered ? 0.5 : 0,
    transition: 'opacity 0.4s ease',
    backgroundImage: `radial-gradient(farthest-corner circle at var(--pointer-x) var(--pointer-y), hsl(248, 25%, 80%) 12%, hsla(207, 40%, 30%, 0.5) 90%)`,
    mixBlendMode: 'overlay',
    filter: 'brightness(0.8) contrast(1.2)'
  };



  return (
    <div
      ref={wrapRef}
      className={`relative ${className}`.trim()}
      style={{ perspective: '600px', ...cardStyle }}
    >
      {/* Behind glow */}
      {behindGlowEnabled && (
        <div
          className="absolute pointer-events-none"
          style={{
            inset: '-20px',
            background: `radial-gradient(circle at var(--pointer-x) var(--pointer-y), var(--behind-glow-color) 0%, transparent var(--behind-glow-size))`,
            filter: 'blur(40px)',
            opacity: isHovered ? 0.8 : 0,
            transition: 'opacity 0.4s ease',
            zIndex: 0
          }}
        />
      )}

      <div ref={shellRef} className="relative" style={{ zIndex: 1 }}>
        <section
          ref={sectionRef}
          style={{
            width: '100%',
            aspectRatio: '2 / 3',
            borderRadius: cardRadius,
            overflow: 'hidden',
            position: 'relative',
            boxShadow: isHovered
              ? 'rgba(0,0,0,0.6) 0 20px 40px -10px, rgba(99,102,241,0.3) 0 0 30px -5px'
              : 'rgba(0,0,0,0.4) 0 8px 24px -4px',
            transition: 'transform 1s ease, box-shadow 0.4s ease',
            transform: 'translateZ(0) rotateX(0deg) rotateY(0deg)',
            background: '#0a0a0a',
            cursor: 'pointer'
          }}
        >
          {/* Skeleton shimmer while avatar loads */}
          {avatarUrl && !imgLoaded && !imgErrored && (
            <div
              aria-hidden="true"
              className="animate-pulse"
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: cardRadius,
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
                zIndex: 1
              }}
            />
          )}

          {/* Full-cover avatar photo */}
          {avatarUrl && !imgErrored && (
            <img
              ref={avatarImgRef}
              src={avatarUrl}
              alt={`${name} profile photo`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgErrored(true)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                borderRadius: cardRadius,
                opacity: imgLoaded ? 1 : 0,
                transform: isHovered
                  ? `translateX(calc((var(--pointer-from-left) - 0.5) * 8px)) translateY(calc((var(--pointer-from-top) - 0.5) * 4px))`
                  : 'none',
                transition: isHovered ? 'opacity 0.45s ease' : 'transform 0.5s ease, opacity 0.45s ease',
                zIndex: 1
              }}
            />
          )}

          {/* Dark gradient overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.05) 60%, rgba(0,0,0,0.7) 100%)',
              zIndex: 2,
              borderRadius: cardRadius,
              pointerEvents: 'none'
            }}
          />



          {/* Glare layer */}
          <div style={glareStyle} />

          {/* Name + title at TOP */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              padding: '20px 20px 0',
              zIndex: 6,
              pointerEvents: 'none',
              transform: isHovered
                ? 'translate3d(calc((var(--pointer-from-left) - 0.5) * -6px), calc((var(--pointer-from-top) - 0.5) * -6px), 0)'
                : 'none',
              transition: isHovered ? 'none' : 'transform 0.5s ease'
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: '0.95rem',
                fontWeight: 500,
                lineHeight: 1.3,
                color: 'rgba(255,255,255,0.95)',
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
                letterSpacing: '0.01em'
              }}
            >
              {name}
            </h3>
          </div>

        </section>

        {/* LinkedIn icon — OUTSIDE section so overflow:hidden doesn't block clicks */}
        {onContactClick && (
          <a
            href="#"
            onClick={e => { e.preventDefault(); handleContactClick(); }}
            aria-label={`LinkedIn – ${name}`}
            title="View LinkedIn"
            style={{
              position: 'absolute',
              bottom: 16,
              right: 16,
              zIndex: 30,
              width: 38,
              height: 38,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.22)',
              borderRadius: '50%',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              color: 'rgba(255,255,255,0.9)',
              textDecoration: 'none',
              pointerEvents: 'auto'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(10,102,194,0.65)';
              e.currentTarget.style.borderColor = 'rgba(10,102,194,0.9)';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        )}
      </div>
    </div>
  );
};

const ProfileCard = React.memo(ProfileCardComponent);
export default ProfileCard;
