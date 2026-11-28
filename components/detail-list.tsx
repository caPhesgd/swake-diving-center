type DetailListProps = {
  title: string;
  items: string[];
};

export function DetailList({ title, items }: DetailListProps) {
  return (
    <section className="rounded-3xl border border-ocean-800 bg-ocean-900 p-6">
      <h2 className="text-base font-semibold uppercase tracking-[0.2em] text-ocean">
        {title}
      </h2>

      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-base leading-7 text-slate-300">
            <span className="mt-[0.6875rem] h-2 w-2 shrink-0 rounded-full bg-ocean" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
