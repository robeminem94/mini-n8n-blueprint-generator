"use client";

import Link from "next/link";
import type { Blueprint } from "@/lib/blueprintTypes";
import BlueprintSummaryCard from "./BlueprintSummaryCard";
import Checklist from "./Checklist";
import ConnectionList from "./ConnectionList";
import CopyButton from "./CopyButton";
import IntegrationList from "./IntegrationList";
import JsonViewer from "./JsonViewer";
import NodeList from "./NodeList";
import SaveButton from "./SaveButton";
import TriggerCard from "./TriggerCard";

type BlueprintResultProps = {
  blueprint: Blueprint;
  showSaveButton?: boolean;
  onReset?: () => void;
};

const generateAnotherClassName =
  "rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700";

export default function BlueprintResult({ blueprint, showSaveButton = true, onReset }: BlueprintResultProps) {
  const fullJson = JSON.stringify(blueprint, null, 2);
  const checklist = blueprint.implementationChecklist.map((item, index) => `${index + 1}. ${item}`).join("\n");

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Generated result</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950">Review, copy, or save this blueprint</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={fullJson} label="Copy full blueprint JSON" />
            <CopyButton text={checklist} label="Copy implementation checklist" />
            <CopyButton text={blueprint.humanReadableExplanation} label="Copy client explanation" />
            {showSaveButton ? <SaveButton blueprint={blueprint} /> : null}
            {onReset ? (
              <button type="button" onClick={onReset} className={generateAnotherClassName}>
                Generate another blueprint
              </button>
            ) : (
              <Link href="/generate" className={generateAnotherClassName}>
                Generate another blueprint
              </Link>
            )}
          </div>
        </div>
      </section>

      <BlueprintSummaryCard blueprint={blueprint} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <TriggerCard blueprint={blueprint} />
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Client explanation</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">Human-readable explanation</h2>
          <p className="mt-5 leading-7 text-slate-700">{blueprint.humanReadableExplanation}</p>
        </section>
      </div>

      <NodeList nodes={blueprint.nodes} />
      <ConnectionList connections={blueprint.connections} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Checklist title="Step-by-step automation logic" eyebrow="Workflow logic" items={blueprint.workflowLogic} />
        <Checklist title="Implementation checklist" eyebrow="Build checklist" items={blueprint.implementationChecklist} />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Conditional logic</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">Decision points</h2>
          <div className="mt-5 space-y-4">
            {blueprint.conditionalLogic.length > 0 ? (
              blueprint.conditionalLogic.map((condition, index) => (
                <article key={`${condition.condition}-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-semibold text-slate-950">{condition.condition}</h3>
                  <p className="mt-3 text-sm leading-6 text-emerald-700"><span className="font-semibold">True path:</span> {condition.truePath}</p>
                  <p className="mt-2 text-sm leading-6 text-rose-700"><span className="font-semibold">False path:</span> {condition.falsePath}</p>
                </article>
              ))
            ) : (
              <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">No conditional logic was recommended.</p>
            )}
          </div>
        </section>

        <Checklist title="Risks and missing information" eyebrow="Planning gaps" items={blueprint.risksAndMissingInfo} />
      </div>

      <IntegrationList integrations={blueprint.recommendedIntegrations} />
      <JsonViewer title="Conceptual n8n-style JSON blueprint" data={blueprint.n8nStyleBlueprint} />
    </div>
  );
}
