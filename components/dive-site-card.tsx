"use client";

import { Camera, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { focusRing, Lightbox } from "@/components/lightbox";
import { type DiveSite, sitePhoto } from "@/lib/dive-sites";

export function DiveSiteCard({ site }: { site: DiveSite }) {
  const [openAt, setOpenAt] = useState<number | null>(null);

  // One list for the viewer: land photos first, then underwater.
  const photos = [
    ...site.land.map((f, i) => ({
      src: sitePhoto(site, f),
      alt: `${site.name} from land${site.land.length > 1 ? `, photo ${i + 1}` : ""}`,
    })),
    ...site.underwater.map((f, i) => ({
      src: sitePhoto(site, f),
      alt: `${site.name} underwater, photo ${i + 1}`,
    })),
  ];
  const cover = photos[0];
  const underwaterStart = site.land.length;

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-ocean-800 bg-ocean-900">
      {cover ? (
        <button
          type="button"
          onClick={() => setOpenAt(0)}
          aria-haspopup="dialog"
          aria-label={`View larger: ${cover.alt}`}
          className={`group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden ${focusRing}`}
        >
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 36rem"
            className="object-cover transition duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
          />
        </button>
      ) : (
        <div className="flex h-20 w-full items-center justify-center gap-2 bg-ocean-950/60 text-slate-400">
          <Camera aria-hidden="true" className="h-5 w-5" />
          <p className="text-sm">Photos coming soon</p>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-semibold text-white">{site.name}</h3>
        {site.description ? (
          <p className="mt-3 text-base leading-7 text-slate-300">{site.description}</p>
        ) : null}

        {site.underwater.length ? (
          <div className="mt-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">Underwater</p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {site.underwater.slice(0, 4).map((f, i) => {
                const index = underwaterStart + i;
                const more = i === 3 && site.underwater.length > 4 ? site.underwater.length - 4 : 0;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setOpenAt(index)}
                    aria-haspopup="dialog"
                    aria-label={`View larger: ${photos[index].alt}${more ? ` (and ${more} more)` : ""}`}
                    className={`relative aspect-square cursor-zoom-in overflow-hidden rounded-xl border border-ocean-800 ${focusRing}`}
                  >
                    <Image src={photos[index].src} alt={photos[index].alt} fill sizes="9rem" className="object-cover" />
                    {more ? (
                      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-black/55 text-lg font-semibold text-white">
                        +{more}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="mt-auto pt-6">
          <a
            href={site.maps}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full border border-ocean/50 px-5 py-2.5 text-base font-semibold text-ocean-light transition hover:border-ocean hover:bg-ocean-800 ${focusRing}`}
          >
            <MapPin aria-hidden="true" className="h-5 w-5" />
            Open in Google Maps
          </a>
        </div>
      </div>

      {openAt !== null && <Lightbox images={photos} startIndex={openAt} onClose={() => setOpenAt(null)} />}
    </article>
  );
}
