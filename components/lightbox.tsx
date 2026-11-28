"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type LightboxImage = { src: string; alt: string };

type LightboxProps = {
  images: LightboxImage[];
  startIndex: number;
  onClose: () => void;
};

const SWIPE_THRESHOLD = 50;

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950";

/**
 * Full-screen photo viewer. Render it only while open:
 *   {open !== null && <Lightbox images={…} startIndex={open} onClose={() => setOpen(null)} />}
 * Focus moves to Close on open, is trapped inside, and returns to whatever
 * opened it on close. Arrow keys / swipe navigate; Escape or a backdrop tap closes.
 */
export function Lightbox({ images, startIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const showPrev = useCallback(
    () => setIndex((i) => (i - 1 + images.length) % images.length),
    [images.length]
  );
  const showNext = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);

  // Focus in on open, back to the trigger on close.
  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => returnTo?.focus();
  }, []);

  // Keyboard controls, focus trap, and scroll lock while open.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") showNext();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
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
  }, [onClose, showNext, showPrev]);

  // Only a clearly horizontal swipe changes the image; vertical drags are ignored.
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || images.length < 2) return;
    const t = e.changedTouches[0];
    const dx = start.x - t.clientX;
    const dy = start.y - t.clientY;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx > 0) showNext();
    else showPrev();
  };

  const active = images[index];
  const stop = (fn: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation();
    fn();
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={onTouchEnd}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={stop(onClose)}
        className={`absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/50 px-3 py-2 text-base font-semibold text-white ${focusRing}`}
      >
        Close
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={stop(showPrev)}
            className={`absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-4 py-3 text-white ${focusRing}`}
            aria-label="Previous photo"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            onClick={stop(showNext)}
            className={`absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-4 py-3 text-white ${focusRing}`}
            aria-label="Next photo"
          >
            <span aria-hidden="true">›</span>
          </button>
        </>
      )}

      <div className="relative h-[80vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <Image src={active.src} alt={active.alt} fill className="object-contain" sizes="100vw" />
      </div>

      {images.length > 1 ? (
        <p
          aria-live="polite"
          aria-atomic="true"
          className="absolute bottom-4 rounded-full bg-black/50 px-4 py-2 text-base text-white"
        >
          <span className="sr-only">Photo </span>
          {index + 1}
          <span aria-hidden="true"> / </span>
          <span className="sr-only"> of </span>
          {images.length}
          <span className="sr-only">: {active.alt}</span>
        </p>
      ) : null}
    </div>
  );
}
