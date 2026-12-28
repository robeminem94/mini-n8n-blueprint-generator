import type { BlueprintNode } from "@/lib/blueprintTypes";

type NodeListProps = {
  nodes: BlueprintNode[];
};

export default function NodeList({ nodes }: NodeListProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Required nodes</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">Automation building blocks</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{nodes.length} nodes</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {nodes.map((node) => (
          <article key={node.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">{node.type}</p>
                <h3 className="mt-2 font-semibold text-slate-950">{node.name}</h3>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">{node.id}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-700">{node.purpose}</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-slate-900">Input</dt>
                <dd className="mt-1 text-slate-600">{node.input || "Not specified"}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Output</dt>
                <dd className="mt-1 text-slate-600">{node.output || "Not specified"}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Configuration notes</dt>
                <dd className="mt-1 text-slate-600">{node.configurationNotes || "Not specified"}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
