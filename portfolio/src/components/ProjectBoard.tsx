"use client";
// ---------------------------------------------------------------------------
// <ProjectBoard> is the filterable grid of project cards.
//
// [Next] The PAGE (a Server Component) imports the project data and passes
// it here as a prop. Data flows down, server → client. This component only
// needs to be a Client Component because it has interactive state (the
// selected filter).
//
// Anything a Client Component imports also becomes client code, so
// <ProjectCard> ships to the browser here. That's fine because it's tiny. If
// it were heavy, you'd pass it in as `children` from the server instead.
//
// [React] State vs. derived values:
//   - Two independent pieces of state: `active` (which filter) and `sort`
//     (which order). You can filter to "web" AND sort a–z, so they can't
//     share one useState.
//   - The list on screen is DERIVED from `projects` + `active` + `sort` on
//     every render. Don't store the filtered/sorted list in its own useState.
//     It would just be a second copy that can drift out of sync.
// ---------------------------------------------------------------------------

import { useState } from "react";
import { CATEGORIES, type Category, type Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectBoard.module.css";

type Filter = Category | "all";
type SortType = "newest" | "a-z"; // types are PascalCase by convention

const SORTS: SortType[] = ["newest", "a-z"];

// A comparator returns <0 if a goes first, >0 if b goes first, 0 to keep
// their current order. JS sorting is stable, so ties keep the order from
// data/projects.ts (your hand-picked order).
const COMPARE: Record<SortType, (a: Project, b: Project) => number> = {
  // Newest year first. Projects with no year go last.
  newest: (a, b) => Number(b.year ?? 0) - Number(a.year ?? 0),
  // localeCompare handles capitals and accents properly ("Éclair" vs "eclair").
  "a-z": (a, b) => a.title.localeCompare(b.title),
};

export default function ProjectBoard({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("all");
  const [sort, setSort] = useState<SortType>("newest");

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);
  // [...filtered] copies the array first: .sort() rearranges the array IN
  // PLACE, and mutating a prop (or the shared data) is a classic React bug.
  const visible = [...filtered].sort(COMPARE[sort]);

  // Only show filters for categories that actually have projects.
  const available = CATEGORIES.filter((c) =>
    projects.some((p) => p.category === c),
  );

  return (
    <div>
      <div className={styles.toolbar}>
        {/* [Design: Recognition over recall] Filters are visible buttons with
            the same category words printed on the cards, so people choose
            from what they see instead of typing a search. */}
        <div
          className={styles.group}
          role="group"
          aria-label="Filter projects by category"
        >
          {(["all", ...available] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              // aria-pressed tells assistive tech this is a toggle and
              // whether it's on. We also style off of it in CSS, so the
              // visual state and the accessible state can never disagree.
              aria-pressed={active === f}
              className={styles.button}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Same button style as the filters (consistency), but separated
            and labelled so it reads as a different control (proximity). */}
        <div className={styles.sortWrap}>
          <span className={styles.sortLabel} aria-hidden>
            sort:
          </span>
          <div className={styles.group} role="group" aria-label="Sort projects">
            {SORTS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={sort === s}
                className={styles.button}
                onClick={() => setSort(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* aria-live politely announces the result count when it changes. */}
      <p className={styles.count} aria-live="polite">
        {visible.length} / {projects.length} entries
      </p>

      <ul className={styles.grid}>
        {visible.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
