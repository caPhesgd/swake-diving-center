"use client";

import Image from "next/image";
import { useState } from "react";
import { focusRing, Lightbox } from "@/components/lightbox";

export type MosaicPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

// Photos at their natural shape (no cropping), so group shots never lose heads.
// Phones: one swipeable row (keeps the page short, photos stay large).
// Tablet and up: balanced two-column tiles.
// Tap/click a photo to open it full-screen; arrows/swipe move through the set.
export function PhotoMosaic({
  photos,
  label,
  className = "",
}: {
  photos: MosaicPhoto[];
  label: string;
  className?: string;
}) {
  const [openAt, setOpenAt] = useState<number | null>(null);

  return (
    <div className={`min-w-0 ${className}`}>
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light sm:mx-0 sm:block sm:columns-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {photos.map((photo, index) => (
          <figure
            key={photo.src}
            className="h-72 shrink-0 snap-start sm:mb-4 sm:h-auto sm:break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setOpenAt(index)}
              aria-haspopup="dialog"
              aria-label={`View larger: ${photo.alt}`}
              className={`group block h-full cursor-zoom-in overflow-hidden rounded-2xl border border-ocean-800 bg-ocean-900 sm:h-auto sm:w-full ${focusRing}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 28rem"
                className="h-full w-auto max-w-none transition duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-auto sm:w-full sm:max-w-full"
              />
            </button>
          </figure>
        ))}
      </div>
      {photos.length > 1 ? (
        <p aria-hidden="true" className="mt-2 text-sm text-slate-400 sm:hidden">
          Swipe for more · tap a photo to enlarge
        </p>
      ) : null}

      {openAt !== null && (
        <Lightbox images={photos} startIndex={openAt} onClose={() => setOpenAt(null)} />
      )}
    </div>
  );
}
