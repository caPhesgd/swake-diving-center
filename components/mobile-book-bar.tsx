"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { topicForPath, whatsappLinkFor } from "@/lib/booking";

// Always-visible booking button on phones. The message matches the page,
// e.g. on the Intro page it pre-fills an Intro to Freediving request.
export function MobileBookBar() {
  const pathname = usePathname() ?? "/";
  const href = whatsappLinkFor(topicForPath(pathname));

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#3AA0C8]/20 bg-black/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F15A24] px-4 py-3 text-base font-semibold text-black transition hover:bg-[#FF6A3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <MessageCircle aria-hidden="true" className="h-5 w-5" />
        Book on WhatsApp
      </a>
    </div>
  );
}
