import Link from "next/link";
import { BookButton } from "@/components/book-button";
import { CtaStrip } from "@/components/cta-strip";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { bookingPageFor } from "@/lib/booking";
import { services, site } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />

      <PageHero
        title={
          <>
            <span className="font-bold text-white">World-class freediving,{" "}</span>
            <span className="font-bold text-ocean-light">rooted in Siquijor</span>
          </>
        }
        description="A Molchanovs-certified instructor, Wave 3 assistant instructors, depth athletes and guides. Small groups and a local team who’ll know you by name, for first-timers and experienced divers alike."
        slides={[
          { src: "/images/hero.webp", alt: "Freediver gliding over a coral reef in Siquijor", position: "50% 62%" },
          { src: "/images/about/24.webp", alt: "Freediver surfacing beside the competition platform", position: "42% 50%" },
          { src: "/images/line-training/02.webp", alt: "Freediver on the line in clear blue water", position: "50% 50%" },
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

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[2rem] border border-ocean-800 bg-ocean-900 p-8">
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-ocean">
              What we offer
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {site.trustPoints?.map((point) => (
                <div
                  key={point}
                  className="rounded-2xl border border-ocean-800 bg-ocean-950/60 p-4 text-base text-slate-300"
                >
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-ocean-800 bg-gradient-to-br from-ocean/15 to-ocean-900 p-8">
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-ocean">
              Location
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
              {site.location.area}
            </h2>
            <p className="mt-4 text-base leading-7 font-medium text-ocean-light tracking-wide">
              {site.location.note}
            </p>
            <div className="mt-2 space-y-3 text-base text-slate-200">
              <p>Community: {site.name}</p>
              <p>Registered name: {site.legalName}</p>
              <p>Phone: {site.contact.phone}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton href="/book">Book online</BookButton>
              <Link
                href="/locations/siquijor"
                className="rounded-full border border-ocean-800 px-4 py-2 text-base font-semibold text-white"
              >
                View Location Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-6 lg:px-8 lg:py-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-ocean">
              Services
            </p>
          </div>
          <Link
            href="/services"
            className="hidden text-base font-semibold text-ocean md:block"
          >
            View all services
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-10">
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/about"
            className="rounded-2xl border border-ocean-800 bg-ocean-900 p-4 text-center transition hover:bg-ocean-800"
          >
            <h3 className="text-lg font-semibold text-white">About Us</h3>
          </Link>
          <Link
            href="/faq"
            className="rounded-2xl border border-ocean-800 bg-ocean-900 p-4 text-center transition hover:bg-ocean-800"
          >
            <h3 className="text-lg font-semibold text-white">FAQ</h3>
          </Link>
          <Link
            href="/contact"
            className="rounded-2xl border border-ocean-800 bg-ocean-900 p-4 text-center transition hover:bg-ocean-800"
          >
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
          </Link>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
