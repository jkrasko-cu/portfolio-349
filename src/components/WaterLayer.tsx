// ---------------------------------------------------------------------------
// <WaterLayer> places several separate <WaterGrid>s down the page margins.
// Each grid has its own water, so they flow independently: separate
// containers, not one continuous wave.
//
// The grids are positioned on the PAGE (they scroll past like the rest of the
// content), with `top` as a percentage of the page height so they spread out
// from top to bottom.
//
// [Next] This file is a Server Component that renders Client Components.
// Only <WaterGrid>'s code ships to the browser; this placement list doesn't.
// ---------------------------------------------------------------------------

import WaterGrid from "./WaterGrid";
import styles from "./WaterLayer.module.css";

type Pool = {
  map: string[]; // legend: g empty grid, L water, # obstacle, . nothing
  side: "left" | "right";
  top: string; // % of page height
  startAt?: "top" | "bottom";
};

// All pools sit in the LEFT margin. The right margin belongs to the section
// rail: atmosphere on one side, wayfinding on the other, so they never overlap.
const POOLS: Pool[] = [
  { side: "left", top: "20%", map: ["LL.", "Lg#", "gg.", "#gg", ".gg"] },
  { side: "left", top: "37%", map: [".LL", "g#L", "ggg", "g.#", "gg."] },
  { side: "left", top: "53%", map: ["LL", "gL", "#g", "gg", "g#", "gg"] },
  { side: "left", top: "70%", map: ["LLg", "#gg", ".gg", "gg#"] },
  { side: "left", top: "84%", map: ["gL.", "#gL", "gg."] },
];

export default function WaterLayer() {
  return (
    <div aria-hidden className={styles.layer}>
      {POOLS.map((p, i) => (
        <div
          key={i}
          className={styles.pool}
          style={{ [p.side]: "1.5vw", top: p.top }}
        >
          <WaterGrid map={p.map} startAt={p.startAt} />
        </div>
      ))}
    </div>
  );
}
