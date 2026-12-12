// ---------------------------------------------------------------------------
// <Bracket> draws the thin "viewfinder" corners around its children, like
// the [ ] frames on the CTF page.
//
// [React] This is the simplest kind of reusable component. It takes
// `children` (whatever you put between <Bracket>...</Bracket>) and wraps
// them. The `corners` prop picks which corners to draw.
//
// [Design: Gestalt / common region] The corners group whatever sits inside
// them into one unit, and they do it with less visual weight than a full box.
// ---------------------------------------------------------------------------

import type { CSSProperties, ReactNode } from "react";
import styles from "./Bracket.module.css";

type BracketProps = {
  children: ReactNode;
  /** "all" = four corners; "diagonal" = top-left + bottom-right only. */
  corners?: "all" | "diagonal";
  className?: string;
  color?: string;
};

export default function Bracket({
  children,
  corners = "all", // default value if the prop isn't passed
  className = "",
  color,
}: BracketProps) {
  return (
    <div 
      className={`${styles.frame} ${className}`} 
      style={{ "--bracket-color": color } as CSSProperties}
    >
      {/* aria-hidden: purely decorative, so screen readers skip it */}
      <span aria-hidden className={`${styles.corner} ${styles.tl}`} />
      <span aria-hidden className={`${styles.corner} ${styles.br}`} />
      {/* [React] Conditional rendering: `cond && <jsx/>` renders the JSX only
          when cond is true. */}
      {corners === "all" && (
        <>
          <span aria-hidden className={`${styles.corner} ${styles.tr}`} />
          <span aria-hidden className={`${styles.corner} ${styles.bl}`} />
        </>
      )}
      {children}
    </div>
  );
}
