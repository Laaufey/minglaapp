import { siteConfig } from "@/lib/site-config";

export function LinksFooter() {
  return (
    <footer className="mt-10 flex flex-col items-center gap-1 text-center">
      <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
        <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-sm bg-accent" />
        {siteConfig.name}
      </span>
      <span className="text-xs text-muted">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </span>
    </footer>
  );
}
