import { Container } from "@/components/ui/Container";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "We replaced three separate tools with Mingla in a single afternoon. Our team finally has one place to look for the truth.",
    name: "Priya Nair",
    role: "Head of Product, Fieldstone",
    initials: "PN",
  },
  {
    quote:
      "The setup took minutes, not weeks. Adoption was instant because it fits how we already worked, just without the friction.",
    name: "Marcus Webb",
    role: "Engineering Manager, Loom & Co.",
    initials: "MW",
  },
  {
    quote:
      "Status meetings dropped by half. Everyone can see progress at a glance, so updates happen asynchronously now.",
    name: "Elena Torres",
    role: "COO, Northbound",
    initials: "ET",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-border bg-surface-alt py-20 sm:py-24"
    >
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Trusted by focused teams
          </h2>
          <p className="mt-4 text-lg text-ink-soft text-pretty">
            Teams switch to Mingla when their tools stop keeping up with how
            they actually work.
          </p>
        </div>

        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <figure className="flex h-full flex-col">
                <blockquote className="flex-1 text-base text-ink-soft text-pretty">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-surface"
                  >
                    {testimonial.initials}
                  </span>
                  <span className="text-sm">
                    <cite className="block font-semibold not-italic text-ink">
                      {testimonial.name}
                    </cite>
                    <span className="block text-muted">
                      {testimonial.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
