import { GEAR_RATES } from "@/lib/gear";
import { formatPeso } from "@/lib/payment";

// Gear rental price list (from lib/gear.ts).
export function GearRates({ className = "" }: { className?: string }) {
  return (
    <section className={className}>
      <h2 className="text-xl font-semibold text-white">
        Gear rental
      </h2>
      <p className="mt-2 text-base text-slate-400">
        Per day. Bring your own if you have it; tick what you need on the booking form.
      </p>
      <ul className="mt-4 divide-y divide-white/5">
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
