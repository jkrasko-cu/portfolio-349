// ---------------------------------------------------------------------------
// <NavBox> is the bracketed menu in the top-right, like Rules / FAQ / ...
// on the CTF page.
//
// [Design: Recognition over recall] Plain-word labels, always visible, in
// the same spot on every page. Nobody has to remember where "Contact" lives
// or decode a mystery icon. The styling is unusual, but the behavior is the
// most conventional thing on the site.
//
// [Next] <Link> (from next/link) is used for routes inside the app. It
// prefetches the page and swaps it in without a full reload. Hash links
// (#projects) and files (/resume.pdf) can be plain <a> tags.
// ---------------------------------------------------------------------------

import Link from "next/link";
import Bracket from "./Bracket";
import styles from "./NavBox.module.css";

type NavItem = { label: string; href: string };

const DEFAULT_ITEMS: NavItem[] = [
  { label: "Projects", href: "/#projects" },
  { label: "Research", href: "/#research" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function NavBox({ items = DEFAULT_ITEMS }: { items?: NavItem[] }) {
  return (
    <nav aria-label="Main">
      <Bracket className={styles.box}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.link}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Bracket>
    </nav>
  );
}
