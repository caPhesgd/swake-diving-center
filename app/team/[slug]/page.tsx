import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookButton } from "@/components/book-button";
import { InstagramLink } from "@/components/instagram-link";
import { findTeamMember, site, team, teamSlug, type TeamMember } from "@/lib/site-data";

// One page per team member, e.g. /team/kc — the link for their social bios.
// Pages are built from the `team` list in lib/site-data.ts.

export function generateStaticParams() {
  return team.map((member) => ({ slug: teamSlug(member) }));
}

export const dynamicParams = false;

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function summary(member: TeamMember) {
  const text = `${member.role} at ${site.name}. ${member.bio}`;
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const member = findTeamMember(params.slug);
  if (!member) return {};
  const title = `${member.name} (${member.nickname}) – ${member.role}`;
  return {
    title,
    description: summary(member),
    alternates: { canonical: `/team/${teamSlug(member)}` },
    openGraph: {
      title,
      description: summary(member),
      type: "profile",
      ...(member.image ? { images: [{ url: member.image, alt: member.name }] } : {}),
    },
  };
}

function Portrait({
  member,
  className,
  sizes,
  priority = false,
}: {
  member: TeamMember;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden border border-ocean/40 bg-ocean-950/70 ${className}`}>
      {member.image ? (
        <Image src={member.image} alt={member.name} fill sizes={sizes} className="object-cover" priority={priority} />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-3xl font-semibold text-ocean">
          {initials(member.name)}
        </div>
      )}
    </div>
  );
}

export default function TeamMemberPage({ params }: { params: { slug: string } }) {
  const member = findTeamMember(params.slug);
  if (!member) notFound();

  const slug = teamSlug(member);
  const others = team.filter((m) => m !== member);
  const certification = member.certification?.trim();

  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-10 lg:px-8 lg:pt-16">
        <Link
          href="/about#team"
          className="text-sm font-semibold uppercase tracking-[0.15em] text-ocean transition hover:text-ocean-light"
        >
          ← Meet the team
        </Link>

        <div className="mt-6 flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:gap-12 sm:text-left">
          <Portrait
            member={member}
            className="aspect-[3/4] w-56 shrink-0 rounded-3xl sm:w-72"
            sizes="(min-width: 640px) 288px, 224px"
            priority
          />

          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ocean">
              {site.name}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {member.name}
            </h1>
            {member.nickname && !member.name.startsWith(member.nickname) ? (
              <p className="mt-1 text-lg text-slate-400">&ldquo;{member.nickname}&rdquo;</p>
            ) : null}
            <p className="mt-2 text-xl text-ocean-light">{member.role}</p>
            {certification ? (
              <p className="mt-1 text-sm uppercase tracking-[0.15em] text-slate-400">{certification}</p>
            ) : null}
            {member.instagram ? <InstagramLink handle={member.instagram} className="mt-3 text-base" /> : null}
            {member.links?.length ? (
              <ul className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 sm:justify-start">
                {member.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-ocean-light underline underline-offset-4 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}

            <p className="mt-6 text-left text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">{member.bio}</p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              {member.takesBookings === false ? (
                <BookButton href="/book" size="lg">
                  Book online
                </BookButton>
              ) : (
                <BookButton href={`/book?guide=${slug}`} size="lg">
                  Book a session with {member.nickname}
                </BookButton>
              )}
              <BookButton href="/services" variant="secondary" size="lg">
                See our sessions
              </BookButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <h2 className="text-lg font-semibold text-white">More of the team</h2>
        <ul className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-5">
          {others.map((m) => (
            <li key={m.name}>
              <Link href={`/team/${teamSlug(m)}`} className="group flex flex-col items-center text-center">
                <Portrait
                  member={m}
                  className="h-20 w-20 rounded-full transition group-hover:border-ocean-light"
                  sizes="80px"
                />
                <span className="mt-2 text-sm font-semibold text-white group-hover:text-ocean-light">
                  {m.nickname}
                </span>
                <span className="line-clamp-1 text-xs text-slate-400">{m.role}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
