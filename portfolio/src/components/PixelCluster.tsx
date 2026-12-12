// ---------------------------------------------------------------------------
// <PixelCluster> is the decorative blocks of black, lime, dithered, and
// gridded squares from the CTF page.
//
// [React] The cluster is DATA → UI. You describe it as a tiny "map" of
// strings where each character is one cell, and the component turns that into
// a CSS grid. Change the art by editing the strings and not the markup.
//
//   Legend:  #  solid black      L  lime (gridded)    d  dither (fades up)
//            g  gray grid        b  lime + gray blob  x  ditherDown (fades down)
//            .  empty
//
// [Design: Visual hierarchy] These sit at the edges, never move, and are
// aria-hidden. They give the site its
// personality without competing with your name or the project list.
// ---------------------------------------------------------------------------

import styles from "./PixelCluster.module.css";

const CELL_CLASS: Record<string, string | undefined> = {
  "#": styles.solid,
  L: styles.lime,
  d: styles.dither,
  g: styles.grid,
  b: styles.blob,
  x: styles.invertedDither,
};

type PixelClusterProps = {
  /** Rows of the map, e.g. [".d.#", "#bL."] */
  map: string[];
  /** Size of one cell in px. */
  cell?: number;
  className?: string;
};

export default function PixelCluster({
  map,
  cell = 56,
  className = "",
}: PixelClusterProps) {
  const cols = Math.max(...map.map((row) => row.length));

  return (
    <div
      aria-hidden
      className={`${styles.cluster} ${className}`}
      // [React] Inline `style` takes an object. CSS variables work too, which
      // is how we pass a number from JS into the stylesheet.
      style={{
        gridTemplateColumns: `repeat(${cols}, ${cell}px)`,
        gridAutoRows: `${cell}px`,
      }}
    >
      {/* [React] Nested .map(): one loop over rows, one over characters.
          Every element in a list needs a `key` that's unique among its
          siblings so React can track it between renders. */}
      {map.flatMap((row, y) =>
        row.split("").map((ch, x) => (
          <span key={`${x}-${y}`} className={CELL_CLASS[ch] ?? styles.empty} />
        )),
      )}
    </div>
  );
}
