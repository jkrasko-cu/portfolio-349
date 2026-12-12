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
// [React] "Lifting state" vs "derived state":
//   - The ONLY state is `active` (which filter is selected).
//   - The visible list is DERIVED from `projects` + `active` on every render.
//     Don't store the filtered list in its own useState. It would just be a
//     second copy that can drift out of sync.
// ---------------------------------------------------------------------------

import { useState } from "react";
import { CATEGORIES, type Category, type Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectBoard.module.css";

type Filter = Category | "all";
type sortType = "newest" | "a-z";

export default function ProjectBoard({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("all");

  const visible =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  // Only show filters for categories that actually have projects.
  const available = CATEGORIES.filter((c) =>
    projects.some((p) => p.category === c),
  );

  return (
    <div>
      {/* [Design: Recognition over recall] Filters are visible buttons with
          the same category words printed on the cards, so people choose from
          what they see instead of typing a search. */}
      <div className={styles.filters} role="group" aria-label="Filter projects by category">
        {(["all", ...available] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            // aria-pressed tells assistive tech this is a toggle and whether
            // it's on. We also style off of it in CSS, so the visual state and
            // the accessible state can never disagree.
            aria-pressed={active === f}
            className={styles.filter}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className={styles.sort} role="group" aria-label="Organize projects alphabetically or chronologically">
        {(["newest","a-z"] as sortType[]).map((f) => (
          <button
            key={f}
            type="button"
            // aria-pressed tells assistive tech this is a toggle and whether
            // it's on. We also style off of it in CSS, so the visual state and
            // the accessible state can never disagree.
            aria-pressed={active === f}
            className={styles.filter}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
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
