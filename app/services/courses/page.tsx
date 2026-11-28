
import type { Metadata } from "next";
import { BookButton } from "@/components/book-button";
import { CtaStrip } from "@/components/cta-strip";
import { DetailList } from "@/components/detail-list";
import { Gallery } from "@/components/gallery";
import { PageHero } from "@/components/page-hero";
import {
  bookingPageFor,
  bookingPageForCourse,
  courseMessage,
  whatsappLink,
  whatsappLinkFor,
} from "@/lib/booking";
import { courseCards, withAlts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Molchanovs Courses",
  description:
    "Molchanovs certification courses in Siquijor for divers building safer technique and deeper comfort.",
  alternates: { canonical: "/services/courses" },
};

export default function CoursesPage() {
  const courseGallery = courseCards.flatMap((course) => course.gallery);

  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Molchanovs Certification Courses"
        description="Structured training for divers building a safer foundation, better technique, and more depth comfort."
        kicker="Wave 1 - 3"
        actions={
          <>
            <BookButton href={whatsappLinkFor("courses")} size="lg">
              Ask about courses
            </BookButton>
            <BookButton href={bookingPageFor("courses")} variant="secondary" size="lg">
              Book online
            </BookButton>
          </>
        }
      />

      {courseGallery.length > 0 && <Gallery images={withAlts(courseGallery)} />}

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {courseCards.map((course) => (
            <div
              key={course.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8"
            >
              <h2 className="text-3xl font-bold uppercase tracking-[0.24em] text-[#c84f3a]">
                {course.title}
              </h2>

              <p className="mt-sm text-sm font-semibold text-white">
                {course.duration}
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                {course.summary}
              </p>

              <p className="mt-4 text-sm font-semibold text-cyan-300">
                {course.price}
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <BookButton href={whatsappLink(courseMessage(course.title))}>
                  Ask about {course.title.replace(/^Molchanovs\s+/, "")}
                </BookButton>
                <BookButton href={bookingPageForCourse(course.title)} variant="secondary">
                  Book online
                </BookButton>
              </div>

              <div className="mt-6">
                <DetailList
                  title="Prerequisites"
                  items={course.prerequisites}
                />
              </div>
              
              <div className="mt-6">
                <DetailList
                  title="Course Requirements"
                  items={course.courseRequirements}
                />
              </div>

              <div className="mt-6">
                <DetailList
                  title="Highlights"
                  items={course.highlights}
                />
              </div>

              {course.note && (
                <p className="mt-6 text-sm leading-6 text-slate-300">
                  {course.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <CtaStrip
        topic="courses"
        title="Ready to start your Molchanovs course?"
        description="Message us on WhatsApp with the course you’re interested in and your preferred dates. Rates differ for local and foreign divers, so let us know which applies and we’ll send you the current rate and schedule."
      />
    </>
  );
}
