import Image from "next/image";
import { type HeroSlide, HeroSlideshow } from "@/components/hero-slideshow";

type PageHeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  kicker?: string;
  image?: {
    src: string;
    alt: string;
  };
  actions?: React.ReactNode;
  // Several background photos that cross-fade (used instead of `image`).
  slides?: HeroSlide[];
  // Narrow column (same width as max-w-3xl content below) and tighter spacing.
  narrow?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  kicker,
  image,
  actions,
  slides,
  narrow = false,
}: PageHeroProps) {
  if (image || slides?.length) {
    return (
      <section className="relative overflow-hidden border-b border-ocean-800 bg-ocean-950">
        <div className="absolute inset-0">
          {slides?.length ? (
            <HeroSlideshow slides={slides} />
          ) : image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              className="object-cover object-[50%_62%]"
              sizes="100vw"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/70 to-ocean-950/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-ocean-950/60 via-ocean-950/10 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-36">
          {eyebrow ? (
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-ocean">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-7 text-slate-200">
            {description}
          </p>

          {kicker ? (
            <p className="mt-5 text-base font-medium text-ocean-light">{kicker}</p>
          ) : null}

          {actions ? (
            <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="border-ocean-800 bg-ocean-950">
      <div
        className={`mx-auto px-6 lg:px-8 ${
          narrow ? "max-w-3xl pb-6 pt-12 lg:pb-8 lg:pt-14" : "max-w-6xl py-16 lg:py-20"
        }`}
      >
        {eyebrow ? (
          <p className="text-base font-semibold uppercase tracking-[0.24em] text-ocean">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-7 text-slate-300">
          {description}
        </p>

        {kicker ? (
          <p className="mt-5 text-base font-medium text-ocean-light">{kicker}</p>
        ) : null}

        {actions ? (
          <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
        ) : null}
      </div>
    </section>
  );
}
