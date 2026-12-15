import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Message Swake Freedivers Siquijor through WhatsApp, Instagram, Facebook, or email.",
  alternates: { canonical: `${site.baseUrl}/contact` },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in touch"
        description="Message us on WhatsApp, Instagram or Facebook to book a session or ask about availability."
      />

      <section className="mx-auto max-w-[120rem] px-6 py-14 lg:px-12 xl:px-16">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-2xl font-semibold text-white">Direct channels</h2>

            <div className="mt-5 grid gap-4 text-base text-slate-300">
              <Link
                href="/book"
                className="rounded-2xl bg-action/10 p-4 transition hover:bg-action/20"
                data-book-button=""
              >
                <span className="font-semibold text-action">Book online:</span>{" "}
                send a booking request form
              </Link>

              <a
                href={site.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-ocean-900/60 p-4 transition hover:bg-ocean-900"
              >
                <span className="text-[#25D366]">WhatsApp:</span> {site.contact.phone}
              </a>

              <a
                href={site.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-ocean-900/60 p-4 transition hover:bg-ocean-900"
              >
                <span className="text-[#E4405F]">Instagram:</span> @swakefreedivers_siquijor
              </a>

              <a
                href={site.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-ocean-900/60 p-4 transition hover:bg-ocean-900"
              >
                <span className="text-[#1877F2]">Facebook:</span> @SwakeFreediversSiquijor
              </a>

              <a
                href={`mailto:${site.contact.email}`}
                className="rounded-2xl bg-ocean-900/60 p-4 transition hover:bg-ocean-900"
              >
                {site.contact.email}
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-ocean-900/60 p-8">
            <p className="text-base font-medium text-ocean-light">
              Planning your visit
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              {site.location.area}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              {site.location.note}
            </p>
            <a
              href={site.contact.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block font-semibold text-ocean-light underline underline-offset-4 transition hover:text-white"
            >
              Find us on Google Maps
            </a>
            <p className="mt-6 text-base leading-7 text-slate-300">
              Dived with us?{" "}
              <a
                href={site.contact.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ocean-light underline underline-offset-4 transition hover:text-white"
              >
                Leave us a Google review
              </a>
              . It helps other divers find us.
            </p>
            <p className="mt-4 text-sm text-slate-400">
              Registered business: {site.legalName}
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base">
              <Link href="/locations/siquijor" className="text-slate-200 transition hover:text-white">
                Location details →
              </Link>
              <Link href="/faq" className="text-slate-200 transition hover:text-white">
                Common questions →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}