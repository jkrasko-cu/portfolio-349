// ---------------------------------------------------------------------------
// <ProjectCard> is one project, styled like a CTF challenge tile.
//
// [Design: Fitts' law] The ENTIRE card is the link, not just the title.
// A bigger target is faster and easier to hit, especially on a phone.
//
// [Design: Gestalt / proximity + similarity] Category and status sit together
// in the top row, title and tagline in the middle, stack chips at the bottom.
// Every card uses the same layout, so after reading one card you know how to
// read all of them.
//
// [React] Props are typed with the `Project` type from our data file, so
// the card can't be handed malformed data.
// ---------------------------------------------------------------------------

import Link from "next/link";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  const { slug, title, category, tagline, stack, status, year } = project;

  return (
    <Link href={`/projects/${slug}`} className={styles.card}>
      <div className={styles.meta}>
        <span className={styles.category}>[{category.toUpperCase()}]</span>
        <span className={styles.status}>
          {status}
          {year && ` · ${year}`}
        </span>
      </div>

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.tagline}>{tagline}</p>

      <ul className={styles.stack} aria-label="Tech stack">
        {stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      {/* aria-hidden: the arrow is a visual cue; the link text (title) already
          tells screen-reader users where this goes. */}
      <span aria-hidden className={styles.open}>
        →open
      </span>
    </Link>
  );
}
