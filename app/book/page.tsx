import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { whatsappLinkFor } from "@/lib/booking";
import { servicesForParam } from "@/lib/booking-request";
import { BookingForm } from "./booking-form";

export const metadata: Metadata = {
  title: "Book Online",
  description:
    "Send a booking request for freediving in Siquijor: intro sessions, guided fundives, line training, and Molchanovs courses.",
  alternates: { canonical: "/book" },
};

export default function BookPage({
  searchParams,
}: {
  searchParams: { service?: string | string[] };
}) {
  const param = Array.isArray(searchParams.service)
    ? searchParams.service[0]
    : searchParams.service;

  return (
    <>
      <PageHero
        eyebrow="Book online"
        title="Send us a booking request"
        description="Fill in your details and we’ll confirm availability by WhatsApp or email. Sessions are planned around the day’s sea conditions, so we always confirm before you come."
      />

      <section className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
        <BookingForm defaultServices={servicesForParam(param)} />

        <p className="mt-10 text-sm text-slate-400">
          Prefer to chat?{" "}
          <a
            href={whatsappLinkFor("general")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#25D366] underline underline-offset-4"
          >
            Book on WhatsApp
          </a>{" "}
          instead.
        </p>
      </section>
    </>
  );
}
