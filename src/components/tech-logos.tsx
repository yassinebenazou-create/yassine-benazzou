import type { ReactNode } from "react";

/** Brand marks for the technologies I use. Shown in the Technology section, not in the hero. */
export const techLogos: { name: string; svg: ReactNode }[] = [
  {
    name: "Next.js",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="Next.js"><circle cx="18" cy="18" r="17" fill="#000" /><path d="M12.5 11v14h2.2V14.6L24 26.8l1.7-1.2L14.4 11z" fill="#fff" /><path d="M22 11h2.2v9.5L22 17.6z" fill="#fff" /></svg>
    ),
  },
  {
    name: "React",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="React" fill="none" stroke="#38bdf8" strokeWidth="1.8"><ellipse cx="18" cy="18" rx="15" ry="6" /><ellipse cx="18" cy="18" rx="15" ry="6" transform="rotate(60 18 18)" /><ellipse cx="18" cy="18" rx="15" ry="6" transform="rotate(120 18 18)" /><circle cx="18" cy="18" r="2.6" fill="#38bdf8" stroke="none" /></svg>
    ),
  },
  {
    name: "Tailwind CSS",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="Tailwind CSS" fill="#06b6d4"><path d="M18 9c-4.4 0-7.2 2.2-8.3 6.6 1.7-2.2 3.6-3 5.8-2.5 1.3.3 2.2 1.2 3.2 2.3 1.6 1.7 3.5 3.6 7.6 3.6 4.4 0 7.2-2.2 8.3-6.6-1.7 2.2-3.6 3-5.8 2.5-1.3-.3-2.2-1.2-3.2-2.3C24 10.9 22.1 9 18 9zM9.7 18.4c-4.4 0-7.2 2.2-8.3 6.6 1.7-2.2 3.6-3 5.8-2.5 1.3.3 2.2 1.2 3.2 2.3 1.6 1.7 3.5 3.6 7.6 3.6 4.4 0 7.2-2.2 8.3-6.6-1.7 2.2-3.6 3-5.8 2.5-1.3-.3-2.2-1.2-3.2-2.3-1.6-1.7-3.5-3.6-7.6-3.6z" /></svg>
    ),
  },
  {
    name: "Laravel",
    svg: (
      <svg viewBox="0 0 40 36" role="img" aria-label="Laravel" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 8.5 9.5 5.5 15 8.5v14l9.5 5.5" /><path d="M4 8.5v15l11 6.3 11-6.3v-6l-11 6.3" /><path d="M15 22.5 26 16.2l5.5 3.2v6L26 28.5M26 16.2V10l5.5-3.2L37 10" /><path d="M4 8.5l5.5 3.2L15 8.5M9.5 11.7v15" /><path d="M26 10l5.5 3.2V19" /></svg>
    ),
  },
  {
    name: "Node.js",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="Node.js"><path d="M18 2.5 31.5 10.3v15.4L18 33.5 4.5 25.7V10.3z" fill="none" stroke="#22a352" strokeWidth="2" /><text x="18" y="23" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="11" fontWeight="700" fill="#22a352">JS</text></svg>
    ),
  },
  {
    name: "MongoDB",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="MongoDB"><path d="M18 2c3.5 4.6 8.2 9.5 8.2 16.3 0 6.3-4 9.8-7.2 11.3L18.6 34h-1.2l-.4-4.4c-3.2-1.5-7.2-5-7.2-11.3C9.8 11.5 14.5 6.6 18 2z" fill="#16a34a" /><path d="M18 6v26" stroke="#86efac" strokeWidth="1" /></svg>
    ),
  },
];
