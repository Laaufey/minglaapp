import type { ElementType, ReactNode } from "react";
import { Cormorant_Garamond } from "next/font/google";
import { Container } from "@/components/ui/Container";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export type QuoteSize = "sm" | "md" | "lg" | "xl";
export type QuoteAlign = "left" | "center" | "right";

const sizeClasses: Record<QuoteSize, string> = {
  sm: "text-xl sm:text-2xl",
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl sm:text-4xl",
  xl: "text-4xl sm:text-5xl",
};

const alignClasses: Record<QuoteAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

// Horizontal placement of the text block within the section, in section
// mode — kept in step with `align` so "right-align the quote" also moves
// where it sits across the full-width band, not just the text inside it.
const justifyClasses: Record<QuoteAlign, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

type QuoteProps = {
  children: ReactNode;
  /** Element/tag to render as — defaults to a plain paragraph. */
  as?: ElementType;
  size?: QuoteSize;
  align?: QuoteAlign;
  id?: string;
  /** Text color utility, e.g. `text-[#334155]` for a softer statement. */
  color?: string;
  /** Extra classes — e.g. `mx-auto max-w-xl` to constrain line length when centered. */
  className?: string;
  /** Render as a full-width standalone section — background color, the
   * text vertically (and horizontally, per `align`) centered within it,
   * and padding around it — instead of just the bare text element. */
  section?: boolean;
  /** Background color utility for the section, e.g. `bg-[#9acde7]`. Only used when `section` is true. */
  background?: string;
  /** Vertical padding utility for the section, e.g. `py-24`. Defaults to a
   * moderate `py-10 sm:py-12` — deliberately not a fixed height, since a
   * long quote needs more room than a short one; the section always sizes
   * to its content plus this padding. */
  padding?: string;
  /** Extra classes for the outer <section> in section mode — e.g. a fixed min-height, or a border. */
  sectionClassName?: string;
};

// Shared "emotional statement" text style used across sections (hero
// sub-lines, section headings, closing taglines) — Cormorant Garamond,
// resizable and alignable, with <Highlight> below for accenting a word or
// phrase within it. Compose rather than configure: wrap the piece you want
// accented instead of passing a "word to highlight" prop, so any part of
// the text (or multiple parts) can be picked out.
//
// Color is its own prop rather than something to override via `className`
// — two `text-[...]` utilities in one class string race on Tailwind's
// generation order, not DOM order, so the "later" one isn't guaranteed to
// win. Keeping color singular avoids that.
export function Quote({
  children,
  as: Tag = "p",
  size = "md",
  align = "center",
  id,
  color = "text-[#0f172a]",
  className = "",
  section = false,
  background = "",
  padding = "py-10 sm:py-12",
  sectionClassName = "",
}: QuoteProps) {
  const text = (
    <Tag
      id={id}
      className={`${cormorant.className} font-medium tracking-tight text-balance ${color} ${sizeClasses[size]} ${alignClasses[align]} ${className}`}
    >
      {children}
    </Tag>
  );

  if (!section) return text;

  return (
    <section
      aria-labelledby={id}
      className={`flex items-center ${justifyClasses[align]} ${padding} ${background} ${sectionClassName}`}
    >
      <Container>{text}</Container>
    </section>
  );
}

// Wrap a word or phrase inside a <Quote> to accent it in italic Mingla blue.
export function Highlight({ children }: { children: ReactNode }) {
  return <em className="text-[#9acde7]">{children}</em>;
}
