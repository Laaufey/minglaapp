import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import {
  ArrowUpRight,
  cloudColorClass,
  linkIcons,
  type CloudColor,
  type LinkIconName,
} from "@/components/links/icons";

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

type LinkCardProps = {
  href: string;
  label: string;
  description?: string;
  badge?: string;
  icon?: LinkIconName;
  cloudColor: CloudColor;
};

export function LinkCard({
  href,
  label,
  description,
  badge,
  icon,
  cloudColor,
}: LinkCardProps) {
  const Icon = icon ? linkIcons[icon] : undefined;
  const external = isExternalHref(href);

  const className = [
    "group flex w-full min-h-[4.5rem] items-center gap-4 rounded-3xl bg-surface px-5 py-4 text-left sm:gap-5 sm:px-6 sm:py-5 lg:px-7",
    "shadow-[0_1px_3px_rgba(43,36,32,0.04)]",
    "transition-[transform,box-shadow] duration-150",
    "hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-16px_rgba(43,36,32,0.18)]",
    "active:translate-y-0 active:scale-[0.99]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong",
  ].join(" ");

  const inner = (
    <>
      {Icon && (
        <Icon
          aria-hidden="true"
          className={["h-8 w-8 shrink-0 sm:h-9 sm:w-9", cloudColorClass[cloudColor]].join(" ")}
        />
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
        className="h-4 w-4 shrink-0 text-accent transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
