import Link from "next/link";
import Image from "next/image";
import type { ServiceSummary } from "@/lib/site-data";

type ServiceCardProps = {
  service: ServiceSummary;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-3xl bg-ocean-900/60">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>

      <div className="p-7">
        <p className="text-base text-ocean-light">
          {service.priceLabel}
        </p>

        <h2 className="mt-1 text-2xl font-semibold text-white">
          {service.title}
        </h2>

        <p className="mt-3 text-base leading-7 text-slate-300">
          {service.summary}
        </p>

        <Link
          href={service.href}
          className="mt-5 inline-flex items-center gap-2 rounded text-base font-semibold text-white after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light"
        >
          {service.ctaLabel}
          <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  );
}
