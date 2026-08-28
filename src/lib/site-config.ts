export const siteConfig = {
  name: "Mingla",
  tagline: "Plan together. Ship faster.",
  description:
    "Mingla brings your team's plans, conversations, and work into one calm, focused workspace — so nothing falls through the cracks.",
  // Placeholder domain — replace with your production URL before launch.
  url: "https://www.mingla.example",
  nav: [
    { label: "Benefits", href: "#benefits" },
    { label: "Stories", href: "#testimonials" },
    { label: "Get started", href: "#get-started" },
  ],
  social: {
    twitter: "https://twitter.com/mingla",
    linkedin: "https://linkedin.com/company/mingla",
    github: "https://github.com/mingla",
    instagram: "https://instagram.com/minglaapp",
    website: "https://minglaapp.vercel.app",
    tiktok: "https://www.tiktok.com/@minglaapp",
  },
} as const;

export type SiteConfig = typeof siteConfig;
