"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { focusRing, Lightbox } from "@/components/lightbox";

// A single image that opens full-screen when clicked (e.g. the About page main photo).
export function ZoomableImage({
  className = "",
  buttonClassName = "",
  ...image
}: ImageProps & { alt: string; src: string; buttonClassName?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`View larger: ${image.alt}`}
        className={`group block w-full cursor-zoom-in overflow-hidden ${focusRing} ${buttonClassName}`}
      >
        <Image
          {...image}
          alt={image.alt}
          className={`transition duration-300 group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${className}`}
        />
      </button>
      {open && (
        <Lightbox images={[{ src: image.src, alt: image.alt }]} startIndex={0} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
