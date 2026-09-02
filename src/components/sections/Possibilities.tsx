"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Highlight, Quote } from "@/components/ui/Quote";
import { useWaitlistModal } from "@/components/waitlist/WaitlistModalContext";

// Brand font (Helvetica World, per brand guidelines) for card titles/body —
// not loadable via next/font (commercial), so we fall back to the closest
// available system faces.
const headingFont = "[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif]";

type Possibility = {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
};

// Reuses the same photo set as the Scrapbook carousel below (/public/imgs),
// picked for variety rather than a 1:1 theme match.
const POSSIBILITIES: Possibility[] = [
  {
    id: "coffee",
    src: "/imgs/img3.jpg",
    alt: "Playful shadow silhouettes of hands reaching toward two cups of coffee on a green outdoor table",
    title: "Coffee with someone new",
    description: "Find someone who also wants to try that new café.",
  },
  {
    id: "try-something-new",
    src: "/imgs/img9.jpg",
    alt: "A tennis racket and two balls resting on a clay court in dramatic afternoon shadow",
    title: "Try something new",
    description:
      "Discover a class, a hobby, or something you’ve always wanted to do.",
  },
  {
    id: "explore",
    src: "/imgs/img10.jpg",
    alt: "Sunset seen through an airplane window, the sun low over a pink and orange sky",
    title: "Explore somewhere new",
    description:
      "Find people to explore with, whether you’re travelling or right at home.",
  },
  {
    id: "host",
    src: "/imgs/img8.jpg",
    alt: "A motion-blurred toast of wine glasses at a candlelit dinner table with white roses",
    title: "Host an experience",
    description: "Have an idea? Bring people together and make it happen.",
  },
  {
    id: "find-your-people",
    src: "/imgs/img2.jpg",
    alt: "A group of friends floating together on surfboards in turquoise ocean water, seen from above",
    title: "Find your people",
    description:
      "Connect with women who share your interests and your way of life.",
  },
  {
    id: "trip",
    src: "/imgs/img4.jpg",
    alt: "Two friends laughing mid-air in ski gear against a bright blue winter sky",
    title: "Make it a trip",
    description: "Turn a weekend away into one with new friends along for it.",
  },
];

export function Possibilities() {
  const { open } = useWaitlistModal();

  return (
    <section
      id="possibilities"
      aria-labelledby="possibilities-heading"
      className="relative bg-[#faf8f4] py-16 sm:py-10"
    >
      <Container>
        <Quote
          as="h2"
          id="possibilities-heading"
          size="lg"
          className="mx-auto max-w-2xl py-10"
        >
          What could <Highlight>Mingla</Highlight> look like for you?
        </Quote>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {POSSIBILITIES.map((item) => (
            <div key={item.id}>
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-[#ede4d6]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3
                className={`${headingFont} mt-4 text-lg font-semibold text-[#0f172a]`}
              >
                {item.title}
              </h3>
              <p className={`${headingFont} mt-1 text-sm text-[#5c5147]`}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <Quote size="xl" className="mx-auto mt-16 max-w-2xl sm:mt-20">
          Whatever you’re into, there’s probably{" "}
          <Highlight>someone else</Highlight> into it too.
        </Quote>

        <div className="mt-8 flex justify-center">
          <Button
            variant="blue"
            onClick={open}
            className={`${headingFont} px-6 py-3`}
          >
            Find your people <span aria-hidden="true">→</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
