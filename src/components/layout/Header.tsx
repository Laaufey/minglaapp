"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import { useWaitlistModal } from "@/components/waitlist/WaitlistModalContext";

// Brand font (Helvetica World, per brand guidelines) for headings and UI
// labels — not loadable via next/font (commercial), so we fall back to the
// closest available system faces.
const headingFont = "[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif]";

// Overlays directly on the hero photograph, so it's transparent with white
// text rather than an opaque, persistently-sticky site bar. Nav links are
// removed for now — just the logo and the waitlist CTA.
export function Header() {
  const { open } = useWaitlistModal();

  return (
    <header className="relative z-20">
      <Container className="flex h-16 items-center justify-between md:h-20">
        <a
          href="#top"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src="/mingla-logo-white-transparent.png"
            alt={siteConfig.name}
            width={845}
            height={265}
            priority
            className="h-6 w-auto sm:h-7"
          />
        </a>

        <Button
          variant="blue"
          onClick={open}
          className={`${headingFont} px-4 py-2 text-xs sm:px-5 sm:py-2 sm:text-sm`}
        >
          Join waitlist
        </Button>
      </Container>
    </header>
  );
}
