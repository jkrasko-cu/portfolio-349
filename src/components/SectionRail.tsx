"use client";
// ---------------------------------------------------------------------------
// <SectionRail> is a fixed "on this page" list in the right margin that
// highlights the section you're currently reading.
//
// [Design: Recognition over recall] People shouldn't have to remember how far
// down they've scrolled or what's left. The rail shows all four sections at
// once and marks the current one, like a "you are here" dot on a map.
//
// [Accessibility] The current link gets aria-current="location", so screen
// readers announce it as "current location", not just as a highlighted link.
// While the hero is on screen the rail is hidden with `visibility`, which also
// removes it from the Tab order (opacity alone would leave invisible links
// focusable).
// ---------------------------------------------------------------------------

import { useActiveSection } from "@/hooks/useActiveSection";
import styles from "./SectionRail.module.css";

const SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

// Defined outside the component, so it's the same array on every render.
const IDS = SECTIONS.map((s) => s.id);

export default function SectionRail() {
  const active = useActiveSection(IDS);

  return (
    <nav
      aria-label="On this page"
      className={`${styles.rail} ${active ? styles.visible : ""}`}
    >
      <ol className={styles.list}>
        {SECTIONS.map((s, i) => {
          const current = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={styles.link}
                aria-current={current ? "location" : undefined}
              >
                <span className={styles.index}>0{i + 1}</span>
                {s.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
