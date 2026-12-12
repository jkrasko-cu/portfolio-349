"use client";
// ---------------------------------------------------------------------------
// <StatusHud> is the little readout in the top-right corner: coordinates, a
// mode label, and a live clock.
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
// same "live system" feel without the distraction.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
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
        <span>33.79 // -117.85</span>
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
