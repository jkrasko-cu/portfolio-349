"use client";
// ---------------------------------------------------------------------------
// <WaterGrid> is a gray pixel grid with lime "water" inside it. When the
// visitor scrolls, gravity points in the scroll direction and the water pours
// that way, flowing around black obstacle blocks. When they stop scrolling,
// the water settles for a moment and then everything holds still.
//
// How it works (a tiny "falling sand" cellular automaton):
//   - The shape comes from a coarse map, using the same legend as PixelCluster:
//       g = container (empty grid)   L = container, starts full of water
//       # = solid obstacle           . = nothing (gives irregular shapes)
//   - Each coarse cell is split into FINE×FINE small cells. Every small cell
//     is either empty or water.
//   - One simulation "step": each water cell tries to move
//       1. straight in the gravity direction,
//       2. else diagonally,
//       3. else sideways (this is what makes it spread like water, not sand).
//   - Scrolling adds steps in proportion to how far you scrolled.
//
// [React] Why a <canvas> and not <div>s? A grid like this has hundreds of
// cells changing many times a second. Rendering each one as a React element
// would make React diff hundreds of nodes per frame. Instead, React renders
// ONE <canvas>, and we draw on it directly inside an effect. The simulation
// state lives in plain variables inside the effect, NOT in useState, because
// changing it must not trigger React re-renders.
//
// [Design: Attention] Motion only happens while the visitor scrolls (plus a
// brief settle). With "reduce motion" on, it draws once and never moves.
// ---------------------------------------------------------------------------

import { useEffect, useRef } from "react";

const FINE = 5; // small cells per coarse cell, per side
const PX = 8; // size of one small cell in CSS pixels

const EMPTY = 0;
const WATER = 1;

type Props = {
  map: string[];
  /** Which direction the water starts settled toward. */
  startAt?: "top" | "bottom";
};

export default function WaterGrid({ map, startAt = "top" }: Props) {
  // [React] useRef gives us a handle to the real <canvas> DOM element.
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const W = Math.max(...map.map((r) => r.length)) * FINE;
  const H = map.length * FINE;
  // [React] Effects compare dependencies with ===. A new array with the same
  // contents counts as "changed", so we depend on a string version instead.
  const mapKey = map.join("\n");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // ---------- build the grid from the coarse map ----------
    const rows = mapKey.split("\n");
    const kind = (x: number, y: number) =>
      rows[Math.floor(y / FINE)]?.[Math.floor(x / FINE)] ?? ".";
    const isContainer = new Uint8Array(W * H);
    const cells = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const k = kind(x, y);
        if (k === "g" || k === "L") isContainer[y * W + x] = 1;
        if (k === "L") cells[y * W + x] = WATER;
      }
    }

    const open = (x: number, y: number) =>
      x >= 0 && x < W && y >= 0 && y < H &&
      isContainer[y * W + x] === 1 && cells[y * W + x] === EMPTY;

    // ---------- one simulation step; returns how many cells moved ----------
    const moved = new Uint8Array(W * H);
    function step(g: 1 | -1): number {
      moved.fill(0);
      let count = 0;
      // Process rows starting from the side the water is falling toward,
      // so each cell moves at most once per step.
      for (let i = 0; i < H; i++) {
        const y = g === 1 ? H - 1 - i : i;
        // Alternate the horizontal scan direction to avoid a left/right bias.
        const ltr = Math.random() < 0.5;
        for (let j = 0; j < W; j++) {
          const x = ltr ? j : W - 1 - j;
          const idx = y * W + x;
          if (cells[idx] !== WATER || moved[idx]) continue;

          const d = Math.random() < 0.5 ? 1 : -1;
          const options: [number, number][] = [
            [x, y + g], // straight
            [x + d, y + g], // diagonal
            [x - d, y + g],
            [x + d, y], // sideways
            [x - d, y],
          ];
          for (const [nx, ny] of options) {
            if (open(nx, ny)) {
              cells[idx] = EMPTY;
              cells[ny * W + nx] = WATER;
              moved[ny * W + nx] = 1;
              count++;
              break;
            }
          }
        }
      }
      return count;
    }

    // ---------- drawing ----------
    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * PX * dpr;
    canvas.height = H * PX * dpr;
    ctx.scale(dpr, dpr);

    // Read the colors from the CSS tokens so the canvas follows the theme.
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--ink").trim() || "#0d0d0d";
    const lime = css.getPropertyValue("--lime").trim() || "#b7f04a";
    const gray = "#cfcfcf";
    const line = "rgba(0,0,0,0.16)";

    function draw() {
      ctx!.clearRect(0, 0, W * PX, H * PX);
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const k = kind(x, y);
          if (k === ".") continue;
          if (k === "#") {
            ctx!.fillStyle = ink;
            ctx!.fillRect(x * PX, y * PX, PX, PX);
            continue;
          }
          ctx!.fillStyle = cells[y * W + x] === WATER ? lime : gray;
          ctx!.fillRect(x * PX, y * PX, PX, PX);
          // 1px grid line on the top and left edge of each cell
          ctx!.fillStyle = line;
          ctx!.fillRect(x * PX, y * PX, PX, 1);
          ctx!.fillRect(x * PX, y * PX, 1, PX);
        }
      }
    }

    // Settle the starting water toward one end before the first paint.
    const startG = startAt === "top" ? -1 : 1;
    for (let i = 0; i < H * 2 && step(startG) > 0; i++);
    draw();

    // Reduced motion: a static picture, no listeners at all.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // ---------- scroll → simulation ----------
    let lastY = window.scrollY;
    let gravity: 1 | -1 = 1;
    let budget = 0; // steps owed from scrolling
    let settle = 0; // frames of settling left after scrolling stops
    let tick = 0;
    let raf = 0;

    function frame() {
      let n = Math.min(Math.floor(budget), 4); // cap steps per frame
      budget -= n;
      if (n === 0 && settle > 0) {
        // Settling runs at half speed (one step every other frame), so the
        // last of the water trickles instead of snapping into place.
        settle--;
        n = tick++ % 2 === 0 ? 1 : 0;
      }
      let movedAny = 0;
      for (let i = 0; i < n; i++) movedAny += step(gravity);
      if (movedAny > 0) draw();

      // Keep looping only while there's work left.
      if (budget >= 1 || (settle > 0 && (movedAny > 0 || n === 0))) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = 0;
        settle = 0;
      }
    }

    function onScroll() {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (dy === 0) return;
      gravity = dy > 0 ? 1 : -1;
      budget += Math.abs(dy) / 16; // more scroll = more flow
      settle = 80; // up to ~1.3s at 60fps to finish pouring
      if (!raf) raf = requestAnimationFrame(frame);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [mapKey, startAt, W, H]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{ width: W * PX, height: H * PX, display: "block" }}
    />
  );
}
