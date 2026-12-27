'use client'

/**
 * Lens Wordmark: a giant wordmark cropped at its baseline, sharp at the top and blurring into a mist towards the bottom
 * edge. Under the pointer a soft lens turns the letters into glass outlines, and three construction boxes snap to a hidden
 * lattice round it, joined by a drifting triangle. Themed with shadcn tokens by default; every colour is a prop.
 */

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { cn } from '@/lib/utils'
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform
} from 'motion/react'

// The lattice's cells keep this size against the box: 92 × 74 px round a 62 px box
const CELL_W_RATIO = 92 / 62
const CELL_H_RATIO = 74 / 62

// The letters are laid out at this size in the SVG's own units; the SVG then scales to the width
const FONT_SIZE = 200

const NO_FONT = {}
const NO_LABEL_FONT = {}
const NO_KERNING = {}

const tint = (token, amount) => `color-mix(in oklab, var(${token}) ${amount}%, transparent)`

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

const subscribeReducedMotion = onChange => {
  const list = window.matchMedia(REDUCED_MOTION)

  list.addEventListener('change', onChange)

  return () => list.removeEventListener('change', onChange)
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches

// False on the server and during hydration, so the markup always matches
const getServerReducedMotion = () => false

// A family name as CSS, with a fallback; a full stack is used as it is
const familyOf = (family, fallback) => {
  const name = family?.trim()

  if (!name) return fallback

  return name.includes(',') ? name : `'${name.replace(/['"]/g, '')}', ${fallback}`
}

// The word split where a kerning pair opens up, each part with its extra space in the SVG's units
const partsOf = (text, kerning) => {
  const parts = [{ chars: text[0] ?? '', dx: 0 }]

  for (let i = 1; i < text.length; i++) {
    const dx = (kerning[text.slice(i - 1, i + 1)] ?? 0) * FONT_SIZE

    if (dx) parts.push({ chars: text[i], dx })
    else parts[parts.length - 1].chars += text[i]
  }

  return parts
}

const Letters = ({ parts }) => (
  <>
    {parts.map((part, i) => (
      <tspan key={i} dx={part.dx || undefined}>
        {part.chars}
      </tspan>
    ))}
  </>
)

const centreX = (mark, grid) => (mark.col + 0.5) * grid.w
const centreY = (mark, grid) => (mark.row + 0.5) * grid.h

// Each box drifts on its own slow loop once placed, so the finished triangle seems to hover; still when motion is reduced
const driftX = (time, id, still, drift) =>
  still ? 0 : Math.sin(time * 0.0008 + id * 1.7) * drift * (5 / 6)

const driftY = (time, id, still, drift) =>
  still ? 0 : Math.cos(time * 0.00065 + id * 2.21) * drift

// Twice the area of the triangle three marks make; near zero means they sit in a line
const spread = (marks, grid) => {
  if (marks.length < 3) return Infinity

  const [p, q, r] = marks
  const x = mark => centreX(mark, grid)
  const y = mark => centreY(mark, grid)

  return Math.abs((x(q) - x(p)) * (y(r) - y(p)) - (x(r) - x(p)) * (y(q) - y(p)))
}

// One construction box with its coordinates, hovering round its lattice cell
const FloatBox = ({
  mark,
  grid,
  time,
  still,
  drift,
  width,
  height,
  boxColor,
  labelColor,
  showLabels
}) => {
  const x = useTransform(time, t => driftX(t, mark.id, still, drift))
  const y = useTransform(time, t => driftY(t, mark.id, still, drift))

  const cx = centreX(mark, grid)
  const cy = centreY(mark, grid)
  const half = grid.box / 2

  return (
    <m.g
      style={{ x, y }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: still ? 0 : 0.35 } }}
      transition={{ duration: still ? 0 : 0.12 }}
    >
      <rect
        x={cx - half}
        y={cy - half}
        width={grid.box}
        height={grid.box}
        fill='none'
        strokeWidth={1}
        style={{ stroke: boxColor }}
      />
      {showLabels && (
        <text x={cx - half + 6} y={cy + half - 8} fontSize={10.5} letterSpacing='0.04em' style={{ fill: labelColor }}>
          {Math.round((cx / Math.max(1, width)) * 100)}, {Math.round((cy / Math.max(1, height)) * 100)}
        </text>
      )}
    </m.g>
  )
}

// An edge of the triangle, its ends riding along with the two boxes it joins
const FloatLine = ({ from, to, grid, time, still, drift, lineColor, lineWidth }) => {
  const x1 = useTransform(time, t => centreX(from, grid) + driftX(t, from.id, still, drift))
  const y1 = useTransform(time, t => centreY(from, grid) + driftY(t, from.id, still, drift))
  const x2 = useTransform(time, t => centreX(to, grid) + driftX(t, to.id, still, drift))
  const y2 = useTransform(time, t => centreY(to, grid) + driftY(t, to.id, still, drift))

  return (
    <m.line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      strokeWidth={lineWidth}
      style={{ stroke: lineColor }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: still ? 0 : 0.18 }}
    />
  )
}

export function LensWordmark({
  text,
  label,
  backgroundColor = 'var(--color-background, #02091a)',
  color = 'var(--color-foreground, #f8fafc)',
  midColor = tint('--color-foreground', 85),
  bottomColor = tint('--color-primary', 55),
  outlineColor = tint('--color-foreground', 85),
  glassColor = tint('--color-foreground', 8),
  glowColor = tint('--color-foreground', 24),
  boxColor = tint('--color-foreground', 50),
  labelColor = 'var(--color-muted-foreground, #94a3b8)',
  lineColor = 'var(--color-primary, #3b82f6)',
  font = NO_FONT,
  labelFont = NO_LABEL_FONT,
  kerning = NO_KERNING,
  lensSize = 100,
  blur = 0.45,
  mist = 70,
  mistColor,
  align = 'bottom',
  inset = 0,
  outlineWidth = 1.5,
  lensSoftness = 65,
  showGuides = true,
  showLabels = true,
  boxSize = 62,
  lineWidth = 1.25,
  drift = 6,
  reducedMotion,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  className,
  style,
  ...props
}) {
  // States
  const [box, setBox] = useState(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [marks, setMarks] = useState([])

  // Refs
  const wrapRef = useRef(null)
  const svgRef = useRef(null)
  const textRef = useRef(null)
  const cellRef = useRef(null)
  const marksRef = useRef([])
  const idRef = useRef(0)

  // The wordmark's screen geometry, read once after it may have changed (resize, scroll) rather than on every move
  const geometryRef = useRef(null)

  // Hooks
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const systemStill = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getServerReducedMotion)
  const still = reducedMotion ?? systemStill
  const time = useMotionValue(0)
  const lensX = useMotionValue(0)
  const lensY = useMotionValue(0)
  const reach = useMotionValue(0)
  const lensR = useSpring(reach, { stiffness: still ? 1000 : 120, damping: still ? 100 : 22 })
  const smoothX = useSpring(lensX, { stiffness: still ? 1000 : 260, damping: 30 })
  const smoothY = useSpring(lensY, { stiffness: still ? 1000 : 260, damping: 30 })
  const overlayOpacity = useTransform(lensR, v => Math.min(1, v / 60))

  // The share of the lens's radius that stays fully open; the rest fades out towards the rim
  const core = 1 - Math.min(100, Math.max(0, lensSoftness)) / 100

  // The same lens in pixels, for the CSS mask that opens a soft hole in the solid letters
  const holeX = useTransform(smoothX, v => (box ? (v - box.x) * (size.width / box.w) : 0))
  const holeY = useTransform(smoothY, v => (box ? (v - box.y) * (size.width / box.w) : 0))
  const holeR = useTransform(lensR, v => (box ? v * (size.width / box.w) : 0))
  const holeInner = useTransform(holeR, v => v * core)
  const holeMask = useMotionTemplate`radial-gradient(circle at ${holeX}px ${holeY}px, transparent ${holeInner}px, black ${holeR}px)`

  // Down the letters the sharp fill hands over to the blurred one across the lower half of what shows
  const shown = box ? (box.h / box.full) * 100 : 85
  const sharpMask = useMotionTemplate`${holeMask}, linear-gradient(180deg, black ${shown * 0.45}%, transparent ${shown * 0.95}%)`
  const mistMask = useMotionTemplate`${holeMask}, linear-gradient(180deg, transparent ${shown * 0.4}%, black ${shown * 0.8}%)`

  // Vars
  const family = familyOf(font.fontFamily, 'var(--font-sans, system-ui), system-ui, sans-serif')
  const weight = font.fontWeight ?? 500
  const letterSpacing = font.letterSpacing ?? 0
  const kerningKey = JSON.stringify(kerning)
  const parts = partsOf(text, kerning)
  const boxPx = Math.max(8, boxSize)
  const grid = { w: boxPx * CELL_W_RATIO, h: boxPx * CELL_H_RATIO, box: boxPx }
  const cols = Math.max(1, Math.floor(size.width / grid.w))
  const rows = Math.max(1, Math.floor(size.height / grid.h))

  const type = {
    x: 0,
    y: 0,
    fontSize: FONT_SIZE,
    style: { fontFamily: family, fontWeight: weight, letterSpacing }
  }

  // Measures the letters once the font has loaded; the root then crops them at the baseline
  useEffect(() => {
    const measure = () => {
      const node = textRef.current
      const bb = node?.getBBox()

      if (!node || !bb || !bb.width) return

      // The text box starts at the font's ascent, well above the capitals; the tops of the letters are the real top.
      // The computed family resolves theme variables, which a canvas font string cannot read.
      const ctx = document.createElement('canvas').getContext('2d')

      if (ctx) ctx.font = `${weight} ${FONT_SIZE}px ${getComputedStyle(node).fontFamily}`

      const ink = ctx?.measureText(text).actualBoundingBoxAscent
      const top = ink ? Math.min(-bb.y, ink + 4) : -bb.y

      // A glyph whose ink overhangs its advance widens the frame
      let left = bb.x
      let right = bb.x + bb.width
      const count = node.getNumberOfChars()

      if (ctx && count) {
        left = Math.min(left, node.getExtentOfChar(0).x - ctx.measureText(text[0]).actualBoundingBoxLeft)
        right = Math.max(
          right,
          node.getExtentOfChar(count - 1).x + ctx.measureText(text[text.length - 1]).actualBoundingBoxRight
        )
      }

      const next = { x: left, y: -top, w: right - left, h: top, full: top + bb.y + bb.height }

      setBox(prev =>
        prev && prev.x === next.x && prev.y === next.y && prev.w === next.w && prev.full === next.full ? prev : next
      )
    }

    measure()

    const fonts = document.fonts
    let alive = true

    fonts?.ready.then(() => alive && measure())
    fonts?.addEventListener('loadingdone', measure)

    return () => {
      alive = false
      fonts?.removeEventListener('loadingdone', measure)
    }
  }, [text, family, weight, letterSpacing, kerningKey])

  useEffect(() => {
    const wrap = wrapRef.current

    if (!wrap) return

    const observer = new ResizeObserver(([entry]) =>
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height })
    )

    observer.observe(wrap)

    return () => observer.disconnect()
  }, [])

  // Any resize, scroll or change of the word's box can move it on screen: measure again on the next move
  useEffect(() => {
    geometryRef.current = null

    const resetGeometry = () => (geometryRef.current = null)

    window.addEventListener('resize', resetGeometry, { passive: true })
    window.addEventListener('scroll', resetGeometry, { passive: true, capture: true })

    return () => {
      window.removeEventListener('resize', resetGeometry)
      window.removeEventListener('scroll', resetGeometry, { capture: true })
    }
  }, [size, box])

  // The boxes' drift runs only while they are on screen, i.e. while the pointer is over the word
  useEffect(() => {
    if (still || !drift || !marks.length) return

    let frame = requestAnimationFrame(function tick(now) {
      time.set(now)
      frame = requestAnimationFrame(tick)
    })

    return () => cancelAnimationFrame(frame)
  }, [still, drift, marks.length, time])

  // A free cell near the pointer that keeps the three boxes in a real triangle
  const pickCell = (keep, col, row) => {
    const free = []

    for (let dc = -1; dc <= 1; dc++) {
      for (let dr = -1; dr <= 1; dr++) {
        const c = col + dc
        const r = row + dr

        if (c < 0 || r < 0 || c >= cols || r >= rows) continue
        if (keep.some(mark => mark.col === c && mark.row === r)) continue
        free.push({ col: c, row: r })
      }
    }

    for (let attempt = 0; attempt < 10 && free.length; attempt++) {
      const cell = free[Math.floor(Math.random() * free.length)]
      const next = { id: (idRef.current += 1), ...cell }

      if (keep.length < 2 || spread([...keep, next], grid) > grid.w * grid.h * 0.9) return next
    }

    return free.length ? { id: (idRef.current += 1), ...free[0] } : null
  }

  const handleMove = event => {
    onPointerMove?.(event)

    if (!box) return

    if (!geometryRef.current) {
      const ctm = svgRef.current?.getScreenCTM()
      const bounds = wrapRef.current?.getBoundingClientRect()

      if (!ctm || !bounds) return

      geometryRef.current = { inverse: ctm.inverse(), left: bounds.left, top: bounds.top }
    }

    const { inverse, left, top } = geometryRef.current

    // Pointer in the wordmark's own units for the lens
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(inverse)

    lensX.set(point.x)
    lensY.set(point.y)
    reach.set(box.h * (lensSize / 100))

    if (!showGuides) return

    // The boxes only change when the pointer crosses into another cell of the lattice
    const col = Math.min(cols - 1, Math.max(0, Math.floor((event.clientX - left) / grid.w)))
    const row = Math.min(rows - 1, Math.max(0, Math.floor((event.clientY - top) / grid.h)))
    const cell = `${col}:${row}`

    if (cell === cellRef.current) return

    cellRef.current = cell

    // Only boxes still next to the pointer stay; once all three are placed, the farthest one moves
    const current = marksRef.current
    const distance = mark => Math.max(Math.abs(mark.col - col), Math.abs(mark.row - row))
    const near = current.filter(mark => distance(mark) <= 1).sort((a, b) => distance(a) - distance(b))
    const next = near.slice(0, current.length < 3 ? 3 : 2)

    while (next.length < 3) {
      const mark = pickCell(next, col, row)

      if (!mark) break
      next.push(mark)
    }

    marksRef.current = next
    setMarks(next)
  }

  const reset = () => {
    reach.set(0)
    cellRef.current = null
    marksRef.current = []
    setMarks([])
  }

  // The SVG always holds whole letters; the crop is the root's height (masked text cut by a viewBox edge stops rendering in Chrome)
  const viewBox = box ? `${box.x} ${box.y} ${box.w} ${box.full}` : '0 -200 1000 260'
  const ratio = box ? box.w / box.h : 1000 / 170
  const shownMarks = showGuides ? marks : []

  const pairs =
    shownMarks.length > 1 ? shownMarks.map((mark, i) => [mark, shownMarks[(i + 1) % shownMarks.length]]) : []

  const visiblePairs = shownMarks.length === 2 ? pairs.slice(0, 1) : pairs

  return (
    <LazyMotion features={domAnimation}>
      {/* Fills its container, with the wordmark on its bottom edge (or as aligned) */}
      <div
        role='img'
        aria-label={label ?? text}
        data-slot='lens-wordmark'
        {...props}
        className={cn(
          'flex size-full flex-col overflow-hidden',
          align === 'top' ? 'justify-start' : align === 'center' ? 'justify-center' : 'justify-end',
          className
        )}
        style={{ backgroundColor, paddingInline: inset ? `${inset}%` : undefined, ...style }}
      >
        <div
          ref={wrapRef}
          aria-hidden='true'
          data-slot='lens-wordmark-stage'
          onPointerMove={handleMove}
          onPointerLeave={event => {
            reset()
            onPointerLeave?.(event)
          }}
          onPointerCancel={event => {
            reset()
            onPointerCancel?.(event)
          }}
          className='@container relative w-full shrink-0 touch-pan-y overflow-hidden select-none'
          style={{ aspectRatio: ratio, containerType: 'inline-size' }}
        >
          {/* Solid letters. CSS masks open the soft lens hole and fade them out towards the bottom edge */}
          <m.svg
            viewBox={viewBox}
            preserveAspectRatio='xMidYMin meet'
            className='block h-auto w-full'
            style={{
              maskImage: sharpMask,
              WebkitMaskImage: sharpMask,
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in'
            }}
          >
            <defs>
              <linearGradient id={`${uid}-fill`} x1='0' y1='0' x2='0' y2='1'>
                <stop offset='0.12' style={{ stopColor: color }} />
                <stop offset='0.5' style={{ stopColor: midColor }} />
                <stop offset='0.78' style={{ stopColor: bottomColor }} />
              </linearGradient>
            </defs>
            <text ref={textRef} {...type} fill={`url(#${uid}-fill)`}>
              <Letters parts={parts} />
            </text>
          </m.svg>

          {/* The same letters blurred, showing through where the sharp ones fade out */}
          <m.svg
            viewBox={viewBox}
            preserveAspectRatio='xMidYMin meet'
            className='pointer-events-none absolute top-0 left-0 block h-auto w-full'
            style={{
              filter: `blur(${blur}cqw)`,
              maskImage: mistMask,
              WebkitMaskImage: mistMask,
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in'
            }}
          >
            <text {...type} fill={`url(#${uid}-fill)`}>
              <Letters parts={parts} />
            </text>
          </m.svg>

          {/* The same letters as glass, drawn on top and seen only through the lens */}
          <svg
            ref={svgRef}
            viewBox={viewBox}
            preserveAspectRatio='xMidYMin meet'
            className='pointer-events-none absolute top-0 left-0 block h-auto w-full overflow-visible'
          >
            <defs>
              <linearGradient id={`${uid}-ghost`} x1='0' y1='0' x2='0' y2='1'>
                <stop offset='0.1' style={{ stopColor: glassColor }} />
                <stop offset='0.8' style={{ stopColor: glassColor, stopOpacity: 0 }} />
              </linearGradient>

              {/* Soft-edged lens: fully open in the middle, fading out towards its rim */}
              <radialGradient id={`${uid}-glass`}>
                <stop offset={core} stopColor='white' />
                <stop offset='1' stopColor='white' stopOpacity='0' />
              </radialGradient>
              {/* Mask regions stay modest: a region thousands of px wide once scaled up is silently dropped by the browser */}
              <mask id={`${uid}-lens`} maskUnits='userSpaceOnUse' x='-500' y='-1000' width='4000' height='2000'>
                <m.circle cx={smoothX} cy={smoothY} r={lensR} fill={`url(#${uid}-glass)`} />
              </mask>

              {/* Inner glow along each letter's edge, kept inside the letter */}
              <clipPath id={`${uid}-shape`}>
                <text {...type}>
                  <Letters parts={parts} />
                </text>
              </clipPath>
              <filter id={`${uid}-soft`} x='-5%' y='-5%' width='110%' height='110%'>
                <feGaussianBlur stdDeviation='7' />
              </filter>
            </defs>

            {/* A faint fill, a soft inner edge and a solid outline */}
            <g mask={`url(#${uid}-lens)`}>
              <text {...type} fill={`url(#${uid}-ghost)`}>
                <Letters parts={parts} />
              </text>
              <g clipPath={`url(#${uid}-shape)`}>
                <text
                  {...type}
                  fill='none'
                  strokeWidth={18}
                  filter={`url(#${uid}-soft)`}
                  style={{ ...type.style, stroke: glowColor }}
                >
                  <Letters parts={parts} />
                </text>
              </g>
              <text
                {...type}
                fill='none'
                strokeWidth={outlineWidth}
                strokeLinejoin='round'
                vectorEffect='non-scaling-stroke'
                style={{ ...type.style, stroke: outlineColor }}
              >
                <Letters parts={parts} />
              </text>
            </g>
          </svg>

          {/* Construction boxes on their lattice, joined by a triangle, in pixels over the wordmark */}
          <m.svg
            className='pointer-events-none absolute inset-0 size-full overflow-visible'
            style={{ opacity: overlayOpacity }}
          >
            <AnimatePresence>
              {visiblePairs.map(([from, to]) => (
                <FloatLine
                  key={`${from.id}-${to.id}`}
                  from={from}
                  to={to}
                  grid={grid}
                  time={time}
                  still={still}
                  drift={drift}
                  lineColor={lineColor}
                  lineWidth={lineWidth}
                />
              ))}
            </AnimatePresence>
            {/* The coordinates' font sits on a plain group: motion keeps the first font a motion element's style gives it */}
            <g
              style={{
                fontFamily: familyOf(labelFont.fontFamily, 'var(--font-mono, ui-monospace), ui-monospace, monospace'),
                fontWeight: labelFont.fontWeight ?? 400
              }}
            >
              <AnimatePresence>
                {shownMarks.map(mark => (
                  <FloatBox
                    key={mark.id}
                    mark={mark}
                    grid={grid}
                    time={time}
                    still={still}
                    drift={drift}
                    width={size.width}
                    height={size.height}
                    boxColor={boxColor}
                    labelColor={labelColor}
                    showLabels={showLabels}
                  />
                ))}
              </AnimatePresence>
            </g>
          </m.svg>

          {/* A soft mist of the background rising from the bottom edge, that the blurring letters sink into */}
          <div
            className='pointer-events-none absolute inset-x-0 bottom-0 h-[45%]'
            style={{
              backgroundImage: `linear-gradient(to top, color-mix(in srgb, ${mistColor ?? backgroundColor} ${mist}%, transparent), transparent)`
            }}
          />
        </div>
      </div>
    </LazyMotion>
  )
}

export default LensWordmark
