import Link from "next/link";
import { BookButton } from "@/components/book-button";
import { CtaStrip } from "@/components/cta-strip";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { bookingPageFor } from "@/lib/booking";
import { services, site } from "@/lib/site-data";

// Three short reasons, shown under the sessions.
const whySwake = [
  {
    title: "Local, from the start",
    text: "Swake began as a Saturday freediving group of Siquijor locals. We dive these waters most days and know how they change.",
  },
  {
    title: "Certified instruction",
    text: "A Molchanovs instructor leads our courses, with Wave 3 assistant instructors, depth athletes and guides.",
  },
  {
    title: "Small, unhurried groups",
    text: "Every session is planned around the day’s sea conditions and your level, at a pace that feels right.",
  },
];

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />

      <PageHero
        title={
          <>
            <span className="font-bold text-white">Freediving in{" "}</span>
            <span className="font-bold text-ocean-light">Siquijor</span>
          </>
        }
        description="A Molchanovs-certified instructor, Wave 3 assistant instructors, depth athletes and guides. Small groups and a local team who’ll know you by name, for first-timers and experienced divers alike."
        slides={[
          { src: "/images/hero.webp", alt: "Freediver gliding over a coral reef in Siquijor", position: "50% 62%" },
          { src: "/images/about/24.webp", alt: "Freediver surfacing beside the competition platform", position: "42% 50%" },
          { src: "/images/about/23.webp", alt: "Freedivers resting on buoys out at sea", position: "40% 80%" },
          { src: "/images/fundive/12.webp", alt: "Sea turtle resting on a Siquijor reef", position: "50% 60%" },
          { src: "/images/fundive/02.webp", alt: "Freediver gliding over coral", position: "50% 50%" },
          { src: "/images/intro/02.webp", alt: "Freediver resting on a buoy off the Siquijor coast", position: "60% 50%" },
        ]}
        actions={
          <>
            <BookButton href={bookingPageFor("intro")} size="lg">
              Book an intro · ₱2,500
            </BookButton>
            <BookButton href="/services" variant="secondary" size="lg">
              See all sessions
            </BookButton>
          </>
        }
      />

      <section className="mx-auto max-w-[120rem] px-6 pb-8 pt-20 lg:px-12 xl:px-16">
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Sessions</h2>
          <Link href="/services" className="hidden text-base text-slate-300 transition hover:text-white md:block">
            All sessions →
          </Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[120rem] px-6 pt-20 lg:px-12 xl:px-16">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Why Swake</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {whySwake.map((point) => (
            <div key={point.title}>
              <h3 className="text-xl font-semibold text-white">{point.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-400">{point.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-base text-slate-400">
          Based at {site.location.area}.{" "}
          <Link href="/about" className="text-slate-200 transition hover:text-white">
            Our story →
          </Link>
        </p>
      </section>

      <CtaStrip />
    </>
  );
}
