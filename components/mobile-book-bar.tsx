"use client";

import { CalendarCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { bookingPageFor, topicForPath } from "@/lib/booking";

// "Book online" bar fixed to the bottom of the screen on phones. It pre-ticks
// the service of the current page (e.g. Intro to Freediving on the Intro page).
// It slides away while another Book button (anything marked
// data-book-button) is on screen, so there's only one at a time, and it's
// hidden on the booking form itself.
export function MobileBookBar() {
  const pathname = usePathname() ?? "/";
  const [otherButtonVisible, setOtherButtonVisible] = useState(false);

  useEffect(() => {
    const buttons = document.querySelectorAll("[data-book-button]");
    if (!buttons.length || typeof IntersectionObserver === "undefined") {
      setOtherButtonVisible(false);
      return;
    }
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setOtherButtonVisible(visible.size > 0);
      },
      // Ignore the strip at the bottom where the bar itself sits.
      { rootMargin: "0px 0px -80px 0px" },
    );
    buttons.forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname.startsWith("/book")) return null;

  return (
    <div
      aria-hidden={otherButtonVisible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/5 bg-ocean-950/90 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none md:hidden ${
        otherButtonVisible ? "pointer-events-none translate-y-full" : "translate-y-0"
      }`}
    >
      <Link
        href={bookingPageFor(topicForPath(pathname))}
        tabIndex={otherButtonVisible ? -1 : undefined}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-action px-4 py-3 text-lg font-semibold text-black transition hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950"
      >
        <CalendarCheck aria-hidden="true" className="h-6 w-6" />
        Book online
      </Link>
    </div>
  );
}
