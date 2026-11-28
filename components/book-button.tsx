import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

type BookButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const variants = {
  primary: "bg-[#F15A24] text-black hover:bg-[#FF6A3A]",
  secondary: "border border-white/20 text-white hover:border-white/40 hover:bg-white/5",
};

const sizes = {
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

// External links (WhatsApp etc.) get the chat icon and open in a new tab;
// internal links render as a plain anchor styled the same way.
export function BookButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: BookButtonProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {external ? <MessageCircle aria-hidden="true" className="h-4 w-4" /> : null}
      {children}
    </a>
  );
}
