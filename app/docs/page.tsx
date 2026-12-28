import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { workflowTemplates } from "@/lib/examples";

const exampleInput = workflowTemplates[0];

const exampleOutput = {
  workflow: "Website form -> Check CRM contact -> IF contact exists -> Create or update contact -> Send confirmation email -> Notify Slack -> Create follow-up task",
  trigger: "Webhook Trigger",
  nodes: [
    "Webhook Trigger",
    "Set Data",
    "HubSpot Search Contact",
    "IF Condition",
    "HubSpot Create Contact",
    "HubSpot Update Contact",
    "Gmail Send Email",
    "Slack Send Message",
    "CRM Create Follow-up Task",
  ],
  note: "This is conceptual planning output and still needs manual setup inside n8n.",
};

const definitions = [
  {
    title: "Trigger",
    description: "The event that starts the workflow, such as a webhook, email, schedule, manual run, or app event.",
  },
  {
    title: "Node",
    description: "A single step in the automation, such as searching a CRM, sending an email, transforming data, or posting to Slack.",
  },
  {
    title: "Connection",
    description: "The path between nodes that defines the order of operations and any conditional route.",
  },
  {
    title: "Conditional logic",
    description: "A decision point that sends the workflow down different paths based on a condition, such as contact exists or invoice data is complete.",
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Documentation"
        title="How to use conceptual automation blueprints"
        description="Learn what this app does, what it does not do yet, and how to use the generated output when planning an n8n workflow."
        action={
          <Link href="/generate" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700">
            Generate blueprint
          </Link>
        }
      />

      <div className="space-y-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">What this app does</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Mini n8n Blueprint Generator turns a plain-language business process into a structured automation planning document. It identifies triggers, required nodes, node connections, workflow logic, recommended tools, risks, and implementation steps.
          </p>
        </section>

        <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-amber-950">Important version 1 note</h2>
          <p className="mt-4 leading-7 text-amber-900">
            This tool generates a conceptual automation blueprint. It is designed to help plan workflows before building them in n8n. It does not guarantee direct n8n import compatibility in version 1.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">What a conceptual n8n blueprint is</h2>
            <p className="mt-4 leading-7 text-slate-600">
              A conceptual blueprint is a structured plan for how an automation could work. It uses n8n-style ideas like triggers, nodes, parameters, and connections, but it is intended for planning and communication before the workflow is manually configured.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">What this app does not do yet</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              <li>It does not guarantee direct import compatibility with n8n.</li>
              <li>It does not configure production credentials or authentication.</li>
              <li>It does not validate against live n8n node schemas.</li>
              <li>It does not deploy workflows to an n8n instance.</li>
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">How to use the generated blueprint</h2>
          <ol className="mt-5 grid gap-3 md:grid-cols-2">
            {[
              "Review the summary and confirm the business goal.",
              "Check the trigger and example payload against the real source data.",
              "Use the required nodes list as a build plan in n8n.",
              "Review conditional logic before connecting branches.",
              "Resolve risks and missing information before production use.",
              "Use the checklist to configure, test, and document the workflow.",
            ].map((item, index) => (
              <li key={item} className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">Example input</h2>
            <pre className="mt-5 max-h-[520px] overflow-auto rounded-2xl bg-slate-950 p-5 text-sm leading-6 text-slate-100">
              {JSON.stringify(
                {
                  workflowName: exampleInput.workflowName,
                  businessType: exampleInput.businessType,
                  workflowDescription: exampleInput.workflowDescription,
                  triggerSource: exampleInput.triggerSource,
                  toolsCurrentlyUsed: exampleInput.toolsCurrentlyUsed,
                  desiredEndResult: exampleInput.desiredEndResult,
                  conditionalLogic: exampleInput.includeConditionalLogic,
                  humanApproval: exampleInput.includeHumanApproval,
                  complexity: exampleInput.approximateComplexity,
                },
                null,
                2,
              )}
            </pre>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">Example output</h2>
            <pre className="mt-5 max-h-[520px] overflow-auto rounded-2xl bg-slate-950 p-5 text-sm leading-6 text-slate-100">
              {JSON.stringify(exampleOutput, null, 2)}
            </pre>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">Triggers, nodes, and connections</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {definitions.map((definition) => (
              <article key={definition.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-950">{definition.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{definition.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
