import type { Metadata } from "next";
import { BookButton } from "@/components/book-button";
import { CtaStrip } from "@/components/cta-strip";
import { DetailList } from "@/components/detail-list";
import { GearRates } from "@/components/gear-rates";
import { Gallery } from "@/components/gallery";
import { PageHero } from "@/components/page-hero";
import { bookingPageFor } from "@/lib/booking";
import { lineTrainingDetails, withAlts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Line Training",
  description:
    "Line training sessions in Siquijor for progressing divers working on comfort, technique, and depth.",
  alternates: { canonical: "/services/line-training" },
};

export default function LineTrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Technique and progression"
        title={lineTrainingDetails.title}
        description={lineTrainingDetails.summary}
        kicker={`${lineTrainingDetails.schedule} · ${lineTrainingDetails.minRequirement}`}
        actions={
          <BookButton href={bookingPageFor("lineTraining")} size="lg">
            Book line training
          </BookButton>
        }
      />

      {lineTrainingDetails.gallery.length > 0 && (
        <Gallery images={withAlts(lineTrainingDetails.gallery)} />
      )}

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="rounded-3xl border border-ocean-800 bg-ocean-900 p-8">
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-ocean">
              Rates
            </p>
            <ul className="mt-4 space-y-3 text-base leading-7 text-slate-300">
              {lineTrainingDetails.rates.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6">
            <DetailList title="What’s included" items={lineTrainingDetails.inclusions} />
            <DetailList title="Not included" items={lineTrainingDetails.exclusions} />
          </div>
        </div>

        {lineTrainingDetails.notes.length > 0 && (
          <div className="mt-6">
            <DetailList title="Good to know" items={lineTrainingDetails.notes} />
          </div>
        )}

        <GearRates className="mt-6" />
      </section>

      <CtaStrip topic="lineTraining" />
    </>
  );
}
