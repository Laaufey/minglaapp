import type { SocialLink } from "@/lib/links-config";
import { socialIcons, type SocialIconName } from "@/components/links/icons";

const tintByIcon: Record<SocialIconName, { bg: string; hover: string }> = {
  linkedin: {
    bg: "bg-[var(--cloud-blue)]/25",
    hover: "hover:border-[var(--cloud-blue)]/50 hover:text-[var(--cloud-blue)]",
  },
  instagram: {
    bg: "bg-[var(--cloud-pink)]/25",
    hover: "hover:border-accent/40 hover:text-accent-strong",
  },
  website: {
    bg: "bg-[var(--cloud-yellow)]/30",
    hover: "hover:border-[var(--cloud-yellow)]/60 hover:text-[var(--cloud-yellow)]",
  },
  tiktok: {
    bg: "bg-[var(--cloud-beige)]/50",
    hover: "hover:border-[var(--cloud-beige)]/70 hover:text-[var(--cloud-beige)]",
  },
};

export function SocialLinks({ links }: { links: SocialLink[] }) {
  if (links.length === 0) return null;

  return (
    <ul className="flex items-center gap-3">
      {links.map((link) => {
        const Icon = socialIcons[link.icon];
        const tint = tintByIcon[link.icon];
        return (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={[
                "flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink-soft",
                "transition-[color,background-color,border-color,transform] duration-150",
                "active:scale-[0.96]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong",
                tint.bg,
                tint.hover,
              ].join(" ")}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
