
"use client";

import Image from "next/image";
import { useState } from "react";
import { focusRing } from "@/components/lightbox";
import { TeamBioModal } from "@/components/team-bio-modal";
import type { TeamMember } from "@/lib/site-data";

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
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  if (members.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 pb-14 lg:px-8">
      <h2 className="text-xl font-semibold text-white">
        Meet the team
      </h2>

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
        {members.map((member) => (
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

            <div className="mt-auto w-full pt-4">
              <p className="line-clamp-2 text-sm leading-6 text-slate-300">
                {member.bio}
              </p>

              <button
                type="button"
                onClick={() => setSelectedMember(member)}
                aria-haspopup="dialog"
                className={`mt-2 rounded text-xs font-semibold uppercase tracking-[0.12em] text-ocean transition hover:text-ocean-light ${focusRing}`}
              >
                Read more
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedMember !== null ? (
        <TeamBioModal
          member={selectedMember}
          initials={initials(selectedMember.name)}
          onClose={() => setSelectedMember(null)}
        />
      ) : null}
    </section>
  );
}
