import Link from "next/link";
import Image from "next/image";
import type { ServiceSummary } from "@/lib/site-data";

type ServiceCardProps = {
  service: ServiceSummary;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-ocean-800 bg-ocean-900 transition hover:border-ocean/40">
      <div className="relative aspect-[16/10]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">
          {service.priceLabel}
        </p>

        <h2 className="mt-2 text-2xl font-semibold text-white">
          {service.title}
        </h2>

        <p className="mt-3 text-base leading-7 text-slate-300">
          {service.summary}
        </p>

        <div className="mt-5">
          <Link
            href={service.href}
            className="inline-flex rounded-full border border-ocean/50 px-5 py-2.5 text-base font-semibold text-ocean-light transition hover:border-ocean hover:bg-ocean-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950"
          >
            {service.ctaLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
