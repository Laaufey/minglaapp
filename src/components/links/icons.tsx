import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const strokeProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/**
 * Shared cloud silhouette (base + three overlapping puffs, all filled)
 * that every link-card pictogram builds on, per the brand-guideline
 * request for "a small custom set of cloud-themed SVG icons... one
 * consistent visual language." Each icon below adds one small,
 * additive accessory mark so the cloud stays legible at 20px while
 * still reading as distinct per link.
 */
function CloudBase() {
  return (
    <>
      <rect x="4" y="13" width="16" height="6" rx="3" />
      <circle cx="8.5" cy="12" r="4" />
      <circle cx="13" cy="8.8" r="5" />
      <circle cx="17" cy="12.5" r="3.3" />
    </>
  );
}

function Globe(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <CloudBase />
      <circle cx="19.2" cy="6" r="1.7" opacity="0.85" />
    </svg>
  );
}

function Book(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <CloudBase />
      <rect x="16.5" y="4.2" width="3.6" height="2.2" rx="0.6" opacity="0.85" />
    </svg>
  );
}

function LifeBuoy(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <CloudBase />
      <circle
        cx="19"
        cy="6.2"
        r="1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.85"
      />
    </svg>
  );
}

function Briefcase(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <CloudBase />
      <path
        d="M17.3 6.4a1.9 1.9 0 0 1 3.4 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

function Sparkle(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <CloudBase />
      <path d="M19.3 3.8c.18 1.1.62 1.54 1.7 1.7-1.08.16-1.52.6-1.7 1.7-.18-1.1-.62-1.54-1.7-1.7 1.08-.16 1.52-.6 1.7-1.7Z" />
    </svg>
  );
}

function Mail(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <CloudBase />
      <path d="M17.1 4.3 21 3l-1.5 3.9-1-1.4-1.4-1.2Z" opacity="0.85" />
    </svg>
  );
}

function ArrowUpRight(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function XLogo(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5" />
    </svg>
  );
}

function LinkedIn(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <circle cx="7.1" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
      <path d="M7.1 10.2v7.4" />
      <path d="M11.7 17.6v-4.3a2.6 2.6 0 0 1 5.2 0v4.3" />
      <path d="M11.7 10.2v7.4" />
    </svg>
  );
}

function GitHub(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <path d="M9 7.5 4.5 12 9 16.5" />
      <path d="M15 7.5 19.5 12 15 16.5" />
    </svg>
  );
}

export const linkIcons = {
  globe: Globe,
  book: Book,
  "life-buoy": LifeBuoy,
  briefcase: Briefcase,
  sparkle: Sparkle,
  mail: Mail,
} as const;

export const socialIcons = {
  x: XLogo,
  linkedin: LinkedIn,
  github: GitHub,
} as const;

export { ArrowUpRight };

export type LinkIconName = keyof typeof linkIcons;
export type SocialIconName = keyof typeof socialIcons;

/**
 * Rotates each cloud pictogram's chip through the four official brand
 * hues so the list reads as "one consistent visual language" with
 * "subtle variations appropriate to each link" rather than a flat
 * repeated tile.
 */
export const cloudTint: Record<LinkIconName, "blue" | "pink" | "yellow" | "beige"> = {
  globe: "blue",
  book: "beige",
  "life-buoy": "yellow",
  briefcase: "beige",
  sparkle: "pink",
  mail: "blue",
};
