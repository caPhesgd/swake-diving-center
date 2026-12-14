import { CalendarCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type BookButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950";

const variants = {
  // The one action we want people to take: Book online.
  primary:
    "bg-action text-black hover:bg-action-hover",
  // Quiet text link for second choices ("See all sessions →").
  secondary: "text-slate-200 underline-offset-8 hover:text-white hover:underline",
};

const sizes = {
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

export function BookButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: BookButtonProps) {
  const padding = variant === "secondary" ? (size === "lg" ? "py-3.5 text-lg" : "py-2.5 text-base") : sizes[size];
  const classes = `${base} ${variants[variant]} ${padding} ${className}`;
  // Lets the phone "Book online" bar hide while this button is on screen.
  const marker = variant === "primary" ? { "data-book-button": "" } : {};
  const icon =
    variant === "primary" ? (
      <CalendarCheck aria-hidden="true" className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} />
    ) : null;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...marker}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...marker}>
      {icon}
      {children}
      {variant === "secondary" ? <span aria-hidden="true">→</span> : null}
    </Link>
  );
}
