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

function Globe(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.2 2.4 2.2 14.6 0 17M12 3.5c-2.2 2.4-2.2 14.6 0 17" />
    </svg>
  );
}

function Book(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <path d="M4 6.2A2.2 2.2 0 0 1 6.2 4H12v16H6.2A2.2 2.2 0 0 1 4 17.8V6.2Z" />
      <path d="M20 6.2A2.2 2.2 0 0 0 17.8 4H12v16h5.8a2.2 2.2 0 0 0 2.2-2.2V6.2Z" />
    </svg>
  );
}

function LifeBuoy(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.25" />
      <path d="m6.3 6.3 3.15 3.15M17.7 6.3l-3.15 3.15M6.3 17.7l3.15-3.15M17.7 17.7l-3.15-3.15" />
    </svg>
  );
}

function Briefcase(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <rect x="3.25" y="7" width="17.5" height="12" rx="2" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" />
      <path d="M3.25 12.5h17.5" />
    </svg>
  );
}

function Sparkle(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 3.5c.4 3.1 1 4.7 2.05 5.85 1.1 1.1 2.7 1.7 5.9 2.1-3.2.4-4.8 1-5.9 2.1-1.05 1.15-1.65 2.75-2.05 5.85-.4-3.1-1-4.7-2.05-5.85-1.1-1.1-2.7-1.7-5.9-2.1 3.2-.4 4.8-1 5.9-2.1C11 8.2 11.6 6.6 12 3.5Z" />
    </svg>
  );
}

function Mail(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <rect x="3.25" y="5.5" width="17.5" height="13" rx="2" />
      <path d="m3.75 7 8.25 5.5L20.25 7" />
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
