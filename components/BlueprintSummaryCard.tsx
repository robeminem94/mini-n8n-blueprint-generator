import type { Blueprint } from "@/lib/blueprintTypes";
import ComplexityBadge from "./ComplexityBadge";

type BlueprintSummaryCardProps = {
  blueprint: Blueprint;
};

export default function BlueprintSummaryCard({ blueprint }: BlueprintSummaryCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Workflow summary</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">{blueprint.workflowName}</h2>
          <p className="mt-2 text-sm font-medium text-slate-500">{blueprint.businessType}</p>
        </div>
        <ComplexityBadge complexity={blueprint.estimatedComplexity} />
      </div>
      <p className="mt-5 leading-7 text-slate-700">{blueprint.summary}</p>
      <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
        {blueprint.disclaimer}
      </div>
    </section>
  );
}
