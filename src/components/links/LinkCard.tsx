import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { ArrowUpRight, linkIcons, type LinkIconName } from "@/components/links/icons";

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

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
    "group flex w-full min-h-16 items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    "active:scale-[0.98]",
    featured
      ? "border-accent/30 bg-accent-soft hover:border-accent/50"
      : "border-border bg-surface hover:border-accent/40 hover:bg-surface-alt",
  ].join(" ");

  const inner = (
    <>
      {Icon && (
        <span
          aria-hidden="true"
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            featured
              ? "bg-surface text-accent-strong"
              : "bg-accent-soft text-accent-strong",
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
          <span className="mt-0.5 block truncate text-xs text-muted">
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
