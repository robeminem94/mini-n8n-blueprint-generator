import type { BlueprintConnection } from "@/lib/blueprintTypes";

type ConnectionListProps = {
  connections: BlueprintConnection[];
};

export default function ConnectionList({ connections }: ConnectionListProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Node connections</p>
      <h2 className="mt-2 text-xl font-semibold text-slate-950">How the workflow moves</h2>
      <div className="mt-5 space-y-3">
        {connections.length > 0 ? (
          connections.map((connection, index) => (
            <div key={`${connection.from}-${connection.to}-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-semibold text-slate-950">
                  {connection.from} <span className="text-slate-400">to</span> {connection.to}
                </p>
                <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
                  {connection.condition || "Always"}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">No explicit connections were generated.</p>
        )}
      </div>
    </section>
  );
}
