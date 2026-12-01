import { GEAR_RATES } from "@/lib/gear";
import { formatPeso } from "@/lib/payment";

// Gear rental price list (from lib/gear.ts).
export function GearRates({ className = "" }: { className?: string }) {
  return (
    <section className={`rounded-3xl border border-ocean-800 bg-ocean-900 p-6 ${className}`}>
      <h2 className="text-base font-semibold uppercase tracking-[0.2em] text-ocean">
        Gear rental
      </h2>
      <p className="mt-2 text-base text-slate-400">
        Per day. Bring your own if you have it; tick what you need on the booking form.
      </p>
      <ul className="mt-4 divide-y divide-ocean-800">
        {GEAR_RATES.map((item) => (
          <li key={item.label} className="flex items-baseline justify-between gap-4 py-2.5 text-base">
            <span className="text-slate-200">
              {item.label}
              {item.note ? <span className="text-slate-400"> ({item.note})</span> : null}
            </span>
            <span className="shrink-0 font-semibold tabular-nums text-ocean-light">
              {formatPeso(item.price)}
              <span className="font-normal text-slate-400">/day</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
