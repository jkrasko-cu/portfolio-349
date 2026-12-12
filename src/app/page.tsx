// ---------------------------------------------------------------------------
// The home page, route "/".
//
// [Next] In the App Router, folders are routes and `page.tsx` is what renders
// at that route:
//     app/page.tsx                  →  /
//     app/projects/[slug]/page.tsx  →  /projects/dotquest, /projects/unpeeler…
//
// This is a Server Component. It imports data directly (no fetch, no
// useEffect) and renders HTML at build time. The interactive bits
// (<TerminalBoot>, <StatusHud>, <ProjectBoard>) are Client Components dropped
// in like any other component. That mix is the main idea of the App Router.
//
// [Design: Visual hierarchy] Reading order, by size and contrast:
//   1. Your name (huge pixel type, center)
//   2. Three action buttons (black borders, center)
//   3. Projects section (first thing below the fold)
//   Decoration (pixel clusters, terminal lines, HUD) lives at the edges.
// ---------------------------------------------------------------------------

import Bracket from "@/components/Bracket";
import BrailleGlyph from "@/components/BrailleGlyph";
import NavBox from "@/components/NavBox";
import PixelCluster from "@/components/PixelCluster";
import ProjectBoard from "@/components/ProjectBoard";
import SectionHeading from "@/components/SectionHeading";
import StatusHud from "@/components/StatusHud";
import WaterLayer from "@/components/WaterLayer";
import SectionRail from "@/components/SectionRail";
import TerminalBoot from "@/components/TerminalBoot";
import {
  education,
  experience,
  profile,
  publications,
  skills,
} from "@/data/profile";
import { projects } from "@/data/projects";
import styles from "./page.module.css";

// Pixel-art maps for the corner decorations (legend in PixelCluster.tsx).
const CLUSTER_LEFT = [".d#x#", "#.Lbd", "#.Lb.", ".L..."];
const CLUSTER_RIGHT = ["..d.", ".bLd", "Lb.#", "g..#"];

export default function Home() {
  return (
    <div className={styles.page}>
      <PixelCluster map={CLUSTER_LEFT} className={styles.clusterLeft} />
      <PixelCluster map={CLUSTER_RIGHT} className={styles.clusterRight} />

      <header className={styles.topbar}>
        <TerminalBoot
          lines={["greetings", "whoami", "INITIALIZING PORTFOLIO..."]}
        />
        <div className={styles.topRight}>
          <StatusHud />
          <NavBox />
        </div>
      </header>

      <main id="main">
        {/* ---------------- HERO ---------------- */}
        <section aria-label="Introduction" className={styles.heroCenter}>
          <BrailleGlyph dots={[2, 4, 5]} size={54} label="Braille letter j" />

          <Bracket corners="diagonal" className={styles.nameFrame}>
            <h1 className={styles.name}>
              {/* Splitting into two spans lets CSS stack the name on two
                  lines, like "Capture / The Flag". */}
              <span>Jeffrey</span> <span>Kraskouskas</span>
            </h1>
          </Bracket>

          <p className={styles.role}>{profile.role}</p>

          {/* [Design: Fitts' law + hierarchy] Big, joined, high-contrast
              buttons for the three things a visitor most likely wants. */}
          <div className={styles.actions}>
            <a href="#projects" className={styles.action}>
              View
              <br />
              Projects
            </a>
            <a href={profile.resumeHref} className={styles.action}>
              Read
              <br />
              Resume
            </a>
            <a
              href="#contact"
              className={`${styles.action} ${styles.actionWide}`}
            >
              →Contact
            </a>
          </div>
        </section>

        <div className={styles.sections}>
          {/* ---------------- PROJECTS ---------------- */}
          <section aria-labelledby="projects" className={styles.section}>
            <SectionHeading
              id="projects"
              index="01"
              command="ls ./projects"
              title="Projects"
            />
            {/* Server → Client handoff: data is passed as a plain prop. */}
            <ProjectBoard projects={projects} />
          </section>

          {/* ---------------- RESEARCH ---------------- */}
          <section aria-labelledby="research" className={styles.section}>
            <SectionHeading
              id="research"
              index="02"
              command="cat ./research.log"
              title="Research"
            />
            <div className={styles.twoCol}>
              <div>
                {experience.map((job) => (
                  <article key={job.role} className={styles.job}>
                    <p className={styles.dates}>{job.dates}</p>
                    <h3 className={styles.h3}>{job.role}</h3>
                    <p className={styles.muted}>{job.org}</p>
                    <ul className={styles.bullets}>
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <div>
                <h3 className={styles.label}>Publications &amp; talks</h3>
                <ul className={styles.plainList}>
                  {publications.map((pub) => (
                    <li key={pub.title} className={styles.pub}>
                      <a href={pub.href} className={styles.inlineLink}>
                        {pub.title}
                      </a>
                      <span className={styles.muted}>{pub.venue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ---------------- ABOUT ---------------- */}
          <section aria-labelledby="about" className={styles.section}>
            <SectionHeading
              id="about"
              index="03"
              command="stat ./jtk"
              title="About"
            />
            <div className={styles.twoCol}>
              <div>
                <p className={styles.lead}>
                  {/* TODO: rewrite this in your own voice. Two or three
                    sentences: what you build, what you care about, what
                    you're looking for. */}
                    I build for both security and accessibility. Looking for the next technology
                    to keep netizens safe, and making it useable for all. Making security
                    that isn't just accessible for users, but also developers, is the core
                    
                </p>
                <dl className={styles.facts}>
                  <dt>school</dt>
                  <dd>{education.school}</dd>
                  <dt>degree</dt>
                  <dd>{education.degree}</dd>
                  <dt>dates</dt>
                  <dd>{education.dates}</dd>
                  <dt>gpa</dt>
                  <dd>{education.gpa}</dd>
                </dl>
              </div>
              <div>
                {/* [React] Object.entries turns {Security: [...], ...} into
                  [["Security", [...]], ...] so we can .map() over it. */}
                {Object.entries(skills).map(([group, items]) => (
                  <div key={group} className={styles.skillGroup}>
                    <h3 className={styles.label}>{group}</h3>
                    <ul className={styles.chips}>
                      {items.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- CONTACT ---------------- */}
          <section aria-labelledby="contact" className={styles.section}>
            <SectionHeading
              id="contact"
              index="04"
              command="ping jtk"
              title="Contact"
            />
            <a href={`mailto:${profile.email}`} className={styles.mailBig}>
              {profile.email}
            </a>
            <ul className={styles.socials}>
              {profile.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={styles.inlineLink}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>© 2026 {profile.name}</span>
        <span aria-hidden>[EOF]</span>
      </footer>
      <SectionRail />
    </div>
  );
}
