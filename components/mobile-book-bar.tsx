"use client";

import { CalendarCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { bookingPageFor, topicForPath } from "@/lib/booking";

// Always-visible "Book online" button on phones. It pre-ticks the service of
// the current page (e.g. Intro to Freediving on the Intro page).
// Hidden on the booking form itself.
export function MobileBookBar() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/book")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ocean-800 bg-ocean-950/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
      <Link
        href={bookingPageFor(topicForPath(pathname))}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-action px-4 py-3 text-base font-semibold text-black shadow-lg shadow-action/25 transition hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950"
      >
        <CalendarCheck aria-hidden="true" className="h-5 w-5" />
        Book online
      </Link>
    </div>
  );
}
