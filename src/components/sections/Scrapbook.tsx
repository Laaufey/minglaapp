"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Quote } from "@/components/ui/Quote";
import type { ScrapbookPhoto } from "@/lib/scrapbook-photos";

function Cloud(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="#9acde7" {...props}>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  );
}

const SLIDE_DISTANCE = 70; // px the whole row slides up into place
const SLIDE_LEAD = 300; // px head start before the section is on screen
const SLIDE_RANGE = 480; // px of scroll the slide-in plays out over
const AUTOPLAY_SPEED = 0.7; // px per frame once settled

export function Scrapbook({ photos }: { photos: ScrapbookPhoto[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const dragState = useRef<{ startX: number; startScrollLeft: number } | null>(
    null,
  );
  const settledRef = useRef(false);
  const hoverPausedRef = useRef(false);

  // Vertical slide, directly tied to scroll position and fully reversible:
  // scrolling down slides the row up into place, scrolling back up slides
  // it back down.
  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    function apply(progress: number) {
      const y = (1 - progress) * SLIDE_DISTANCE;
      track!.style.transform = `translateY(${y}px)`;
      settledRef.current = progress >= 0.97;
    }

    if (prefersReducedMotion) {
      apply(1);
      return;
    }

    let ticking = false;
    function update() {
      ticking = false;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const start = window.innerHeight + SLIDE_LEAD;
      const traveled = start - rect.top;
      const progress = Math.min(1, Math.max(0, traveled / SLIDE_RANGE));
      apply(progress);
    }

    function onScrollOrResize() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  // Endless horizontal autoplay once settled — rolls left continuously,
  // wrapping seamlessly (3 looped copies of the photo list, recentred every
  // frame) so it can scroll forever in either direction. Pauses while the
  // visitor is dragging or hovering, and is fully skipped for reduced
  // motion.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || photos.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let oneSetWidth = 0;
    // Tracked separately from track.scrollLeft (a float, not rounded on
    // every read like the DOM property is) so a sub-pixel-per-frame speed
    // actually accumulates instead of being truncated away each frame.
    let position = 0;

    function measure() {
      oneSetWidth = track!.scrollWidth / 3;
      if (position < oneSetWidth * 0.5) {
        position = oneSetWidth;
        track!.scrollLeft = position;
      }
    }
    measure();
    window.addEventListener("resize", measure);

    function onEnter() {
      hoverPausedRef.current = true;
    }
    function onLeave() {
      hoverPausedRef.current = false;
    }
    track.addEventListener("mouseenter", onEnter);
    track.addEventListener("mouseleave", onLeave);

    let rafId: number;
    function frame() {
      if (dragState.current) {
        // Manual drag writes track.scrollLeft directly — stay in sync so
        // there's no jump back once the drag ends.
        position = track!.scrollLeft;
      } else {
        if (
          !prefersReducedMotion &&
          settledRef.current &&
          !hoverPausedRef.current
        ) {
          position += AUTOPLAY_SPEED;
        }
        if (oneSetWidth > 0) {
          if (position < oneSetWidth * 0.5) {
            position += oneSetWidth;
          } else if (position > oneSetWidth * 1.5) {
            position -= oneSetWidth;
          }
        }
        track!.scrollLeft = position;
      }
      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
      track.removeEventListener("mouseenter", onEnter);
      track.removeEventListener("mouseleave", onLeave);
    };
  }, [photos]);

  // Mouse drag-to-scroll, so the carousel is swipeable with a mouse too
  // (touch/trackpad already scroll it natively).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function onPointerDown(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      dragState.current = {
        startX: event.clientX,
        startScrollLeft: track!.scrollLeft,
      };
      track!.setPointerCapture(event.pointerId);
      track!.classList.add("cursor-grabbing");
    }
    function onPointerMove(event: PointerEvent) {
      if (!dragState.current) return;
      track!.scrollLeft =
        dragState.current.startScrollLeft -
        (event.clientX - dragState.current.startX);
    }
    function onPointerUp(event: PointerEvent) {
      dragState.current = null;
      track!.releasePointerCapture(event.pointerId);
      track!.classList.remove("cursor-grabbing");
    }

    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", onPointerUp);
    track.addEventListener("pointercancel", onPointerUp);
    return () => {
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", onPointerUp);
      track.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  if (photos.length === 0) return null;

  // Three looped copies for a seamless infinite scroll in either direction.
  const loopPhotos = [...photos, ...photos, ...photos];

  return (
    <section
      id="scrapbook"
      className="relative bg-[#faf8f4] pb-10 pt-8 sm:pb-12 sm:pt-10"
    >
      {/* Full-bleed, swipeable, endlessly auto-scrolling carousel. Slides
          up into place as the section is scrolled into view (reversible),
          then rolls itself gently to the left once settled — drag/hover
          pauses the autoplay. */}
      <div ref={stageRef} className="relative">
        <ul
          ref={trackRef}
          className="no-scrollbar mt-0 flex w-full cursor-grab touch-pan-x list-none items-center gap-4 overflow-x-auto px-4 py-12 select-none sm:mt-2 sm:gap-5 sm:px-6 sm:py-14"
          style={{ transform: `translateY(${SLIDE_DISTANCE}px)` }}
        >
          {loopPhotos.map((photo, i) => (
            <li key={`${photo.id}-${i}`} className="shrink-0">
              <div className="relative aspect-square w-[clamp(160px,22vw,260px)] overflow-hidden rounded-2xl bg-[#ede4d6] shadow-[0_10px_24px_-16px_rgba(15,23,42,0.3)]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 640px) 260px, 45vw"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Container>
        <Quote
          size="sm"
          color="text-[#334155]"
          className="mx-auto mt-2 max-w-xl sm:mt-4"
        >
          For the places you want to go, the things you want to try, and the
          people you’re yet to meet.
        </Quote>
        <div className="mt-5 flex justify-center">
          <Cloud className="h-8 w-8" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
