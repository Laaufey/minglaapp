"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useWaitlistModal } from "@/components/waitlist/WaitlistModalContext";
import { joinWaitlist } from "@/lib/waitlist-actions";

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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        aria-describedby={descriptionId}
        className="relative w-full max-w-md rounded-2xl bg-[#faf8f4] p-6 shadow-xl sm:p-8"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#0f172a]/60 transition-colors hover:bg-black/5 hover:text-[#0f172a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9acde7]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="h-5 w-5"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {status === "success" || status === "duplicate" ? (
          <div role="status" className="py-4 text-center">
            <h2
              id={headingId}
              className="[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] text-2xl font-bold tracking-tight text-[#0f172a]"
            >
              {status === "duplicate" ? "You're already on the list." : "You're on the list."}
            </h2>
            <p id={descriptionId} className="mt-3 text-base text-[#334155]">
              {status === "duplicate"
                ? "No need to sign up twice — we'll be in touch when Mingla is ready."
                : "We'll be in touch."}
            </p>
            <button
              type="button"
              onClick={close}
              className="[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] mt-6 inline-flex items-center justify-center rounded-lg bg-[#9acde7] px-6 py-3 text-sm font-semibold text-[#0f172a] transition-[filter,transform] duration-150 hover:brightness-95 hover:-translate-y-px active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9acde7]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h2
              id={headingId}
              className="[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] pr-8 text-2xl font-bold tracking-tight text-[#0f172a]"
            >
              Be one of the first to Mingla.
            </h2>
            <p id={descriptionId} className="mt-2 text-base text-[#334155]">
              Join the waitlist and we&apos;ll let you know the moment Mingla
              opens up.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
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

              <label
                htmlFor={emailId}
                className="[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] text-sm font-medium text-[#0f172a]"
              >
                Email address
              </label>
              <input
                ref={emailInputRef}
                id={emailId}
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={status === "error"}
                aria-describedby={status === "error" ? errorId : undefined}
                className="w-full rounded-lg border border-[#e2e8f0] bg-white px-4 py-3 text-sm text-[#0f172a] placeholder:text-[#64748b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9acde7]"
              />
              {status === "error" && errorMessage && (
                <p id={errorId} role="alert" className="text-sm text-red-600">
                  {errorMessage}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "loading"}
                aria-busy={status === "loading"}
                className="[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#9acde7] px-6 py-3 text-sm font-semibold text-[#0f172a] transition-[filter,transform] duration-150 hover:brightness-95 hover:-translate-y-px active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9acde7] disabled:cursor-not-allowed disabled:opacity-60"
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
                {status === "loading" ? "Joining…" : "Join the waitlist"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
