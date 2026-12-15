import type { Metadata } from "next";
import { BookButton } from "@/components/book-button";
import { CtaStrip } from "@/components/cta-strip";
import { DetailList } from "@/components/detail-list";
import { GearRates } from "@/components/gear-rates";
import { Gallery } from "@/components/gallery";
import { PageHero } from "@/components/page-hero";
import { bookingPageFor } from "@/lib/booking";
import { fundiveDetails, withAlts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Siquijor Fundive with Guide",
  description:
    "Fundive sessions in Siquijor with local guide and up to two dive sites.",
  alternates: { canonical: "/services/fundive-with-guide" },
};

export default function FundiveWithGuidePage() {
  return (
    <>
      <PageHero
        eyebrow={fundiveDetails.price}
        title={fundiveDetails.title}
        description={fundiveDetails.summary}
        kicker={`${fundiveDetails.schedule} · ${fundiveDetails.minRequirement}`}
        actions={
          <BookButton href={bookingPageFor("fundive")} size="lg">
            Book a fundive
          </BookButton>
        }
      />

      {fundiveDetails.gallery.length > 0 && (
        <Gallery images={withAlts(fundiveDetails.gallery)} />
      )}

      <section className="mx-auto max-w-[120rem] px-6 py-20 lg:px-12 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-12">
            <DetailList title="What’s included" items={fundiveDetails.inclusions} />
            <DetailList title="Not included" items={fundiveDetails.exclusions} />
          </div>

          <div className="space-y-10">
            <div>
              <p className="text-xl font-semibold text-white">
                Transport add-ons (Optional)
              </p>
              <ul className="mt-4 space-y-3 text-base leading-7 text-slate-300">
                {fundiveDetails.transportAddOns.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="text-base leading-7 text-slate-300">
              <p className="text-xl font-semibold text-white">
                Good to know
              </p>
              <ul className="mt-3 space-y-2">
                {fundiveDetails.notes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4">Typical factors we consider:</p>
              <ul className="mt-2 list-disc list-inside space-y-1">
                <li>Current → site exposure matched to experience level</li>
                <li>Visibility → clearer sites for intro and photo dives</li>
                <li>Monsoon → sheltered coastlines when required</li>
                <li>Tide → affects entry, line setup, and flow</li>
                <li>Site traffic → avoiding crowding and reef pressure</li>
              </ul>
            </div>
          </div>
        </div>

        <GearRates className="mt-16 max-w-2xl" />
      </section>

      <CtaStrip topic="fundive" />
    </>
  );
}
