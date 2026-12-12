// ---------------------------------------------------------------------------
// Project detail page. The DYNAMIC ROUTE /projects/[slug].
//
// [Next] Square brackets in a folder name make a dynamic segment.
// /projects/unpeeler → this file runs with params.slug === "unpeeler".
//
// [Next] generateStaticParams tells Next which slugs exist, so it can
// pre-render one HTML page per project at build time. No server is needed at
// runtime, so the whole site can be hosted as static files.
//
// [Next 15+] `params` is a Promise, so you `await` it. That's why the
// component is `async`. Async components are only allowed on the server.
// ---------------------------------------------------------------------------

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Bracket from "@/components/Bracket";
import NavBox from "@/components/NavBox";
import { getProject, projects } from "@/data/projects";
import styles from "./page.module.css";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// [Next] Per-page <title>. Combined with the template in layout.tsx this
// produces e.g. "Unpeeler // jtk".
export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  return project
    ? { title: project.title, description: project.tagline }
    : {};
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);

  // [Next] notFound() stops rendering and shows app/not-found.tsx.
  if (!project) notFound();

  // Prev/next navigation, wrapping around at the ends.
  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        {/* [Design: Recognition] A visible "back" link plus a breadcrumb
            trail, so people always know where they are and how to get out. */}
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href="/">~</Link>
          <span aria-hidden> / </span>
          <Link href="/#projects">projects</Link>
          <span aria-hidden> / </span>
          <span aria-current="page">{project.slug}</span>
        </nav>
        <NavBox />
      </header>

      <main id="main" className={styles.main}>
        <p className={styles.meta}>
          <span className={styles.category}>
            [{project.category.toUpperCase()}]
          </span>
          <span>
            {project.status}
            {project.year && ` · ${project.year}`}
          </span>
        </p>

        <Bracket corners="diagonal" className={styles.titleFrame}>
          <h1 className={styles.title}>{project.title}</h1>
        </Bracket>

        <p className={styles.summary}>{project.summary}</p>

        <div className={styles.grid}>
          <section aria-labelledby="highlights">
            <h2 id="highlights" className={styles.label}>
              &gt; highlights
            </h2>
            <ul className={styles.bullets}>
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>

          <aside aria-labelledby="stack" className={styles.side}>
            <h2 id="stack" className={styles.label}>
              &gt; stack
            </h2>
            <ul className={styles.chips}>
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            {/* Only render the links block if there are links. */}
            {project.links && project.links.length > 0 && (
              <>
                <h2 className={styles.label}>&gt; links</h2>
                <ul className={styles.links}>
                  {project.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href}>{l.label} ↗</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </div>

        {/* TODO: screenshots / diagrams / a short write-up go here. */}

        <nav aria-label="More projects" className={styles.pager}>
          <Link href={`/projects/${prev.slug}`} className={styles.pageBtn}>
            <span className={styles.pageDir}>← prev</span>
            {prev.title}
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className={`${styles.pageBtn} ${styles.pageNext}`}
          >
            <span className={styles.pageDir}>next →</span>
            {next.title}
          </Link>
        </nav>
      </main>
    </div>
  );
}
