import type { Blueprint } from "@/lib/blueprintTypes";

type TriggerCardProps = {
  blueprint: Blueprint;
};

export default function TriggerCard({ blueprint }: TriggerCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Trigger</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">{blueprint.trigger.name}</h2>
        </div>
        <span className="w-fit rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {blueprint.trigger.type}
        </span>
      </div>
      <p className="mt-4 leading-7 text-slate-700">{blueprint.trigger.description}</p>
      <div className="mt-5 rounded-2xl bg-slate-950 p-4 text-sm text-slate-100">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Example payload</p>
        <pre>{JSON.stringify(blueprint.trigger.examplePayload, null, 2)}</pre>
      </div>
    </section>
  );
}
