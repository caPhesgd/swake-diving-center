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
      <section className="relative overflow-hidden bg-ocean-950">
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
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/40 to-ocean-950/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-ocean-950/70 via-ocean-950/20 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-[120rem] px-6 py-28 lg:px-12 xl:px-16 lg:py-44">
          {eyebrow ? (
            <p className="text-base font-medium text-ocean-light">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
            {description}
          </p>

          {kicker ? (
            <p className="mt-5 text-base text-slate-400">{kicker}</p>
          ) : null}

          {actions ? (
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-ocean-950">
      <div
        className={`mx-auto max-w-[120rem] px-6 lg:px-12 xl:px-16 ${
          narrow ? "pb-6 pt-14 lg:pb-8 lg:pt-20" : "pb-12 pt-20 lg:pb-16 lg:pt-28"
        }`}
      >
        {eyebrow ? (
          <p className="text-base font-medium text-ocean-light">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          {description}
        </p>

        {kicker ? (
          <p className="mt-5 text-base text-slate-400">{kicker}</p>
        ) : null}

        {actions ? (
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>
        ) : null}
      </div>
    </section>
  );
}
