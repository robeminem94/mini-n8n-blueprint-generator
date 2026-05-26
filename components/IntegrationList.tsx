import type { RecommendedIntegration } from "@/lib/blueprintTypes";

type IntegrationListProps = {
  integrations: RecommendedIntegration[];
};

export default function IntegrationList({ integrations }: IntegrationListProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Recommended integrations</p>
      <h2 className="mt-2 text-xl font-semibold text-slate-950">Tools to connect</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => (
          <article key={`${integration.tool}-${integration.reason}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-semibold text-slate-950">{integration.tool}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">{integration.reason}</p>
            {integration.alternative ? (
              <p className="mt-3 text-sm text-slate-500">
                <span className="font-semibold text-slate-700">Alternative:</span> {integration.alternative}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
