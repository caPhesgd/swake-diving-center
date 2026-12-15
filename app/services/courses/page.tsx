
import type { Metadata } from "next";
import { BookButton } from "@/components/book-button";
import { CtaStrip } from "@/components/cta-strip";
import { DetailList } from "@/components/detail-list";
import { Gallery } from "@/components/gallery";
import { PageHero } from "@/components/page-hero";
import { ZoomableImage } from "@/components/zoomable-image";
import { bookingPageFor, bookingPageForCourse } from "@/lib/booking";
import { courseCards, coursePhotos, imageAlts, profiles, withAlts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Molchanovs Courses",
  description:
    "Molchanovs certification courses in Siquijor for divers building safer technique and deeper comfort.",
  alternates: { canonical: "/services/courses" },
};

export default function CoursesPage() {
  const courseGallery = coursePhotos;

  return (
    <>
      <PageHero
        title="Molchanovs Certification Courses"
        description="Structured training for divers building a safer foundation, better technique, and more depth comfort."
        kicker="Wave 1 - 3"
        actions={
          <BookButton href={bookingPageFor("courses")} size="lg">
            Book a course
          </BookButton>
        }
      />

      {courseGallery.length > 0 && <Gallery images={withAlts(courseGallery)} />}

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {courseCards.map((course) => (
            <div
              key={course.title}
              className="rounded-3xl bg-ocean-900/60 p-8"
            >
              <ZoomableImage
                src={course.poster}
                alt={imageAlts[course.poster] ?? `${course.title} poster`}
                width={1080}
                height={1350}
                sizes="(min-width: 768px) 32rem, 100vw"
                buttonClassName="mb-6 rounded-2xl"
                className="h-auto w-full"
              />

              <h2 className="text-2xl font-semibold text-white">
                {course.title}
              </h2>

              <p className="mt-2 text-base text-slate-300">
                {course.duration}
              </p>

              <p className="mt-3 text-base leading-7 text-slate-300">
                {course.summary}
              </p>

              <p className="mt-4 text-base font-semibold text-ocean">
                {course.price}
              </p>

              <div className="mt-4">
                <BookButton href={bookingPageForCourse(course.title)}>
                  Book {course.title.replace(/^Molchanovs\s+/, "")}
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
                <p className="mt-6 text-base leading-7 text-slate-300">
                  {course.note}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-8 text-base leading-7 text-slate-300">
          Swake is an official Molchanovs freediving school.{" "}
          <a href={profiles.molchanovsSchool} target="_blank" rel="noopener noreferrer" className="font-semibold text-ocean-light underline underline-offset-4 transition hover:text-white">
            See our school on Molchanovs
          </a>
          .
        </p>
      </section>

      <CtaStrip
        topic="courses"
        title="Ready to start your Molchanovs course?"
        description="Send us a booking request with the course you’re interested in and your preferred dates. Rates differ for local and foreign divers, so mention which applies in the notes and we’ll send you the current rate and schedule."
      />
    </>
  );
}
