import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section id="top" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Now in open beta
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">
            Plan together. Ship faster.
          </h1>
          <p className="mt-6 text-lg text-ink-soft text-pretty">
            Mingla brings your team&apos;s plans, conversations, and work
            into one calm, focused workspace — so nothing falls through the
            cracks.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href="#get-started">Start free trial</Button>
            <a
              href="#benefits"
              className="inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-3 text-sm font-semibold text-ink transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              See how it works
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <p className="mt-6 text-sm text-muted">
            No credit card required · Free for 14 days
          </p>
        </div>

        <div className="relative">
          <Image
            src="/hero-illustration.svg"
            alt="Preview of the Mingla workspace showing a project board and activity summary"
            width={960}
            height={720}
            priority
            className="h-auto w-full rounded-2xl border border-border shadow-sm"
          />
        </div>
      </Container>
    </section>
  );
}
