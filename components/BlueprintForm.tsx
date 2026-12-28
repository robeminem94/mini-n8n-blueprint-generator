"use client";

import { FormEvent, useState } from "react";
import type { BlueprintFormInput } from "@/lib/blueprintTypes";
import { emptyBlueprintInput, workflowTemplates } from "@/lib/examples";
import { inputMaxLengths } from "@/lib/validation";

type BlueprintFormProps = {
  onSubmit: (input: BlueprintFormInput) => void;
  isLoading: boolean;
};

const triggerSources = [
  "Website form / webhook",
  "Website form",
  "Gmail",
  "Slack",
  "Webhook",
  "CRM",
  "Google Sheets",
  "Schedule",
  "Manual trigger",
  "Other",
];

const toolSuggestions = "Gmail, Google Sheets, HubSpot, Notion, Slack, Moneybird, Exact Online, Airtable, Trello";

export default function BlueprintForm({ onSubmit, isLoading }: BlueprintFormProps) {
  const [form, setForm] = useState<BlueprintFormInput>(emptyBlueprintInput);
  const [error, setError] = useState<string | null>(null);

  function update<Field extends keyof BlueprintFormInput>(field: Field, value: BlueprintFormInput[Field]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.workflowName.trim() || !form.businessType.trim() || !form.workflowDescription.trim() || !form.desiredEndResult.trim()) {
      setError("Please complete the workflow name, business type, description, and desired end result.");
      return;
    }

    setError(null);
    onSubmit(form);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Example templates</p>
          <h2 className="text-xl font-semibold text-slate-950">Load a realistic workflow</h2>
          <p className="text-sm leading-6 text-slate-600">Use a template to quickly test the generator or replace the details with your own process.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {workflowTemplates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => {
                setForm(template);
                setError(null);
              }}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-brand-200 hover:bg-brand-50"
            >
              <span className="font-semibold text-slate-950">{template.title}</span>
              <span className="mt-2 block text-sm leading-6 text-slate-600">{template.shortDescription}</span>
            </button>
          ))}
        </div>
      </section>

      <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Blueprint request</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">Describe the automation</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">The more specific the process, tools, and outcome are, the more useful the blueprint will be.</p>
        </div>

        {error ? <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div> : null}

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Workflow name</span>
            <input
              value={form.workflowName}
              maxLength={inputMaxLengths.workflowName}
              onChange={(event) => update("workflowName", event.target.value)}
              placeholder="New lead intake automation"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Business type</span>
            <input
              value={form.businessType}
              maxLength={inputMaxLengths.businessType}
              onChange={(event) => update("businessType", event.target.value)}
              placeholder="AI automation agency"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-sm font-semibold text-slate-800">Workflow description</span>
            <textarea
              value={form.workflowDescription}
              maxLength={inputMaxLengths.workflowDescription}
              onChange={(event) => update("workflowDescription", event.target.value)}
              rows={6}
              placeholder="When someone fills in a contact form, check if the customer already exists in the CRM..."
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Trigger source</span>
            <select
              value={form.triggerSource}
              onChange={(event) => update("triggerSource", event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            >
              {triggerSources.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Tools currently used</span>
            <input
              value={form.toolsCurrentlyUsed}
              maxLength={inputMaxLengths.toolsCurrentlyUsed}
              onChange={(event) => update("toolsCurrentlyUsed", event.target.value)}
              placeholder={toolSuggestions}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-sm font-semibold text-slate-800">Desired end result</span>
            <textarea
              value={form.desiredEndResult}
              maxLength={inputMaxLengths.desiredEndResult}
              onChange={(event) => update("desiredEndResult", event.target.value)}
              rows={3}
              placeholder="The lead is stored in the CRM, receives a confirmation email, and sales gets notified."
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Conditional logic?</span>
            <select
              value={form.includeConditionalLogic}
              onChange={(event) => update("includeConditionalLogic", event.target.value as BlueprintFormInput["includeConditionalLogic"])}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            >
              <option>Yes</option>
              <option>No</option>
              <option>Not sure</option>
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Human approval?</span>
            <select
              value={form.includeHumanApproval}
              onChange={(event) => update("includeHumanApproval", event.target.value as BlueprintFormInput["includeHumanApproval"])}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            >
              <option>Yes</option>
              <option>No</option>
              <option>Not sure</option>
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Approximate complexity</span>
            <select
              value={form.approximateComplexity}
              onChange={(event) => update("approximateComplexity", event.target.value as BlueprintFormInput["approximateComplexity"])}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            >
              <option>Simple</option>
              <option>Medium</option>
              <option>Advanced</option>
              <option>Not sure</option>
            </select>
          </label>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={isLoading}
            className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-wait disabled:bg-slate-400"
          >
            {isLoading ? "Generating blueprint..." : "Generate blueprint"}
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(emptyBlueprintInput);
              setError(null);
            }}
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Clear form
          </button>
        </div>
      </form>
    </div>
  );
}
