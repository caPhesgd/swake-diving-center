"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { bookingPageFor, topicForPath, whatsappLinkFor } from "@/lib/booking";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

// Always-visible booking buttons on phones. Both match the current page,
// e.g. on the Intro page they pre-fill / pre-tick Intro to Freediving.
// Hidden on the booking form itself.
export function MobileBookBar() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/book")) return null;
  const topic = topicForPath(pathname);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-[#3AA0C8]/20 bg-black/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
      <a
        href={whatsappLinkFor(topic)}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F15A24] px-4 py-3 text-base font-semibold text-black transition hover:bg-[#FF6A3A] ${focus}`}
      >
        <MessageCircle aria-hidden="true" className="h-5 w-5" />
        Book on WhatsApp
      </a>
      <a
        href={bookingPageFor(topic)}
        className={`flex items-center justify-center rounded-full border border-white/20 px-4 py-3 text-base font-semibold text-white transition hover:bg-white/5 ${focus}`}
      >
        Book online
      </a>
    </div>
  );
}
