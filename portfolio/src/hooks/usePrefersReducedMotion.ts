"use client";
// ---------------------------------------------------------------------------
// A custom hook: a function whose name starts with `use` and that calls
// other hooks. It packages up stateful logic so any component can reuse it.
//
// [Design: Attention] Some people get motion sickness or find animation
// distracting, and they turn on "Reduce motion" in their OS. This hook
// lets components check that setting and skip their animations.
// ---------------------------------------------------------------------------

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

// [React] useSyncExternalStore is the correct way to read a value that lives
// OUTSIDE React (here, a browser media query) and re-render when it changes.
// It takes three functions:
//   subscribe(cb)     → start listening, return an "unsubscribe" function
//   getSnapshot()     → current value in the browser
//   getServerSnapshot → value to use during server/build rendering, where
//                       there is no `window`
function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
