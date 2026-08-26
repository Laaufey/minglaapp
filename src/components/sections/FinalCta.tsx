"use client";

import { useId, useState } from "react";
import { Container } from "@/components/ui/Container";

type Status = "idle" | "loading" | "success";

export function FinalCta() {
  const [status, setStatus] = useState<Status>("idle");
  const emailId = useId();

  // Placeholder submit handler — wire up to a real signup endpoint later.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 900);
  }

  return (
    <section
      id="get-started"
      className="scroll-mt-24 py-20 sm:py-24"
      aria-labelledby="get-started-heading"
    >
      <Container className="rounded-2xl bg-ink px-6 py-16 text-center sm:px-16">
        <h2
          id="get-started-heading"
          className="text-3xl font-semibold tracking-tight text-surface sm:text-4xl"
        >
          Bring your team into one workspace
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-surface/75 text-pretty">
          Start your free 14-day trial. No credit card required.
        </p>

        <div className="mx-auto mt-10 max-w-md">
          {status === "success" ? (
            <p
              role="status"
              className="rounded-lg bg-surface/10 px-4 py-3 text-sm font-medium text-surface"
            >
              You&apos;re on the list — check your inbox to confirm.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate={false}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor={emailId} className="sr-only">
                Work email
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                autoComplete="email"
                className="w-full rounded-lg border border-surface/20 bg-surface/10 px-4 py-3 text-sm text-surface placeholder:text-surface/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                aria-busy={status === "loading"}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 animate-spin motion-reduce:animate-none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z"
                    />
                  </svg>
                )}
                {status === "loading" ? "Submitting…" : "Get started"}
              </button>
            </form>
          )}
          <p className="mt-4 text-xs text-surface/60">
            We&apos;ll never share your email. Unsubscribe anytime.
          </p>
        </div>
      </Container>
    </section>
  );
}
