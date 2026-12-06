import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { getBlockedDates } from "@/lib/blocked-dates";
import { whatsappLink } from "@/lib/booking";
import { serviceForParam } from "@/lib/booking-request";
import { BookingForm } from "./booking-form";

export const metadata: Metadata = {
  title: "Book Online",
  description:
    "Send a booking request for freediving in Siquijor: intro sessions, guided fundives, line training, and Molchanovs courses.",
  alternates: { canonical: "/book" },
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: { service?: string | string[] };
}) {
  const param = Array.isArray(searchParams.service)
    ? searchParams.service[0]
    : searchParams.service;
  const blockedDates = await getBlockedDates();

  return (
    <>
      <PageHero
        narrow
        eyebrow="Book online"
        title="Send us a booking request"
        description="Fill in your details and we’ll confirm availability by WhatsApp, Messenger, Instagram, or email. Sessions are planned around the day’s sea conditions, so we always confirm before you come."
      />

      <section className="mx-auto max-w-3xl px-6 pb-12 lg:px-8">
        <div className="w-full">
          <BookingForm defaultService={serviceForParam(param)} blockedDates={blockedDates} />
        </div>

        <p className="mt-10 text-base text-slate-400">
          Questions before booking?{" "}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ocean-light underline underline-offset-4"
          >
            Message us on WhatsApp
          </a>
          .
        </p>
      </section>
    </>
  );
}
