"use client";
// ---------------------------------------------------------------------------
// useActiveSection(ids) → the id of the section currently being read, or null.
// `ids` are the section HEADING ids (the targets of the #links); we observe
// the whole <section> around each heading, so long sections stay active the
// entire time you're inside them, scrolling up or down.
//
// [React] A custom hook wrapping a browser API (IntersectionObserver). The
// observer tells us when an element enters or leaves a region of the screen,
// and it's far cheaper than listening to every scroll event and measuring.
//
// How "current section" is defined: we shrink the observer's viewport to a
// thin horizontal band about 40% down the screen (rootMargin below). Whichever
// section crosses that band is the one being read.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";

export function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  // Join to a string so the effect's dependency is stable between renders
  // even if the caller passes a new array each time.
  const key = ids.join(",");

  useEffect(() => {
    const sectionIds = key.split(",");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.spyId;
          if (!id) continue;
          if (entry.isIntersecting) {
            setActive(id);
          } else if (
            id === sectionIds[0] &&
            entry.boundingClientRect.top > 0
          ) {
            // The FIRST section just left the band by moving DOWN the
            // screen, meaning we scrolled back up into the hero → none.
            setActive(null);
          }
        }
      },
      // top -40%, bottom -59% → a 1%-tall band at 40% of the viewport height
      { rootMargin: "-40% 0px -59% 0px" },
    );

    for (const id of sectionIds) {
      const section = document.getElementById(id)?.closest("section");
      if (section) {
        section.dataset.spyId = id; // remember which heading it belongs to
        observer.observe(section);
      }
    }

    // Edge case: the last section (Contact) is short, so it may never reach
    // the 40% band before the page runs out of scroll. At the very bottom,
    // mark the last section as active.
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) setActive(sectionIds[sectionIds.length - 1]);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Cleanup BOTH subscriptions.
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key]);

  return active;
}
