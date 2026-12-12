import type { Metadata } from "next";
import Link from "next/link";
import { BookButton } from "@/components/book-button";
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
        eyebrow="Contact"
        title={
          <>
            Message us via{" "}
            <span className="text-[#25D366]">WhatsApp</span>,{" "}
            <span className="text-[#E4405F]">Instagram</span>, or{" "}
            <span className="text-[#1877F2]">Facebook</span>{" "}
            to book a session or ask about availability.
          </>
        }
      />

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div className="rounded-3xl border border-ocean-800 bg-ocean-900 p-8">
            <h2 className="text-2xl font-semibold text-white">Direct channels</h2>

            <div className="mt-5 grid gap-4 text-base text-slate-300">
              <Link
                href="/book"
                className="rounded-2xl border border-action/40 bg-action/10 p-4 transition hover:border-action hover:bg-action/20"
              >
                <span className="font-semibold text-action">Book online:</span>{" "}
                send a booking request form
              </Link>

              <a
                href={site.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-ocean-800 bg-ocean-950/70 p-4 transition hover:border-ocean hover:bg-ocean-950"
              >
                <span className="text-[#25D366]">WhatsApp:</span> {site.contact.phone}
              </a>

              <a
                href={site.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-ocean-800 bg-ocean-950/70 p-4 transition hover:border-ocean hover:bg-[#E4405F]/20"
              >
                <span className="text-[#E4405F]">Instagram:</span> @swakefreedivers_siquijor
              </a>

              <a
                href={site.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-ocean-800 bg-ocean-950/70 p-4 transition hover:border-ocean hover:bg-[#1877F2]/20"
              >
                <span className="text-[#1877F2]">Facebook:</span> @SwakeFreediversSiquijor
              </a>

              <a
                href={`mailto:${site.contact.email}`}
                className="rounded-2xl border border-ocean-800 bg-ocean-950/70 p-4 transition hover:border-ocean hover:bg-[#1877F2]/20"
              >
                {site.contact.email}
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-ocean-800 bg-ocean-900 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">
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

            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton href="/book">Book online</BookButton>
              <Link
                href="/locations/siquijor"
                className="inline-flex items-center rounded-full border border-ocean-800 px-5 py-2.5 text-base font-semibold text-white transition hover:border-ocean hover:bg-ocean-800/60"
              >
                Location details
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}