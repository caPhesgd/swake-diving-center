import type { Metadata } from "next";
import { BookButton } from "@/components/book-button";
import { CtaStrip } from "@/components/cta-strip";
import { DetailList } from "@/components/detail-list";
import { Gallery } from "@/components/gallery";
import { PageHero } from "@/components/page-hero";
import { bookingPageFor, whatsappLinkFor } from "@/lib/booking";
import { introDetails, withAlts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Intro to Freediving",
  description:
    "One-day intro to freediving experience in Siquijor for first-timers.",
  alternates: { canonical: "/services/intro-to-freediving" },
};

export default function IntroToFreedivingPage() {
  return (
    <>
      <PageHero
        eyebrow={introDetails.duration}
        title={introDetails.title}
        description={introDetails.summary}
        kicker={`${introDetails.schedule} · ${introDetails.price}`}
        actions={
          <>
            <BookButton href={whatsappLinkFor("intro")} size="lg">
              Book this session
            </BookButton>
            <BookButton href={bookingPageFor("intro")} variant="secondary" size="lg">
              Book online
            </BookButton>
          </>
        }
      />

      {introDetails.gallery.length > 0 && (
        <Gallery images={withAlts(introDetails.gallery)} />
      )}

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
              Ideal for
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              {introDetails.audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6">
            <DetailList title="What’s included" items={introDetails.inclusions} />
            <DetailList title="Not included" items={introDetails.exclusions} />
          </div>
        </div>

        {introDetails.notes.length > 0 && (
          <div className="mt-6">
            <DetailList title="Good to know" items={introDetails.notes} />
          </div>
        )}
      </section>

      <CtaStrip topic="intro" />
    </>
  );
}
