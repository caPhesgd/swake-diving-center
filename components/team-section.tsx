"use client";

import Image from "next/image";
import Link from "next/link";
import { InstagramLink } from "@/components/instagram-link";
import { focusRing } from "@/components/lightbox";
import { type TeamMember, teamSlug } from "@/lib/site-data";

type TeamSectionProps = {
  members: TeamMember[];
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function TeamSection({ members }: TeamSectionProps) {
  if (members.length === 0) return null;

  const featured = members.filter((member) => member.featured);
  const others = members.filter((member) => !member.featured);

  return (
    <section id="team" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-14 lg:px-8">
      <h2 className="text-xl font-semibold text-white">
        Meet the team
      </h2>

      {featured.map((member) => (
        <div
          key={member.name}
          className="
            mt-6 flex flex-col items-center gap-6
            rounded-3xl border border-ocean/40
            bg-ocean-900 p-6 text-center
            sm:flex-row sm:items-center sm:gap-10 sm:p-10 sm:text-left
          "
        >
          <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-full border border-ocean/40 bg-ocean-950/70 sm:h-60 sm:w-60">
            {member.image ? (
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(min-width: 640px) 240px, 192px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-3xl font-semibold text-ocean">
                {initials(member.name)}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-white sm:text-3xl">
              {member.name}
            </h3>

            <p className="mt-1 text-lg text-ocean-light">
              {member.role}
            </p>

            {member.certification ? (
              <p className="mt-1 text-sm uppercase tracking-[0.15em] text-slate-400">
                {member.certification}
              </p>
            ) : null}

            {member.instagram ? (
              <InstagramLink handle={member.instagram} className="mt-2 text-sm" />
            ) : null}

            <p className="mt-4 text-base leading-7 text-slate-300">
              {member.bio}
            </p>

            <Link
              href={`/team/${teamSlug(member)}`}
              className={`mt-4 inline-block rounded text-xs font-semibold uppercase tracking-[0.12em] text-ocean transition hover:text-ocean-light ${focusRing}`}
            >
              View profile
            </Link>
          </div>
        </div>
      ))}

      {featured.length > 0 && others.length > 0 ? (
        <h3 className="mt-12 text-lg font-semibold text-white">
          Assistant instructors, athletes, guides &amp; admins
        </h3>
      ) : null}

      <div
        className="
          mt-6
          flex gap-4 overflow-x-auto pb-4
          snap-x snap-mandatory
          [-ms-overflow-style:none]
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
          sm:grid sm:grid-cols-2 sm:gap-6
          sm:overflow-visible sm:pb-0
          lg:grid-cols-4
        "
      >
        {others.map((member) => (
          <div
            key={member.name}
            className="
              flex w-[82%] min-w-[82%] shrink-0 snap-center
              flex-col rounded-3xl
              border border-ocean-800
              bg-ocean-900 p-6 text-center
              sm:w-auto sm:min-w-0
            "
          >
            <div className="relative mx-auto h-24 w-24 shrink-0 overflow-hidden rounded-full border border-ocean/40 bg-ocean-950/70">
              {member.image ? (
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-ocean">
                  {initials(member.name)}
                </div>
              )}
            </div>

            <h3 className="mt-4 text-lg font-semibold text-white">
              {member.name}
            </h3>

            <p className="text-base text-ocean-light">
              {member.role}
            </p>

            {member.certification ? (
              <p className="mt-1 text-sm uppercase tracking-[0.15em] text-slate-400">
                {member.certification}
              </p>
            ) : null}

            {member.instagram ? (
              <InstagramLink handle={member.instagram} className="mt-2 justify-center text-sm" />
            ) : null}

            <div className="mt-auto w-full pt-4">
              <p className="line-clamp-2 text-sm leading-6 text-slate-300">
                {member.bio}
              </p>

              <Link
                href={`/team/${teamSlug(member)}`}
                aria-label={`Read more about ${member.name}`}
                className={`mt-2 inline-block rounded text-xs font-semibold uppercase tracking-[0.12em] text-ocean transition hover:text-ocean-light ${focusRing}`}
              >
                Read more
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
