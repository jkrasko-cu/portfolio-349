// Everything about *you* that isn't a project. Edit freely.
// Note: the phone number from the resume is intentionally left off. A public
// site gets scraped, so email is enough.

export const profile = {
  name: "Jeffrey Kraskouskas",
  handle: "jtk",
  role: "CS @ Chapman · Security · Accessibility · Systems",
  email: "kraskouskas@chapman.edu",
  // TODO: drop your PDF into /public as resume.pdf. This link then works.
  resumeHref: "/resume.pdf",
  links: [
    // TODO: fill these in
    { label: "GitHub", href: "https://github.com/jkrasko-cu" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jeffrey-kraskouskas-5bab5b3b7/" },
  ],
};

export const education = {
  school: "Chapman University, School of Engineering",
  degree: "B.S. Computer Science, Game Development Minor",
  dates: "Aug 2023 – Present",
  gpa: "3.99",
  courses: [
    "Operating Systems",
    "Data Structures",
    "Algorithm Analysis",
    "Computer Networking",
  ],
};

export const experience = [
  {
    role: "Research Assistant",
    org: "Chapman University, School of Engineering",
    dates: "Feb 2026 – Present",
    points: [
      "Built DotQuest, an accessible STEM platform for students with visual impairments.",
      "Developed firmware for an affordable HID-compatible braille device.",
      "Recruited user-study participants at the CSUN Assistive Technology Conference 2026.",
    ],
  },
];

export const publications = [
  {
    title:
      "Developing Narrative-Based STEM Learning Tool for K-6 Visually Impaired Students",
    venue: "Chapman Student Scholar Symposium, 2026",
    href: "https://digitalcommons.chapman.edu/cusrd_abstracts/798",
  },
];

// Grouped skills. Groups help people scan (recognition over recall), so they
// don't have to read one long comma-separated line.
export const skills: Record<string, string[]> = {
  Security: [
    "Burp Suite",
    "Volatility",
    "Entropy Analysis",
    "File Forensics",
    "OWASP Top 10",
  ],
  Languages: ["Go", "Python", "Java", "C", "C++", "C#", "Swift", "Assembly"],
  Tools: ["React", "Next.js", "SwiftUI", "Bubble Tea", "Firebase", "Gemini API", "Git"],
  Platforms: ["HackTheBox", "OverTheWire"],
};
