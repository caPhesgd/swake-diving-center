import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site-data";

// Privacy notice (Philippine Data Privacy Act of 2012, RA 10173).
// Update LAST_UPDATED and the sitemap date when you change the text.
const LAST_UPDATED = "December 10, 2026";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: `How ${site.legalName} uses the details you share when you book with us.`,
  alternates: { canonical: "/privacy" },
};

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        {site.legalName} (&ldquo;Swake Freedivers Siquijor&rdquo;, &ldquo;we&rdquo;) runs this website and our
        freediving sessions in {site.location.area}, Philippines. We are responsible for the personal information you
        share with us. Questions or requests: email{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or message us on WhatsApp at{" "}
        {site.contact.phone}.
      </p>
    ),
  },
  {
    heading: "What we collect",
    body: (
      <>
        <p>When you send a booking request, we receive:</p>
        <ul>
          <li>your name, phone number, email address, and how you&rsquo;d like us to contact you (WhatsApp, Messenger or Instagram, with your username or profile link)</li>
          <li>each participant&rsquo;s name, freediving experience, chosen services and dates</li>
          <li>gear rental choices and fin or shoe size</li>
          <li>your pickup location, if you ask for transport</li>
          <li>anything you write in the notes, which may include health information</li>
          <li>your downpayment receipt, if you attach one</li>
        </ul>
        <p>
          If you message us on WhatsApp, Instagram, Facebook or by email, we also receive what you send there.
        </p>
        <p>
          This website doesn&rsquo;t use analytics, advertising or tracking cookies. Our hosting provider keeps basic
          technical logs (such as IP address and browser type) for security and to keep the site running.
        </p>
      </>
    ),
  },
  {
    heading: "Why we use it",
    body: (
      <ul>
        <li>to check availability and confirm your booking</li>
        <li>to contact you about your session, sea conditions and changes</li>
        <li>to prepare the right gear and pick you up, if you asked us to</li>
        <li>to keep you safe in the water: health information helps our instructors plan your session</li>
        <li>to record your downpayment and keep the accounting and tax records the law requires</li>
      </ul>
    ),
  },
  {
    heading: "Your consent",
    body: (
      <p>
        When you tick the box on the booking form, you agree that we may use these details, including any health
        information you share, only to arrange and run your booking as described here. If you book for other
        people (for example friends or your children), please make sure they&rsquo;re happy for you to share their
        details. A parent or guardian should book for anyone under 18. You can withdraw your consent at any time by
        contacting us; we may then be unable to run the booking.
      </p>
    ),
  },
  {
    heading: "Who we share it with",
    body: (
      <>
        <p>We never sell your information or use it for advertising. It is seen by:</p>
        <ul>
          <li>our instructors and guides, who need it to run your session</li>
          <li>
            the services we use to receive and manage bookings: Vercel (website hosting), Resend (booking emails),
            Google (Gmail and Google Calendar, including the calendar invitation we send you) and Telegram (booking
            alerts to our team)
          </li>
          <li>our transport partner, if you ask for a pickup (your name, phone number and pickup location)</li>
          <li>authorities, only when the law requires it</li>
        </ul>
        <p>
          Some of these services store data outside the Philippines. We choose well-known providers that protect
          the data they handle.
        </p>
      </>
    ),
  },
  {
    heading: "How long we keep it",
    body: (
      <ul>
        <li>Booking details: up to one year after your last session, then we delete them.</li>
        <li>
          Downpayment receipts and payment records: as long as Philippine tax and accounting rules require us to
          keep them.
        </li>
      </ul>
    ),
  },
  {
    heading: "Your rights",
    body: (
      <>
        <p>
          Under the Data Privacy Act of 2012, you can ask to see the information we hold about you, correct it, get
          a copy, object to how we use it, or have it deleted (except records we must keep by law). Email{" "}
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> and we&rsquo;ll reply as soon as we can.
        </p>
        <p>
          If you&rsquo;re not satisfied with our answer, you can complain to the National Privacy Commission at{" "}
          <a href="https://privacy.gov.ph" target="_blank" rel="noopener noreferrer">
            privacy.gov.ph
          </a>
          .
        </p>
      </>
    ),
  },
  {
    heading: "Keeping it safe",
    body: (
      <p>
        Only our team can see booking details, in accounts protected by passwords. The website sends your booking
        over an encrypted connection (HTTPS) and doesn&rsquo;t store it in a database.
      </p>
    ),
  },
  {
    heading: "Changes",
    body: <p>If we change this notice, we&rsquo;ll update it here with a new date.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="How we use your details" description={`Last updated ${LAST_UPDATED}`} narrow />

      <section className="mx-auto max-w-3xl space-y-5 px-6 py-12 lg:px-8">
        {sections.map((s) => (
          <article
            key={s.heading}
            className="rounded-3xl border border-ocean-800 bg-ocean-900 p-6 text-base leading-7 text-slate-300 [&_a]:font-semibold [&_a]:text-ocean-light [&_a]:underline [&_a]:underline-offset-4 [&_li]:mt-1 [&_p+p]:mt-3 [&_p+ul]:mt-2 [&_ul+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5"
          >
            <h2 className="mb-3 text-xl font-semibold text-white">{s.heading}</h2>
            {s.body}
          </article>
        ))}
        <p className="px-1 text-base text-slate-400">
          Ready to dive?{" "}
          <Link href="/book" className="font-semibold text-ocean-light underline underline-offset-4">
            Send a booking request
          </Link>
        </p>
      </section>
    </>
  );
}
