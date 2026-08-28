import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { ArrowUpRight, cloudTint, linkIcons, type LinkIconName } from "@/components/links/icons";

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

const chipTintClass: Record<"blue" | "pink" | "yellow" | "beige", string> = {
  blue: "bg-[var(--cloud-blue)]/25",
  pink: "bg-[var(--cloud-pink)]/25",
  yellow: "bg-[var(--cloud-yellow)]/30",
  beige: "bg-[var(--cloud-beige)]/50",
};

type LinkCardProps = {
  href: string;
  label: string;
  description?: string;
  badge?: string;
  icon?: LinkIconName;
  featured?: boolean;
};

export function LinkCard({
  href,
  label,
  description,
  badge,
  icon,
  featured = false,
}: LinkCardProps) {
  const Icon = icon ? linkIcons[icon] : undefined;
  const external = isExternalHref(href);

  const className = [
    "group flex w-full min-h-16 items-center gap-4 rounded-2xl border px-4 py-3.5 text-left",
    "transition-[color,background-color,border-color,box-shadow,transform] duration-150",
    "shadow-[0_1px_2px_rgba(43,36,32,0.05)]",
    "hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_rgba(168,54,86,0.45)]",
    "active:translate-y-0 active:scale-[0.98] active:shadow-[0_1px_2px_rgba(43,36,32,0.05)]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong",
    featured
      ? "border-accent-strong/40 bg-accent-soft/50 hover:border-accent-strong/60"
      : "border-border bg-surface hover:border-accent/40",
  ].join(" ");

  const inner = (
    <>
      {Icon && (
        <span
          aria-hidden="true"
          className={[
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-accent-strong",
            icon ? chipTintClass[cloudTint[icon]] : "",
          ].join(" ")}
        >
          <Icon className="h-5 w-5" />
        </span>
      )}

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate text-sm font-semibold text-ink">
            {label}
          </span>
          {badge && (
            <span className="shrink-0 rounded-full bg-accent-strong px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-surface">
              {badge}
            </span>
          )}
        </span>
        {description && (
          <span className="mt-0.5 line-clamp-2 text-xs text-ink-soft">
            {description}
          </span>
        )}
      </span>

      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </>
  );

  if (external) {
    const props: AnchorHTMLAttributes<HTMLAnchorElement> = {
      href,
      target: "_blank",
      rel: "noopener noreferrer",
    };
    return (
      <a className={className} {...props}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
