"use client";
// ---------------------------------------------------------------------------
// <KeyNav> adds an opt-in "home-row" navigation mode, the same idea as the
// DotQuest prototype controls:
//
//     F      → focus the previous interactive element
//     J      → focus the next interactive element
//     Space  → activate whatever is focused
//
// Why it's OFF by default and has a visible switch:
//   [Accessibility: WCAG 2.1.4 Character Key Shortcuts] Single-letter
//   shortcuts must be possible to turn off (or only active on focus). Speech
//   input users can trigger them by accident ("find" → F), and people typing
//   expect letters to type. So the mode is a toggle, it ignores keys while
//   you're in a text field, and it ignores any key combo with Ctrl/Cmd/Alt.
//
// Note: screen readers in browse mode (NVDA/JAWS) grab letter keys for their
// own quick-nav ("F" = next form field) before the page sees them. This mode
// is for sighted keyboard users and switch-style input, not a replacement for
// the screen reader's own navigation.
//
// [Next] It lives in layout.tsx, so it stays mounted while you navigate between
// pages, and the on/off state survives navigation without any storage.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
import styles from "./KeyNav.module.css";

// Everything a keyboard user can normally Tab to.
const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function focusables(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    // Skip things that are hidden (display:none, visibility:hidden, etc.).
    (el) => el.checkVisibility?.({ visibilityProperty: true }) ?? true,
  );
}

function isTyping(el: Element | null) {
  return !!el?.closest('input, textarea, select, [contenteditable="true"]');
}

export default function KeyNav() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!on) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isTyping(document.activeElement)) return;

      const key = e.key.toLowerCase();

      if (key === "f" || key === "j") {
        e.preventDefault();
        const items = focusables();
        if (items.length === 0) return;
        const i = items.indexOf(document.activeElement as HTMLElement);
        // Nothing focused yet: J starts at the top, F starts at the bottom.
        const next =
          key === "j"
            ? items[(i + 1) % items.length]
            : items[(i - 1 + items.length) % items.length];
        next.focus();
        next.scrollIntoView({ block: "center", behavior: "auto" });
        return;
      }

      // Buttons already activate on Space natively. Links only respond to
      // Enter, so we make Space click them too. (Otherwise Space scrolls.)
      if (key === " ") {
        const el = document.activeElement;
        if (el instanceof HTMLAnchorElement) {
          e.preventDefault();
          el.click();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [on]);

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-pressed={on}
      onClick={() => setOn((v) => !v)}
    >
      <span>
        <kbd>F</kbd>/<kbd>J</kbd> keys: {on ? "on" : "off"}
      </span>
      {/* Visible instructions only while active. */}
      {on && (
        <span className={styles.hint}>F prev · J next · Space select</span>
      )}
    </button>
  );
}
