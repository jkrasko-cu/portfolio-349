// Shared heading for each section, e.g.  01  > ls ./projects
//                                            Projects
//
// [Design: Consistency] Every section opens the same way, so the page has a
// rhythm and people can skim it by headings.
// [Accessibility] The real <h2> text is the plain word ("Projects"). The
// terminal command is decoration and hidden from screen readers.

import styles from "./SectionHeading.module.css";

type Props = {
  id: string;
  index: string;
  command: string;
  title: string;
};

export default function SectionHeading({ id, index, command, title }: Props) {
  return (
    <header className={styles.wrap}>
      <p aria-hidden className={styles.command}>
        <span className={styles.index}>{index}</span>
        &gt; {command}
      </p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
    </header>
  );
}
