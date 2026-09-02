"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Cormorant_Garamond } from "next/font/google";
import { Button } from "@/components/ui/Button";
import { useWaitlistModal } from "@/components/waitlist/WaitlistModalContext";
import { joinWaitlist } from "@/lib/waitlist-actions";

// Brand fonts, matching the hero: Helvetica World for body copy/inputs/
// buttons (system fallback — it's a commercial font, not loadable via
// next/font) and Cormorant Garamond for the emotional headline and the
// small italic reassurance line.
const headingFont = "[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif]";
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

type Status = "idle" | "loading" | "success" | "duplicate" | "error";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Gate component: only mounts the actual dialog while open, so it always
// mounts with fresh state instead of needing an effect to reset it.
export function WaitlistModal() {
  const { isOpen } = useWaitlistModal();
  if (!isOpen) return null;
  return <WaitlistDialog />;
}

// The one permitted decorative detail — a single Mingla cloud, very low
// opacity, clipped into the bottom corner by the panel's overflow-hidden.
function Cloud(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  );
}

function WaitlistDialog() {
  const { close } = useWaitlistModal();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const emailId = useId();
  const honeypotId = useId();
  const headingId = useId();
  const descriptionId = useId();
  const errorId = useId();

  const dialogRef = useRef<HTMLDivElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Focus management: move focus in on mount, trap it while open, and give
  // it back to whatever triggered the modal when it unmounts.
  useEffect(() => {
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    emailInputRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) return;

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocusedRef.current?.focus();
    };
  }, [close]);

  function handleBackdropClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) close();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMessage(null);

    const formData = new FormData(event.currentTarget);

    try {
      const result = await joinWaitlist(formData);
      if (result.status === "error") {
        setErrorMessage(result.message);
      }
      setStatus(result.status);
    } catch (error) {
      console.error("Waitlist submission failed", error);
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div
      className="animate-modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center bg-[#2b2420]/45 p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        aria-describedby={descriptionId}
        className="animate-modal-panel-enter relative w-full max-w-sm overflow-hidden rounded-2xl bg-[#faf8f4] p-6 shadow-[0_24px_60px_-30px_rgba(43,36,32,0.35)] sm:p-8"
      >
        <Cloud
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 text-[#9acde7]/10"
        />

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-[#2b2420]/50 transition-colors hover:bg-black/5 hover:text-[#2b2420] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9acde7]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            className="h-4 w-4"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="relative">
          <p
            className={`${headingFont} text-sm font-bold tracking-tight text-[#2b2420]`}
          >
            Mingla.
          </p>

          {status === "success" || status === "duplicate" ? (
            <div role="status" className="pt-8 text-left">
              <h2
                id={headingId}
                className={`${cormorant.className} text-4xl font-medium tracking-tight text-[#2b2420]`}
              >
                {status === "duplicate"
                  ? "You’re already on the list."
                  : "You’re on the list."}
              </h2>
              <p
                id={descriptionId}
                className={`${headingFont} mt-3 text-base text-[#5c5147]`}
              >
                {status === "duplicate"
                  ? "We already have your email. We’ll be in touch when Mingla is ready."
                  : "We’ll be in touch when your next experience is ready."}
              </p>
              <Button
                variant="blue"
                onClick={close}
                className={`${headingFont} mt-6 w-full sm:w-auto`}
              >
                Done
              </Button>
            </div>
          ) : (
            <>
              <h2
                id={headingId}
                className={`${cormorant.className} pr-8 pt-8 text-4xl font-medium tracking-tight text-[#2b2420]`}
              >
                Come along.
              </h2>
              <p
                id={descriptionId}
                className={`${headingFont} mt-3 text-base text-[#5c5147]`}
              >
                Join the early access list and be part of what’s next.{" "}
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col gap-4"
              >
                {/* Honeypot — hidden from sighted and screen-reader users alike,
                    but still present in the DOM for bots that fill every field
                    blindly. A real visitor will never populate this. */}
                <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor={honeypotId}>Company</label>
                  <input
                    id={honeypotId}
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label htmlFor={emailId} className="sr-only">
                    Email address
                  </label>
                  <input
                    ref={emailInputRef}
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    placeholder="Your email address"
                    autoComplete="email"
                    aria-invalid={status === "error"}
                    aria-describedby={status === "error" ? errorId : undefined}
                    className={`${headingFont} w-full border-0 border-b border-[#e7dcc7] bg-transparent px-0 py-2 text-base text-[#2b2420] placeholder:text-[#786b5d] focus:border-b-2 focus:border-[#9acde7] focus:outline-none`}
                  />
                  {status === "error" && errorMessage && (
                    <p
                      id={errorId}
                      role="alert"
                      className="mt-2 text-xs text-red-600"
                    >
                      {errorMessage}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="blue"
                  disabled={status === "loading"}
                  aria-busy={status === "loading"}
                  className={`${headingFont} w-full self-stretch sm:w-auto sm:self-start`}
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
                  {status === "loading" ? (
                    "Joining…"
                  ) : (
                    <>
                      Join the list <span aria-hidden="true">→</span>
                    </>
                  )}
                </Button>
              </form>

              <p
                className={`${cormorant.className} mt-4 text-sm italic text-[#786b5d]`}
              >
                No spam. Only launch news and early invitations.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
