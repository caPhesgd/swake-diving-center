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
    "bg-action text-black shadow-lg shadow-action/25 hover:bg-action-hover hover:shadow-action/40",
  secondary: "border border-white/20 text-white hover:border-white/40 hover:bg-ocean-800/60",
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
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const icon =
    variant === "primary" ? (
      <CalendarCheck aria-hidden="true" className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} />
    ) : null;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {icon}
      {children}
    </Link>
  );
}
