import { BookButton } from "@/components/book-button";
import { type BookingTopic, bookingPageFor, whatsappLinkFor } from "@/lib/booking";
import { site } from "@/lib/site-data";

type CtaStripProps = {
  topic?: BookingTopic;
  title?: string;
  description?: string;
};

const secondaryLinks = site.contactLinks.filter((link) => link.label !== "WhatsApp");

export function CtaStrip({
  topic = "general",
  title = "Ready to get in the water?",
  description = "Message us on WhatsApp or send a booking request online with your preferred date and group size. We’ll confirm availability and help you choose the right session for your level, goals, and the day’s conditions in Siquijor.",
}: CtaStripProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
      <div className="rounded-[2rem] border border-[#3AA0C8]/20 bg-[#050505] p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#3AA0C8]">
          Book with Swake
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <BookButton href={whatsappLinkFor(topic)} size="lg">
            Book on WhatsApp
          </BookButton>
          <BookButton href={bookingPageFor(topic)} variant="secondary" size="lg">
            Book online
          </BookButton>
        </div>

        <p className="mt-5 text-sm text-slate-400">
          Prefer another channel? Message us on{" "}
          {secondaryLinks.map((link, index) => (
            <span key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="font-medium text-slate-200 underline decoration-white/30 underline-offset-4 transition hover:text-[#3AA0C8]"
              >
                {link.label}
              </a>
              {index < secondaryLinks.length - 2
                ? ", "
                : index === secondaryLinks.length - 2
                ? ", or "
                : "."}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
