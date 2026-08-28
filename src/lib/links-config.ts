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
    avatarSrc: "/mingla-logo-transparent.png",
    avatarAlt: `${siteConfig.name} logo`,
  },
  featuredLink: {
    id: "start-trial",
    label: "Get early access to Mingla",
    href: siteConfig.social.website,
    description: "Join the list and be first to know when we launch.",
    icon: "cloud",
  },
  primaryLinks: [
    {
      id: "home",
      label: "Help shape Mingla",
      href: "https://form.typeform.com/to/Y8aAqNIg",
      description:
        "Tell us what you’d want from Mingla. Help us build an app women will actually love.",
      icon: "cloud",
    },
    {
      id: "instagram-card",
      label: "Follow us on Instagram",
      description: "Follow our journey building Mingla and get the inside scoop on what's coming.",
      href: siteConfig.social.instagram,
      icon: "cloud",
    },
    {
      id: "blog",
      label: "Follow us on TikTok",
      description: "Follow our journey as we build Mingla",
      href: siteConfig.social.tiktok,
      icon: "cloud",
    },
    // Help center — hidden until the help site is live.
    // {
    //   id: "help",
    //   label: "Help center",
    //   href: "https://help.mingla.example",
    //   description: "Guides, FAQs, and support",
    //   icon: "cloud",
    // },
    // Careers — hidden until we have open roles to link to.
    // {
    //   id: "careers",
    //   label: "Careers",
    //   href: "https://mingla.example/careers",
    //   description: "Join the team building Mingla",
    //   badge: "Hiring",
    //   icon: "cloud",
    // },
  ],
  socialLinks: [
    // LinkedIn — hidden until we have a live company page to link to.
    // {
    //   id: "linkedin",
    //   label: "LinkedIn",
    //   href: siteConfig.social.linkedin,
    //   icon: "linkedin",
    // },
    {
      id: "instagram",
      label: "Instagram",
      href: siteConfig.social.instagram,
      icon: "instagram",
    },
    {
      id: "tiktok",
      label: "TikTok",
      href: siteConfig.social.tiktok,
      icon: "tiktok",
    },
    {
      id: "website",
      label: "Website",
      href: siteConfig.social.website,
      icon: "website",
    },
  ],
  contactEmail: "hello.mingla@gmail.com",
};
