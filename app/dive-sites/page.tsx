import type { Metadata } from "next";
import { CtaStrip } from "@/components/cta-strip";
import { DiveSiteCard } from "@/components/dive-site-card";
import { PageHero } from "@/components/page-hero";
import { diveSites, OVERVIEW_MAP_EMBED, type Season, seasons } from "@/lib/dive-sites";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Dive Sites",
  description:
    "Freediving sites around Siquijor for the Amihan and Habagat seasons: marine sanctuaries, caves, and reefs, with maps and photos.",
  alternates: { canonical: "/dive-sites" },
};

const ORDER: Season[] = ["amihan", "habagat"];

export default function DiveSitesPage() {
  return (
    <>
      <PageHero
        eyebrow="Dive sites"
        title="Where we dive around Siquijor"
        description="We pick the site each day around the season, wind, current, and visibility, so it's calm and comfortable for your level."
        kicker={site.location.note}
      />

      {OVERVIEW_MAP_EMBED ? (
        <section className="mx-auto max-w-6xl px-6 pt-12 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-ocean-800 bg-ocean-900">
            <iframe
              src={OVERVIEW_MAP_EMBED}
              title="Map of Swake dive sites around Siquijor"
              loading="lazy"
              className="aspect-[4/3] w-full sm:aspect-[16/9]"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      ) : null}

      {ORDER.map((season) => {
        const sites = diveSites.filter((s) => s.season === season);
        if (!sites.length) return null;
        const info = seasons[season];
        return (
          <section key={season} aria-labelledby={`${season}-heading`} className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ocean">{info.months}</p>
            <h2 id={`${season}-heading`} className="mt-2 text-3xl font-bold tracking-tight text-white">
              {info.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300">{info.intro}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {sites.map((s) => (
                <DiveSiteCard key={s.slug} site={s} />
              ))}
            </div>
          </section>
        );
      })}

      <CtaStrip />
    </>
  );
}
