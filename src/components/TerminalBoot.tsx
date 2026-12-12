"use client";
// ---------------------------------------------------------------------------
// <TerminalBoot> types out a few prompt lines when the page loads.
//
// [Next] "use client" (line 1) makes this a Client Component. Its JS is sent
// to the browser so it can use state, effects, and event handlers. Keep
// client components small and leaf-level. The page around it stays a
// Server Component.
//
// [React] Three core hooks show up here:
//   useState  — a value that, when changed, re-renders the component
//   useEffect — run side effects (timers, subscriptions) AFTER render
//   cleanup   — the function an effect returns; React calls it before the
//               effect re-runs or when the component unmounts.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import styles from "./TerminalBoot.module.css";

type Props = {
  lines: string[];
  /** ms per character */
  speed?: number;
};

export default function TerminalBoot({ lines, speed = 28 }: Props) {
  const reducedMotion = usePrefersReducedMotion();
  const fullText = lines.join("\n");
  const total = fullText.length;

  // How many characters are currently visible.
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Reduced motion → we don't animate at all (see `visible` below).
    if (reducedMotion) return;
    if (count >= total) return;

    // Pause a little longer at line breaks so it reads like real output.
    const delay = fullText[count] === "\n" ? speed * 10 : speed;
    const id = setTimeout(() => setCount((c) => c + 1), delay);

    // Cleanup: if the component re-renders or unmounts before the timer
    // fires, cancel it. Forgetting this is the #1 source of effect bugs.
    return () => clearTimeout(id);
    // The dependency array: re-run this effect whenever these values change.
  }, [count, total, fullText, speed, reducedMotion]);

  // [React] Derived value: computed during render, not stored in state.
  // No need for a second useState here.
  const visible = reducedMotion ? total : count;
  const shown = fullText.slice(0, visible).split("\n");
  const done = visible >= total;

  return (
    <div className={styles.terminal}>
      {/* Screen readers get the full text once, instead of hearing every
          character as it's typed. The animated version is hidden from them. */}
      <p className="sr-only">{lines.join(". ")}</p>
      <div aria-hidden>
        {shown.map((line, i) => (
          <p key={i} className={styles.line}>
            <span className={styles.prompt}>&gt;</span> {line}
            {/* Blinking cursor on the line that's being typed (or the last). */}
            {i === shown.length - 1 && (
              <span className={done ? styles.cursorBlink : styles.cursor} />
            )}
          </p>
        ))}
      </div>
    </div>
  );
}
