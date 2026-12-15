import type { Metadata } from "next";
import { CtaStrip } from "@/components/cta-strip";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Overview of intro to freediving, fundive with guide, line training, and Molchanovs courses in Siquijor.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Freediving sessions in Siquijor"
        description="Explore intro to freediving, line training, certification courses, and guided fundives with local, safety-first instruction in Siquijor."
      />

      <section className="mx-auto max-w-[120rem] px-6 py-16 lg:px-12 xl:px-16">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
