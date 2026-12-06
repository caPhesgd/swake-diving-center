"use client";

import Image from "next/image";
import { useState } from "react";
import { focusRing, Lightbox } from "@/components/lightbox";
import type { GalleryImage } from "@/lib/site-data";

type GalleryProps = {
  images: GalleryImage[];
};

const PREVIEW_COUNT = 3;

export function Gallery({ images }: GalleryProps) {
  const [openAt, setOpenAt] = useState<number | null>(null);

  if (!images?.length) return null;

  const previewImages = images.slice(0, PREVIEW_COUNT);

  return (
    <>
      <div className="mx-auto max-w-6xl space-y-4 px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {previewImages.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              onClick={() => setOpenAt(index)}
              aria-haspopup="dialog"
              aria-label={`View larger: ${image.alt}`}
              className={`relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-ocean-800 bg-ocean-900 ${focusRing}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-300 hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:scale-100"
                sizes="(max-width: 768px) 100vw, (max-width: 1152px) 33vw, 368px"
              />
            </button>
          ))}
        </div>

        {images.length > PREVIEW_COUNT && (
          <button
            type="button"
            onClick={() => setOpenAt(0)}
            aria-haspopup="dialog"
            className={`rounded text-base font-medium text-ocean transition hover:text-ocean-light ${focusRing}`}
          >
            View all {images.length} photos
          </button>
        )}
      </div>

      {openAt !== null && (
        <Lightbox images={images} startIndex={openAt} onClose={() => setOpenAt(null)} />
      )}
    </>
  );
}