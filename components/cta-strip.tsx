import { BookButton } from "@/components/book-button";
import { type BookingTopic, bookingPageFor } from "@/lib/booking";
import { site } from "@/lib/site-data";

type CtaStripProps = {
  topic?: BookingTopic;
  title?: string;
  description?: string;
};

const secondaryLinks = site.contactLinks;

export function CtaStrip({
  topic = "general",
  title = "Ready to get in the water?",
  description = "Send us a booking request online with your preferred date and group size. We’ll confirm availability and help you choose the right session for your level, goals, and the day’s conditions in Siquijor.",
}: CtaStripProps) {
  return (
    <section className="mx-auto max-w-[120rem] px-6 py-20 lg:px-12 xl:px-16">
      <div className="rounded-[2rem] bg-gradient-to-br from-ocean-900 to-ocean-900/40 px-8 py-12 sm:px-12">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
          {description}
        </p>

        <div className="mt-8">
          <BookButton href={bookingPageFor(topic)} size="lg">
            Book online
          </BookButton>
        </div>

        <p className="mt-5 text-base text-slate-400">
          Questions first? Message us on{" "}
          {secondaryLinks.map((link, index) => (
            <span key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="font-medium text-slate-200 underline decoration-white/30 underline-offset-4 transition hover:text-ocean"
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
