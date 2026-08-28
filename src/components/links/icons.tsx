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
 * The single cloud silhouette used for every link card. Per brand
 * direction the cards no longer carry per-link iconography — one flat,
 * solid cloud shape, distinguished only by which brand hue fills it.
 */
function Cloud(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  );
}

function Envelope(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.5 7 7.5 6 7.5-6" />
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

function Instagram(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="16.2" cy="7.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Website(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16" />
      <path d="M12 4c2.5 2.3 3.8 5 3.8 8s-1.3 5.7-3.8 8c-2.5-2.3-3.8-5-3.8-8s1.3-5.7 3.8-8Z" />
    </svg>
  );
}

function TikTok(props: IconProps) {
  return (
    <svg {...strokeProps} {...props}>
      <path d="M13.5 4v10.6a3.4 3.4 0 1 1-3.4-3.4c.3 0 .6 0 .9.1" />
      <path d="M13.5 4c.4 2.3 2.1 4 4.4 4.3" />
    </svg>
  );
}

export const linkIcons = {
  cloud: Cloud,
  mail: Envelope,
} as const;

export const socialIcons = {
  linkedin: LinkedIn,
  instagram: Instagram,
  website: Website,
  tiktok: TikTok,
} as const;

export { ArrowUpRight };

export type LinkIconName = keyof typeof linkIcons;
export type SocialIconName = keyof typeof socialIcons;

/**
 * Each link card's cloud is coloured by its position in the list (not by
 * what the link is), cycling through the brand palette: pink, blue,
 * sandy beige, golden yellow, pink, ...
 */
export const cloudColorSequence = ["blue", "yellow", "pink", "beige"] as const;
export type CloudColor = (typeof cloudColorSequence)[number];

export const cloudColorClass: Record<CloudColor, string> = {
  pink: "text-[var(--cloud-pink)]",
  blue: "text-[var(--cloud-blue)]",
  beige: "text-[var(--cloud-beige)]",
  yellow: "text-[var(--cloud-yellow)]",
};
