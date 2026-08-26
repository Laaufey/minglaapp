import { siteConfig } from "@/lib/site-config";
import type { LinkIconName, SocialIconName } from "@/components/links/icons";

export type ProfileLink = {
  id: string;
  label: string;
  href: string;
  description?: string;
  badge?: string;
  icon?: LinkIconName;
};

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon: SocialIconName;
};

type LinksPageConfig = {
  profile: {
    name: string;
    bio: string;
    avatarSrc: string;
    avatarAlt: string;
  };
  featuredLink?: ProfileLink;
  primaryLinks: ProfileLink[];
  socialLinks: SocialLink[];
  contactEmail?: string;
};

export const linksPageConfig: LinksPageConfig = {
  profile: {
    name: siteConfig.name,
    bio: "The calm, focused workspace for planning and shipping together. Here's everywhere else to find us.",
    avatarSrc: "/avatar-placeholder.svg",
    avatarAlt: `${siteConfig.name} logo`,
  },
  featuredLink: {
    id: "start-trial",
    label: "Start your free trial",
    href: "https://app.mingla.example/signup",
    description: "14 days free, no credit card required",
    badge: "New",
    icon: "sparkle",
  },
  primaryLinks: [
    {
      id: "home",
      label: "Visit the Mingla website",
      href: "/",
      description: "See what Mingla can do for your team",
      icon: "globe",
    },
    {
      id: "blog",
      label: "Read the blog",
      href: "https://blog.mingla.example",
      icon: "book",
    },
    {
      id: "help",
      label: "Help center",
      href: "https://help.mingla.example",
      description: "Guides, FAQs, and support",
      icon: "life-buoy",
    },
    {
      id: "careers",
      label: "Careers",
      href: "https://mingla.example/careers",
      description: "Join the team building Mingla",
      badge: "Hiring",
      icon: "briefcase",
    },
  ],
  socialLinks: [
    { id: "x", label: "X (Twitter)", href: siteConfig.social.twitter, icon: "x" },
    { id: "linkedin", label: "LinkedIn", href: siteConfig.social.linkedin, icon: "linkedin" },
    { id: "github", label: "GitHub", href: siteConfig.social.github, icon: "github" },
  ],
  contactEmail: "hello@mingla.example",
};
