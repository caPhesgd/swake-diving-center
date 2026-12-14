type DetailListProps = {
  title: string;
  items: string[];
};

export function DetailList({ title, items }: DetailListProps) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-white">
        {title}
      </h2>

      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-base leading-7 text-slate-300">
            <span className="mt-[0.75rem] h-1.5 w-1.5 shrink-0 rounded-full bg-ocean-light/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
