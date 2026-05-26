type ChecklistProps = {
  title: string;
  eyebrow?: string;
  items: string[];
};

export default function Checklist({ title, eyebrow, items }: ChecklistProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{eyebrow}</p> : null}
      <h2 className="mt-2 text-xl font-semibold text-slate-950">{title}</h2>
      <ol className="mt-5 space-y-3">
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-semibold text-white">
              {index + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
