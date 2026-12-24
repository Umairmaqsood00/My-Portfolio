import { blueSatTitle } from "./projects";

// Single source of truth for personal details. Everything here is taken from
// the previous portfolio, the resume PDF, or public GitHub data — keep it that way.

export const site = {
  name: "Umair Maqsood",
  firstName: "Umair",
  lastName: "Maqsood",
  role: "Full-Stack Developer & AI Automation",
  location: "Lahore, Pakistan",
  timezone: "Asia/Karachi",
  email: "umairmaqsood488@gmail.com",
  resume: "/files/umair-maqsood-resume.pdf",
  formspree: "https://formspree.io/f/xzzvdgzy",
  intro:
    "Computer Science student at FAST-NUCES Lahore building full-stack web apps, cross-platform mobile apps, automation and AI/ML systems, from REST APIs and scrapers to RAG pipelines.",
  about: [
    "I’m a computer science student at FAST-NUCES Lahore. I build web and mobile apps and enjoy finding practical uses for AI and automation.",
    `My projects include ${blueSatTitle} and SAT Sharks for test prep, and BatwaraNow for splitting group expenses.`,
  ],
  mission: "I want to build software people rely on, software that is simple to use, solid underneath and quick to improve.",
  hobbies: ["Cricket", "Football", "Photography", "Music"],
  socials: [
    { label: "GitHub", href: "https://github.com/Umairmaqsood00", handle: "Umairmaqsood00" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/umair-maqsood488/", handle: "umair-maqsood488" },
    { label: "Instagram", href: "https://www.instagram.com/umair_maqsood488/", handle: "umair_maqsood488" },
    { label: "WhatsApp", href: "https://wa.me/923274950998", handle: "+92 327 4950998" },
  ],
} as const;

/**
 * Canonical URL. Set NEXT_PUBLIC_SITE_URL once a custom domain exists.
 * On Vercel, VERCEL_PROJECT_PRODUCTION_URL is provided automatically.
 * (umairmaqsood.com belongs to someone else — do not use it.)
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
