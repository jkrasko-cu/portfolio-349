"use client";
// ---------------------------------------------------------------------------
// <StatusHud> is the little readout in the top-right corner: live pointer
// coordinates, a mode label, and a live clock.
//
// The coordinates show where the mouse is, as a percentage of the window
// (0.00–100.00 across, then down), like a targeting readout.
//
// [React/Next] HYDRATION. This page is pre-rendered to HTML at build time,
// then React "hydrates" it in the browser (attaches JS to the existing HTML).
// If the browser's first render produces different HTML than the server's,
// React logs a hydration error. A clock is the classic case, because build
// time ≠ visit time. The fix is to render a neutral placeholder first ("--:--")
// and only fill in the real time after mount, inside an effect.
//
// [Design: Attention] The clock shows minutes, NOT seconds. A number ticking
// every second in the corner of someone's eye pulls attention away from the
// content (peripheral vision is tuned to detect change). Minutes give the
// same "live system" feel without the distraction. The pointer readout DOES
// change constantly, but only while the visitor moves their own mouse, so the
// motion is something they cause, not something competing with them.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";

type Point = { x: number; y: number };
import styles from "./StatusHud.module.css";

function format(d: Date) {
  const time = d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  });
  return `${time} ${date}`;
}

export default function StatusHud() {
  // null = "haven't mounted yet". This matches what the server rendered.
  const [now, setNow] = useState<string | null>(null);
  // Same idea for the pointer: null until the mouse first moves.
  const [pos, setPos] = useState<Point | null>(null);

  useEffect(() => {
    // pointermove fires for mouse, pen, and touch.
    // It can fire 100+ times a second, so we only update React state once
    // per animation frame (requestAnimationFrame = "right before the next
    // repaint"). That keeps re-renders to at most ~60 per second.
    let frame = 0;
    let latest: Point | null = null;

    function onMove(e: PointerEvent) {
      latest = {
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      };
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          setPos(latest);
        });
      }
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    // Update on an interval. setState inside a callback (not directly in the
    // effect body) is the standard pattern.
    const tick = () => setNow(format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []); // [] = run once after the first render

  return (
    <div className={styles.hud} role="group" aria-label="Status readout">
      <div className={styles.row}>
        {/* aria-hidden: a changing number is noise for screen readers.
            tabular-nums (in the CSS) keeps the digits from jittering. */}
        <span aria-hidden>
          {pos
            ? `${pos.x.toFixed(2).padStart(5, "0")} // ${pos.y.toFixed(2).padStart(5, "0")}`
            : "--.-- // --.--"}
        </span>
        <span>MODE</span>
      </div>
      <div className={styles.row}>
        <span>ORANGE, CA</span>
        {/* TODO: change to whatever you like, e.g. :SEEKING_INTERNSHIP */}
        <span>:ONLINE</span>
      </div>
      <div className={styles.row}>
        {/* Same placeholder on the server and the first client render, so
            React sees matching HTML and hydration succeeds. */}
        <span>{now ?? "--:-- -- --/--/--"}</span>
      </div>
    </div>
  );
}
