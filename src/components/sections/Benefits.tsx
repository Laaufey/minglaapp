import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type Benefit = {
  title: string;
  description: string;
  icon: ReactNode;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "h-6 w-6",
};

const benefits: Benefit[] = [
  {
    title: "Unified planning",
    description:
      "Roadmaps, tasks, and docs live in one place, so your team always knows what's next and why.",
    icon: (
      <svg {...iconProps}>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: "Real-time collaboration",
    description:
      "Comment, assign, and resolve in context — no more digging through separate chat threads.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-4.5 4v-4H5.5A1.5 1.5 0 0 1 4 14.5v-9Z" />
      </svg>
    ),
  },
  {
    title: "Automatic organization",
    description:
      "Mingla groups related work and surfaces what needs attention, so nothing gets lost.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3v3M12 18v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M3 12h3M18 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
        <circle cx="12" cy="12" r="3.25" />
      </svg>
    ),
  },
  {
    title: "Clear insights",
    description:
      "Lightweight progress summaries keep everyone aligned without extra status meetings.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 20V10M12 20V4M20 20v-7" />
      </svg>
    ),
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-24 py-20 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Everything your team needs, nothing it doesn&apos;t
          </h2>
          <p className="mt-4 text-lg text-ink-soft text-pretty">
            Mingla replaces a handful of disconnected tools with one focused
            workspace built for how teams actually work.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
                {benefit.icon}
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-soft text-pretty">
                  {benefit.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
