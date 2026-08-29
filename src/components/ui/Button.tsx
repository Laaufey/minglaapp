import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "blue";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-[background-color,filter,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-surface hover:bg-accent-strong",
  secondary:
    "bg-transparent text-ink ring-1 ring-inset ring-border hover:bg-surface-alt",
  blue: "bg-[#9acde7] text-white hover:brightness-95 hover:-translate-y-px active:translate-y-0",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`.trim();
}

type ButtonAsAnchor = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant;
  href: string;
};

type ButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  href?: undefined;
};

type ButtonProps = ButtonAsAnchor | ButtonAsButton;

// Renders an <a> when given an href, otherwise a <button> — lets one
// visually-shared component cover both real links and modal/action triggers.
export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const classes = buttonClasses(variant, className);

  if (props.href) {
    return <a className={classes} {...(props as ButtonAsAnchor)} />;
  }

  return <button type="button" className={classes} {...(props as ButtonAsButton)} />;
}
