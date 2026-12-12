// ---------------------------------------------------------------------------
// Root layout. Wraps EVERY page on the site.
//
// [Next] In the App Router, `app/layout.tsx` is required. It renders the
// <html> and <body> tags, and `children` is whatever page is currently being
// shown. Layouts don't re-render when you navigate between pages, so they're
// the right place for things that persist: fonts, global CSS, the skip link.
//
// [Next] This is a *Server Component* (the default). It runs at build time,
// never ships its own JavaScript to the browser, and can't use useState or
// useEffect. Only files that start with "use client" can do that.
// ---------------------------------------------------------------------------

import type { Metadata } from "next";
// [Next] next/font self-hosts fonts at build time. No request to Google at
// runtime, and no layout shift while fonts load. The `geist` package wraps
// `next/font/local`, and each import exposes a CSS variable we use in
// globals.css.
import { GeistMono } from "geist/font/mono";
import { GeistPixelSquare } from "geist/font/pixel";
import { profile } from "@/data/profile";
import KeyNav from "@/components/KeyNav";
import "./globals.css";

// [Next] Exporting `metadata` sets <title>, <meta description>, etc.
// The `template` lets child pages set just their own name:
// a project page titled "Unpeeler" becomes "Unpeeler // jtk".
export const metadata: Metadata = {
  title: {
    default: `${profile.name} // portfolio`,
    template: `%s // ${profile.handle}`,
  },
  description: profile.role,
};

// `LayoutProps<"/">` is a type Next.js generates for you from your folder
// structure. It knows this layout receives `children`.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistMono.variable} ${GeistPixelSquare.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <KeyNav />
      </body>
    </html>
  );
}
