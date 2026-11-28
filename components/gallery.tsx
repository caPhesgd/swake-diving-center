"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/lib/site-data";

type GalleryProps = {
  images: GalleryImage[];
};

const PREVIEW_COUNT = 3;
const SWIPE_THRESHOLD = 50;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950";

export function Gallery({ images }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const openAt = (index: number) => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const close = () => setLightboxOpen(false);

  // Move focus into the dialog on open; restore it to the trigger on close.
  useEffect(() => {
    if (!lightboxOpen) return;
    const returnTo = returnFocusRef.current;
    closeButtonRef.current?.focus();
    return () => {
      returnTo?.focus();
    };
  }, [lightboxOpen]);

  // Keyboard controls, focus trap, and scroll lock while open.
  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        showNext();
      } else if (e.key === "ArrowLeft") {
        showPrev();
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>("button")
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, showNext, showPrev]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  // Only a clearly horizontal swipe changes the image; vertical drags are ignored.
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = start.x - t.clientX;
    const dy = start.y - t.clientY;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx > 0) showNext();
    else showPrev();
  };

  if (!images?.length) return null;

  const previewImages = images.slice(0, PREVIEW_COUNT);
  const active = images[activeIndex];

  return (
    <>
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          {previewImages.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              onClick={() => openAt(index)}
              aria-haspopup="dialog"
              aria-label={`View larger: ${image.alt}`}
              className={`relative aspect-[4/5] overflow-hidden rounded-3xl border border-ocean-800 bg-ocean-900 ${focusRing}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-300 hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:scale-100"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </button>
          ))}
        </div>

        {images.length > PREVIEW_COUNT && (
          <button
            type="button"
            onClick={() => openAt(0)}
            aria-haspopup="dialog"
            className={`rounded text-base font-medium text-ocean transition hover:text-ocean-light ${focusRing}`}
          >
            View all {images.length} photos
          </button>
        )}
      </div>

      {lightboxOpen && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            className={`absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/50 px-3 py-2 text-base font-semibold text-white ${focusRing}`}
          >
            Close
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className={`absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-4 py-3 text-white ${focusRing}`}
                aria-label="Previous photo"
              >
                <span aria-hidden="true">‹</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className={`absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-4 py-3 text-white ${focusRing}`}
                aria-label="Next photo"
              >
                <span aria-hidden="true">›</span>
              </button>
            </>
          )}

          <div
            className="relative h-[75vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="absolute bottom-4 rounded-full bg-black/50 px-4 py-2 text-base text-white"
          >
            <span className="sr-only">Photo </span>
            {activeIndex + 1}
            <span aria-hidden="true"> / </span>
            <span className="sr-only"> of </span>
            {images.length}
            <span className="sr-only">: {active.alt}</span>
          </p>
        </div>
      )}
    </>
  );
}
