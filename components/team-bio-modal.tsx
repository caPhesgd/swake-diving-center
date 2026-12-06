"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { focusRing } from "@/components/lightbox";
import type { TeamMember } from "@/lib/site-data";

type TeamBioModalProps = {
  member: TeamMember;
  initials: string;
  onClose: () => void;
};

export function TeamBioModal({ member, initials, onClose }: TeamBioModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-bio-title"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-ocean-800 bg-ocean-900 p-8 text-center"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={`absolute right-4 top-4 rounded-full border border-white/20 px-3 py-1.5 text-base font-semibold text-white ${focusRing}`}
        >
          ✕
        </button>

        <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full border border-ocean/40 bg-ocean-950/70">
          {member.image ? (
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="128px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-semibold text-ocean">
              {initials}
            </div>
          )}
        </div>

        <h3 id="team-bio-title" className="mt-4 text-xl font-semibold text-white">
          {member.name}
        </h3>
        <p className="text-base text-ocean-light">{member.role}</p>
        {member.certification ? (
          <p className="mt-1 text-sm uppercase tracking-[0.15em] text-slate-400">
            {member.certification}
          </p>
        ) : null}

        <p className="mt-5 text-left text-base leading-7 text-slate-300">
          {member.bio}
        </p>
      </div>
    </div>
  );
}
