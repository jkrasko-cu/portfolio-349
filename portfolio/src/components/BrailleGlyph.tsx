// ---------------------------------------------------------------------------
// <BrailleGlyph> draws one braille cell as pixel art in SVG.
//
// The hero uses braille "j" (dots 2, 4, 5). It works as your monogram and
// ties the visual identity back to your accessibility research. It plays the
// same role the pixel flag plays on the CTF page, but it's yours.
//
// Braille dot numbering:   1 ● ● 4
//                          2 ● ● 5
//                          3 ● ● 6
//
// [React] Everything is computed from props. Pass different `dots` and you
// get a different letter. Try <BrailleGlyph dots={[1]} /> for "a".
// ---------------------------------------------------------------------------

const RAISED = [
  ".####.",
  "#LLLL#",
  "#LLLL#",
  "#LLLL#",
  "#LLLL#",
  ".####.",
];
const FLAT = [
  "......",
  "......",
  "..gg..",
  "..gg..",
  "......",
  "......",
];

const DOT = 6; // pixels per dot
const GAP = 3; // pixels between dots

const FILL: Record<string, string> = {
  "#": "var(--ink)",
  L: "var(--lime)",
  g: "var(--gray-dark)",
};

type Props = {
  dots: number[];
  /** Rendered width in px. Height follows the aspect ratio. */
  size?: number;
  /** Accessible name, e.g. 'Braille letter j'. */
  label: string;
};

export default function BrailleGlyph({ dots, size = 72, label }: Props) {
  const width = DOT * 2 + GAP;
  const height = DOT * 3 + GAP * 2;

  // Build a flat list of <rect>s. Each dot (1–6) maps to a column and row.
  const rects: { x: number; y: number; fill: string }[] = [];
  for (let n = 1; n <= 6; n++) {
    const col = n <= 3 ? 0 : 1;
    const row = (n - 1) % 3;
    const sprite = dots.includes(n) ? RAISED : FLAT;
    sprite.forEach((line, py) =>
      line.split("").forEach((ch, px) => {
        if (ch === ".") return;
        rects.push({
          x: col * (DOT + GAP) + px,
          y: row * (DOT + GAP) + py,
          fill: FILL[ch],
        });
      }),
    );
  }

  return (
    <svg
      role="img"
      aria-label={label}
      width={size}
      height={(size * height) / width}
      viewBox={`0 0 ${width} ${height}`}
      // crispEdges stops the browser from anti-aliasing the pixels into mush
      shapeRendering="crispEdges"
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={1} height={1} fill={r.fill} />
      ))}
    </svg>
  );
}
