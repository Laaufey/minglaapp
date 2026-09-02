"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import { Button } from "@/components/ui/Button";
import { useWaitlistModal } from "@/components/waitlist/WaitlistModalContext";
import type { HeroPhoto } from "@/lib/hero-photos";

// Brand fonts, per brand guidelines: Helvetica World (sans, headings/UI —
// not loadable via next/font since it's commercial, so we fall back to the
// closest system faces) and Cormorant Garamond (serif, emotional headlines).
const headingFont = "[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif]";
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const HEADLINE = "Meet someone. Discover something. Create a connection.";

// Desktop staggered dual-panel slideshow timing: both panels cycle on an
// 8s beat, but the left panel's first change happens early at 4s (half a
// beat in) so the two panels are always 4s out of phase and never change
// together.
const LEFT_START_DELAY_MS = 4000;
const RIGHT_START_DELAY_MS = 8000;
const PANEL_INTERVAL_MS = 8000;

// Mobile single-panel slideshow pace — the one obvious place to retune it
// (e.g. from 6000 to 4000) later.
const MOBILE_SLIDE_INTERVAL_MS = 6000;

const CROSSFADE_MS = 1300;

function AppleMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 384 512" fill="currentColor" {...props}>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

function AppStoreBadge({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${headingFont} inline-flex w-44 items-center justify-center gap-2.5 rounded-lg bg-black px-4 py-2.5 text-white transition-transform duration-150 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9acde7]`}
    >
      <AppleMark className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[10px] text-white/80">Download on the</span>
        <span className="mt-1 text-sm font-semibold">App Store</span>
      </span>
    </button>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");

    function handleChange(event: MediaQueryListEvent) {
      setReduced(event.matches);
    }

    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);

  return reduced;
}

// Drives the two independent desktop panels off a single shared counter, so
// whichever panel transitions next always gets the next photo in sequence —
// guaranteeing the two panels' current photos are always adjacent draws
// from that sequence and therefore never the same image.
function useDesktopSlideshow(photos: HeroPhoto[], reducedMotion: boolean) {
  const count = photos.length;
  const initialCounter = count > 1 ? 2 % count : 0;

  const [leftIndex, setLeftIndex] = useState(0);
  const [rightIndex, setRightIndex] = useState(count > 1 ? 1 : 0);
  const [pendingIndex, setPendingIndex] = useState(initialCounter);
  const counterRef = useRef(initialCounter);

  useEffect(() => {
    if (reducedMotion || count < 2) return;

    let leftTimer: ReturnType<typeof setTimeout>;
    let rightTimer: ReturnType<typeof setTimeout>;

    function drawNext() {
      const value = counterRef.current;
      counterRef.current = (counterRef.current + 1) % count;
      setPendingIndex(counterRef.current);
      return value;
    }

    function scheduleLeft(delay: number) {
      leftTimer = setTimeout(() => {
        setLeftIndex(drawNext());
        scheduleLeft(PANEL_INTERVAL_MS);
      }, delay);
    }

    function scheduleRight(delay: number) {
      rightTimer = setTimeout(() => {
        setRightIndex(drawNext());
        scheduleRight(PANEL_INTERVAL_MS);
      }, delay);
    }

    scheduleLeft(LEFT_START_DELAY_MS);
    scheduleRight(RIGHT_START_DELAY_MS);

    // On resume, restart the schedule fresh from "now" rather than trying
    // to resume mid-interval — simple, and avoids firing a batch of missed
    // transitions at once.
    function handleVisibilityChange() {
      clearTimeout(leftTimer);
      clearTimeout(rightTimer);
      if (!document.hidden) {
        scheduleLeft(LEFT_START_DELAY_MS);
        scheduleRight(RIGHT_START_DELAY_MS);
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      clearTimeout(leftTimer);
      clearTimeout(rightTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [count, reducedMotion]);

  return { leftIndex, rightIndex, pendingIndex };
}

function useMobileSlideshow(photos: HeroPhoto[], reducedMotion: boolean) {
  const count = photos.length;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion || count < 2) return;

    let timer: ReturnType<typeof setInterval>;

    function start() {
      timer = setInterval(() => {
        setIndex((prev) => (prev + 1) % count);
      }, MOBILE_SLIDE_INTERVAL_MS);
    }

    start();

    function handleVisibilityChange() {
      clearInterval(timer);
      if (!document.hidden) start();
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [count, reducedMotion]);

  return index;
}

type Layer = { key: number; photo: HeroPhoto };

// Renders the currently-shown photo plus (briefly) the one it's replacing,
// stacked absolutely so the outgoing photo stays visible underneath while
// the incoming one crossfades in over it — never an empty frame between.
function SlidePanel({
  photos,
  index,
  sizes,
  priority = false,
  preloadIndex,
}: {
  photos: HeroPhoto[];
  index: number;
  sizes: string;
  priority?: boolean;
  preloadIndex?: number;
}) {
  const [layers, setLayers] = useState<Layer[]>(() => {
    const photo = photos[index];
    return photo ? [{ key: 0, photo }] : [];
  });
  const keyRef = useRef(1);
  const prevIndexRef = useRef(index);

  useEffect(() => {
    if (prevIndexRef.current === index) return;
    prevIndexRef.current = index;

    const photo = photos[index];
    if (!photo) return;

    const key = keyRef.current++;
    setLayers((prev) => [...prev, { key, photo }]);

    const timer = setTimeout(() => {
      setLayers((prev) => prev.filter((layer) => layer.key === key));
    }, CROSSFADE_MS + 150);

    return () => clearTimeout(timer);
  }, [index, photos]);

  const effectivePreloadIndex =
    preloadIndex ??
    (photos.length > 1 ? (index + 1) % photos.length : undefined);
  const preloadPhoto =
    typeof effectivePreloadIndex === "number" && effectivePreloadIndex !== index
      ? photos[effectivePreloadIndex]
      : undefined;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {layers.map((layer) => (
        <Image
          key={layer.key}
          src={layer.photo.src}
          alt={layer.photo.alt}
          fill
          priority={priority && layer.key === 0}
          sizes={sizes}
          className={`absolute inset-0 object-cover ${
            layer.key === 0 ? "" : "animate-hero-crossfade"
          }`}
        />
      ))}
      {preloadPhoto && (
        <Image
          key={`preload-${preloadPhoto.src}`}
          src={preloadPhoto.src}
          alt=""
          aria-hidden="true"
          fill
          sizes={sizes}
          className="absolute inset-0 object-cover opacity-0"
        />
      )}
    </div>
  );
}

export function Hero({ photos }: { photos: HeroPhoto[] }) {
  const { open } = useWaitlistModal();
  const reducedMotion = usePrefersReducedMotion();
  const { leftIndex, rightIndex, pendingIndex } = useDesktopSlideshow(
    photos,
    reducedMotion,
  );
  const mobileIndex = useMobileSlideshow(photos, reducedMotion);

  return (
    <section id="top" className="relative h-dvh bg-[#faf8f4]">
      <div className="relative h-full w-full overflow-hidden">
        {photos.length === 0 ? (
          <div className="absolute inset-0 bg-[#0f172a]" />
        ) : (
          <>
            <div className="absolute inset-0 hidden lg:flex">
              <div className="relative h-full w-1/2 overflow-hidden">
                <SlidePanel
                  photos={photos}
                  index={leftIndex}
                  sizes="50vw"
                  priority
                  preloadIndex={pendingIndex}
                />
              </div>
              <div className="relative h-full w-1/2 overflow-hidden">
                <SlidePanel
                  photos={photos}
                  index={rightIndex}
                  sizes="50vw"
                  priority
                  preloadIndex={pendingIndex}
                />
              </div>
            </div>

            <div className="absolute inset-0 lg:hidden">
              <SlidePanel
                photos={photos}
                index={mobileIndex}
                sizes="100vw"
                priority
              />
            </div>
          </>
        )}

        {/* Localized contrast gradient: strongest directly behind the logo,
            copy and CTAs, fading into the photographs — deliberately not a
            hero-wide overlay, so it reads consistently across light and
            dark images without darkening the whole frame. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[85%] w-[94%] max-w-2xl rounded-full bg-radial from-black/60 via-black/25 to-transparent blur-3xl sm:h-[75%]" />
        </div>

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <Image
            src="/mingla-logo-white-transparent.png"
            alt="Mingla"
            width={845}
            height={265}
            priority
            className="h-11 w-auto sm:h-13"
          />

          <h1
            className={`${cormorant.className} mt-8 max-w-xs text-2xl font-medium tracking-tight text-balance text-white sm:mt-9 sm:max-w-lg sm:text-3xl md:text-4xl`}
          >
            {HEADLINE}
          </h1>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <AppStoreBadge onClick={open} />
            <Button
              variant="blue"
              onClick={open}
              className={`${headingFont} w-44 px-6 py-3`}
            >
              Join the waitlist
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
