import type { SocialLink } from "@/lib/links-config";
import { socialIcons } from "@/components/links/icons";

const tintRotation = [
  "bg-[var(--cloud-blue)]/25",
  "bg-[var(--cloud-pink)]/25",
  "bg-[var(--cloud-yellow)]/30",
] as const;

export function SocialLinks({ links }: { links: SocialLink[] }) {
  if (links.length === 0) return null;

  return (
    <ul className="flex items-center gap-3">
      {links.map((link, index) => {
        const Icon = socialIcons[link.icon];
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
                "hover:border-accent/40 hover:text-accent-strong active:scale-[0.96]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong",
                tintRotation[index % tintRotation.length],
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
