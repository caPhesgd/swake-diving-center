import type { Metadata } from "next";
import { CtaStrip } from "@/components/cta-strip";
import { PageHero } from "@/components/page-hero";
import { type MosaicPhoto, PhotoMosaic } from "@/components/photo-mosaic";
import { TeamSection } from "@/components/team-section";
import { ZoomableImage } from "@/components/zoomable-image";
import { profiles, team } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Swake started as a Saturday freediving group in Siquijor and grew into a local freediving center. Our story, our community, and how we teach.",
  alternates: { canonical: "/about" },
  openGraph: {
    images: [
      {
        url: "/images/about/01.webp",
        width: 2000,
        height: 1500,
        alt: "The Swake Freedivers community under the Swake banner",
      },
    ],
  },
};

const photo = (n: number, width: number, height: number, alt: string): MosaicPhoto => ({
  src: `/images/about/${String(n).padStart(2, "0")}.webp`,
  width,
  height,
  alt,
});

type Chapter = {
  years?: string;
  title: string;
  paragraphs: React.ReactNode[];
  photos: MosaicPhoto[];
};

const MAX_PHOTOS_PER_BLOCK = 8;

const chapters: Chapter[] = [
  {
    years: "2017–2023",
    title: "It started as a Saturday plan",
    paragraphs: [
      "From 2017 to 2023, Swake was simply a group of people who loved diving: day-job workers and graveyard-shift staff, freelancers, a plane mechanic, artists, government employees, a marine ecology student, Bantay Dagat volunteers, social workers, and weekend sport enthusiasts.",
      "Different lives, same Saturday plan: two to three hours in open water, line training or a fundive, whenever the week allowed.",
    ],
    photos: [
      photo(2, 1197, 1600, "Four freedivers in wetsuits holding long fins on the rocks by the sea"),
      photo(3, 1280, 962, "Smiling freedivers taking a selfie on the rocks before a dive"),
      photo(10, 1200, 1600, "Freedivers walking down a village path carrying their gear at dusk"),
      photo(4, 1600, 1200, "Group of freedivers relaxing on a beach below limestone cliffs after a session"),
      photo(7, 1200, 1600, "Young freediver on a rocky cliff by the sea, holding up two white fins in celebration"),
      photo(15, 843, 1124, "Community member holding a dive computer with depth record of their personal best"),
    ],
  },
  {
    title: "Learning to do it properly",
    paragraphs: [
      "At some point, one member got a freediving certification just to guide the sessions properly: safe, comfortable, and done right. Others followed.",
      "Certifications kept upgrading, and what had been an informal meetup took real shape, with members formally sharing the experience with newcomers and visitors.",
    ],
    photos: [],
  },
  {
    title: "Training our own",
    paragraphs: [
      "As the group grew, the goal became clearer: standardized freediving education for locals, including the marine sanctuary guides, so they can offer safe snorkeling and fundive sessions to visitors on the island.",
      "The group took it further and one member went on to complete full Molchanovs instructor training under Marion John Sumalinog, a multiple national record holder and one of the Philippines' leading freediving instructors.",
      "Having an instructor from within the team is what lets us keep certification courses affordable for local and international freedivers.",
    ],
    photos: [],
  },
  {
    title: "Swake today",
    paragraphs: [
      <>
        Today, Swake is a local freediving center in Siquijor and an{" "}
        <a href={profiles.molchanovsSchool} target="_blank" rel="noopener noreferrer" className="font-semibold text-ocean-light underline underline-offset-4 transition hover:text-white">
          official Molchanovs freediving school
        </a>
        , offering Molchanovs Wave 1–3 certification, intro classes, fundive adventures, and regular training sessions.
      </>,
      "Growing as a group taught us that nothing in the ocean exists on its own, and that idea is at the heart of how we teach. We promote sustainable freediving and share our passion for mindfulness, marine conservation, community, and personal growth through self-challenge.",
      "We’re in these waters most days. We know how the sites change with the season, tide, current, light, and waves, and we plan every session around those conditions: personal and paced.",
    ],
    photos: [
      photo(21, 1200, 1600, "Jether holding an AIDA depth-quest white card with Marion"),
      photo(24, 1440, 960, "Freediver surfacing beside the competition platform"),
      // photo(25, 1067, 1600, "Freediver raising an arm at the line after a dive"),
      // photo(19, 1067, 1600, "Freediver on the line giving the OK sign beside a safety tank"),
      photo(20, 1600, 1067, "Three freedivers on the line in deep blue water"),
      photo(12, 1600, 1066, "Large group of volunteers and divers with a “Mind Our Ocean” banner on the beach"),
      photo(13, 1000, 750, "Divers in wetsuits holding a “Protect and Restore Ecosystems and Biodiversity” banner on a white-sand beach"),
    ],
  },
];

// A chapter without photos joins the block before it, so its text sits
// alongside that block's photos instead of next to an empty column.
const blocks = chapters.reduce<{ chapters: Chapter[]; photos: MosaicPhoto[] }[]>((acc, chapter) => {
  const last = acc[acc.length - 1];
  if (!chapter.photos.length && last) last.chapters.push(chapter);
  else acc.push({ chapters: [chapter], photos: chapter.photos.slice(0, MAX_PHOTOS_PER_BLOCK) });
  return acc;
}, []);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A personal, mindful, safety-first approach to freediving in Siquijor"
        description="Swake (swa-kēh) is a community built around freediving, the ocean, and the people who share it."
      />

      {/* Main photo */}
      <section className="mx-auto max-w-6xl px-6 pt-12 lg:px-8">
        <figure className="overflow-hidden rounded-3xl border border-ocean-800 bg-ocean-900">
          <ZoomableImage
            src="/images/about/01.webp"
            alt="The Swake Freedivers community gathered under the Swake banner in an open-air bamboo hall"
            width={2000}
            height={1500}
            priority
            sizes="(max-width: 1200px) 100vw, 72rem"
            className="h-auto w-full"
          />
          <figcaption className="px-6 py-4 text-sm text-slate-400">
            The Swake community, December 2025.
          </figcaption>
        </figure>
      </section>

      {/* Story */}
      <section aria-labelledby="story-heading" className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <h2 id="story-heading" className="sr-only">
          Our story
        </h2>
        <div className="space-y-16 lg:space-y-24">
          {blocks.map((block, i) => (
            <article
              key={block.chapters[0].title}
              className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2 lg:items-start lg:gap-12"
            >
              <div className={`min-w-0 space-y-12 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                {block.chapters.map((chapter) => (
                  <div key={chapter.title}>
                    {chapter.years ? (
                      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ocean">
                        {chapter.years}
                      </p>
                    ) : null}
                    <h3 className="mt-2 text-3xl font-bold tracking-tight text-white">
                      {chapter.title}
                    </h3>
                    {chapter.paragraphs.map((p, pIdx) => (
                      <p
                        key={`${chapter.title}-${pIdx}`}
                        className="mt-4 text-base leading-7 text-slate-300"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
              <PhotoMosaic
                photos={block.photos}
                label={`Photos: ${block.chapters[0].title}`}
                className={i % 2 === 1 ? "lg:order-1" : ""}
              />
            </article>
          ))}
        </div>
      </section>

      <TeamSection members={team} />

      <CtaStrip />
    </>
  );
}
