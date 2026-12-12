# Learning Next.js + React with this site

This is a guided tour of the codebase. Read it top to bottom with the files open
beside it. Every concept points to a real file, and the comments in the code are
tagged so you can find them:

```bash
grep -rn "\[React\]"  src     # React concepts
grep -rn "\[Next\]"   src     # Next.js / App Router concepts
grep -rn "\[Design"   src     # where each CPSC 349 design principle is applied
```

## 0. Run it

```bash
npm install
npm run dev        # http://localhost:3000, hot-reloads as you edit
npm run build      # static site in ./out (deploy that folder anywhere)
npm run lint
```

Note: this project uses **Next.js 16**. It also ships its own docs in
`node_modules/next/dist/docs/`. If an AI tool (or a tutorial) gives you code
that doesn't match, check those docs first. APIs changed in 15/16 (e.g.
`params` is now a Promise).

---

## 1. The map

```
src/
├─ app/                        ← ROUTES live here (folder = URL)
│  ├─ layout.tsx               wraps every page: <html>, fonts, skip link
│  ├─ globals.css              design tokens (colors, spacing, fonts)
│  ├─ page.tsx                 "/"  (home)
│  ├─ page.module.css
│  ├─ not-found.tsx            404
│  └─ projects/[slug]/page.tsx "/projects/:slug"  (dynamic route)
├─ components/                 ← reusable UI pieces (not routes)
├─ hooks/                      ← custom React hooks
└─ data/                       ← your content as typed objects
```

**Rule of thumb:** `app/` decides *what URL shows what*. `components/` decides
*what things look like*. `data/` decides *what they say*. To add a project you
only touch `data/projects.ts`.

---

## 2. React fundamentals, by file

Read these in order. Each one adds one idea.

| # | File | Concept |
|---|------|---------|
| 1 | `components/Bracket.tsx` | A component is a function that returns JSX. **Props**, `children`, default values, conditional rendering with `&&`. |
| 2 | `components/PixelCluster.tsx` | **Data → UI.** Turning arrays into elements with `.map()`, why every list item needs a `key`, and inline `style` objects. |
| 3 | `components/BrailleGlyph.tsx` | Plain JS logic inside a component (loops, math) to build the output. It's still just a function. |
| 4 | `components/ProjectCard.tsx` | Typed props (`{ project: Project }`), destructuring. |
| 5 | `components/TerminalBoot.tsx` | **`useState`** + **`useEffect`** + **cleanup**. The dependency array. Derived values vs. state. |
| 6 | `components/StatusHud.tsx` | **Hydration**: why a clock can't render the real time on the server, and the "placeholder until mounted" fix. |
| 7 | `hooks/usePrefersReducedMotion.ts` | A **custom hook**. `useSyncExternalStore` for reading browser APIs safely. |
| 8 | `components/ProjectBoard.tsx` | **Event handlers** (`onClick`), state that drives a filter, why you *don't* store the filtered list in state. |

### The mental model that makes React click

> **UI = f(state)**. Your component is a function. React calls it, gets JSX
> back, and updates the screen. When state changes, React calls it again.

So you never "update the DOM" yourself. You change state, and the next render
shows the new UI. In `ProjectBoard`, clicking a filter calls `setActive("web")`.
React re-runs the function, `visible` is recomputed, and the grid shows only web
projects. No `document.querySelector` anywhere.

### Effects are for *syncing with the outside world*

Use `useEffect` for timers, subscriptions, and browser APIs. Don't use it to
compute values from other values. That's what plain variables in the render
body are for. (`TerminalBoot` does both: the timer is an effect, `visible` is
derived.)

---

## 3. Next.js (App Router), by concept

### Server vs. Client Components (the big one)

- **Default = Server Component.** Runs at build time (or on the server). Can
  be `async`, can import data directly, and ships **zero JS** for itself.
  Can't use `useState`, `useEffect`, or `onClick`.
- **`"use client"` at the top = Client Component.** Gets sent to the browser.
  Can use hooks and events.

Look at `app/page.tsx`: it's a server component that renders three client
components (`TerminalBoot`, `StatusHud`, `ProjectBoard`) as leaves. **Push
`"use client"` as far down the tree as you can.** Only the interactive parts
pay the JS cost.

Data crosses the boundary as **props**: `<ProjectBoard projects={projects} />`.
Props must be serializable (plain objects, strings, numbers, arrays, not
functions or class instances).

### File-based routing

- `app/page.tsx` → `/`
- `app/projects/[slug]/page.tsx` → `/projects/anything`
- `layout.tsx` wraps its folder and all subfolders. It doesn't re-render on
  navigation.
- `not-found.tsx` handles 404s; call `notFound()` to trigger it.

### Static generation

`generateStaticParams()` in `projects/[slug]/page.tsx` returns every slug. At
`npm run build`, Next renders one HTML file per project. With
`output: "export"` in `next.config.ts`, the result is a folder of plain files.
There's no server to run, pay for, or secure.

### `<Link>` vs `<a>`

`next/link` does client-side navigation (no full reload, prefetches on
hover/viewport). Use it for internal routes. Use plain `<a>` for external
sites, `mailto:`, and files like `/resume.pdf`.

### Metadata

`export const metadata` (static) or `export async function generateMetadata`
(per-page) sets `<title>` and `<meta>`. The `template` in `layout.tsx` gives
every page a consistent suffix.

### Fonts

`next/font` downloads fonts at build time and self-hosts them, so there's no
layout shift and no third-party request. We use the `geist` package (Geist
Mono + **Geist Pixel Square** for the display type).

---

## 4. CSS approach

- **CSS Modules** (`Thing.module.css`): class names are scoped to the
  component automatically. `import styles from "./Thing.module.css"` then
  `className={styles.card}`.
- **Design tokens** in `globals.css` (`--ink`, `--lime`, `--space-3`, ...).
  Components only reference variables, never raw hex values.
- The CTF textures are all CSS, no images:
  - dot-grid page background → two `radial-gradient`s (`globals.css`)
  - gridded cells → two `linear-gradient`s at 7px
  - dither fade → dot pattern + `mask-image` gradient
  - bracket corners → four absolutely positioned bordered `<span>`s

---

## 5. Where the 5 design principles live

| Principle | Where | What it does |
|-----------|-------|--------------|
| **Visual hierarchy** | `app/page.tsx` header comment, `.name` in `page.module.css` | Name is the largest element, then the 3 buttons, then content. Decorations stay at the edges. |
| **Gestalt** (proximity, similarity, common region) | `ProjectCard`, `Bracket`, `SectionHeading` | Identical card anatomy; bracket corners group without heavy boxes; consistent section openers. |
| **Color + accessibility** | `globals.css` top comment | One palette in tokens; contrast ratios documented; lime never used for text; states never shown by color alone (■ marker, → arrow). |
| **Recognition over recall** | `NavBox`, `ProjectBoard` filters, breadcrumbs on project page | Visible, plainly-labelled navigation and filters; same position on every page. |
| **Fitts' law** | `ProjectCard` (whole card is the link), `.action`, `.filter` (min 44px), prev/next pager | Large, easy-to-hit targets for the actions people actually want. |
| *(bonus)* **Attention / motion** | `StatusHud` (no seconds), `usePrefersReducedMotion`, `globals.css` media query | Motion is limited and turns off for users who ask for less. |

---

## 6. Exercises (in roughly increasing difficulty)

Do these *yourself* before asking an AI. Each one exercises one concept.

1. **Content.** Add a sixth project in `data/projects.ts`. Notice you touch
   zero component code. Then add a `year` to the three that are missing one.
2. **Props.** Give `<Bracket>` a `color` prop that changes the corner color.
3. **Data → UI.** Redraw the pixel clusters in `page.tsx` by editing the
   string maps. Add a new cell type to the legend (e.g. `x` = inverted dither).
4. **State.** In `ProjectBoard`, add a sort toggle ("newest" / "a–z"). Keep the
   sorted list *derived*, not stored.
5. **Effects.** Make `TerminalBoot` loop: after it finishes, wait 5s and append
   a random "fun fact" line. Make sure every timer gets cleaned up.
6. **Context.** Add a light/dark toggle in the HUD (`MODE :LIGHT` / `:DARK`).
   You'll need: a `ThemeProvider` client component with `createContext`, a
   `[data-theme="dark"]` block in `globals.css` that overrides the tokens, and
   `localStorage` to remember the choice. (Watch for a hydration flash. Look
   up how to fix it with an inline script.)
7. **Routing.** Add `/notes` (a mini blog). Create `app/notes/page.tsx` and
   `app/notes/[slug]/page.tsx` with `generateStaticParams`, sourcing posts
   from a `data/notes.ts` array (or from `.md` files read with `fs` at build
   time).
8. **Accessibility.** Run Lighthouse (Chrome DevTools → Lighthouse) and
   VoiceOver (Cmd+F5) through the site. Fix anything they find.

## 7. Before you publish

- [ ] Put your resume at `public/resume.pdf`
- [ ] Fill in GitHub/LinkedIn in `data/profile.ts`
- [ ] Rewrite the About paragraph in your own voice (`app/page.tsx`)
- [ ] Add years to projects; add screenshots to project pages
- [ ] Deploy: push to GitHub → import into Vercel, or upload `./out` anywhere
