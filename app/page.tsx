import Link from "next/link";

const howItWorks = [
  {
    title: "Describe your workflow",
    description: "Start with a plain-language business process, the tools involved, and the outcome you want.",
  },
  {
    title: "AI maps the logic",
    description: "The app identifies the trigger, likely nodes, decisions, integrations, and missing information.",
  },
  {
    title: "Get a structured blueprint",
    description: "Review a conceptual n8n-style JSON plan plus a business-friendly implementation checklist.",
  },
];

const useCases = [
  "Lead intake automation",
  "Invoice processing",
  "CRM updates",
  "Support ticket routing",
  "Follow-up email automation",
  "Form-to-database workflows",
  "Slack or Notion notifications",
];

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_35%),radial-gradient(circle_at_top_right,#e0e7ff,transparent_30%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              AI automation planning for business workflows
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Mini n8n Blueprint Generator
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-600">
              Turn business processes into clear automation blueprints.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/generate"
                className="rounded-full bg-brand-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              >
                Generate Blueprint
              </Link>
              <Link
                href="/docs"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700"
              >
                View documentation
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-soft backdrop-blur">
            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-slate-100">
              <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">Conceptual workflow</p>
                  <h2 className="mt-2 font-semibold">Lead intake automation</h2>
                </div>
                <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">Medium</span>
              </div>
              <div className="space-y-3">
                {[
                  "Webhook Trigger receives contact form data",
                  "HubSpot Search Contact checks for existing lead",
                  "IF Condition routes create or update path",
                  "Gmail Send Email confirms the request",
                  "Slack Send Message notifies sales",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">From business language to automation structure</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {howItWorks.map((step, index) => (
            <article key={step.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Example use cases</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Useful automation ideas for real teams</h2>
              <p className="mt-4 leading-7 text-slate-600">
                Use the generator to quickly translate operational ideas into triggers, nodes, actions, and implementation steps.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {useCases.map((useCase) => (
                <div key={useCase} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700">
                  {useCase}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Why it matters</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Bridge the gap between process owners and builders</h2>
              <p className="mt-5 max-w-3xl leading-7 text-slate-300">
                Many businesses know what they want to automate but struggle to translate it into a technical workflow. This app bridges the gap between business language and automation structure.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm leading-6 text-slate-300">
                Version 1 generates conceptual planning blueprints with structured JSON, clear risks, and implementation checklists. It does not claim production-ready n8n import compatibility.
              </p>
              <Link
                href="/generate"
                className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
              >
                Start generating
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
