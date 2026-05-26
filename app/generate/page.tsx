"use client";

import { useState } from "react";
import BlueprintForm from "@/components/BlueprintForm";
import BlueprintResult from "@/components/BlueprintResult";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import type { Blueprint, BlueprintFormInput } from "@/lib/blueprintTypes";

type GenerateResponse =
  | { blueprint: Blueprint }
  | { error: string; message?: string; details?: string[] };

export default function GeneratePage() {
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate(input: BlueprintFormInput) {
    setIsLoading(true);
    setError(null);
    setBlueprint(null);

    try {
      const response = await fetch("/api/generate-blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const data = (await response.json()) as GenerateResponse;

      if (!response.ok || !("blueprint" in data)) {
        const details = "details" in data && data.details ? ` ${data.details.join(" ")}` : "";
        const fallback = "Blueprint generation failed. Please retry.";
        const message = "message" in data && data.message ? data.message : "error" in data ? data.error : fallback;
        throw new Error(`${message}${details}`.trim());
      }

      setBlueprint(data.blueprint);
    } catch (caughtError) {
      const message = caughtError instanceof Error ? caughtError.message : "Something went wrong while generating the blueprint.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Generator"
        title="Create a conceptual n8n-style blueprint"
        description="Describe a business process, select the tools involved, and generate a structured automation plan with nodes, connections, risks, and implementation steps."
      />

      <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr] xl:items-start">
        <BlueprintForm onSubmit={handleGenerate} isLoading={isLoading} />

        <div className="space-y-6">
          {isLoading ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="mb-5 h-3 w-28 rounded-full bg-slate-200" />
              <div className="space-y-3">
                <div className="h-5 w-3/4 animate-pulse rounded-full bg-slate-200" />
                <div className="h-5 w-full animate-pulse rounded-full bg-slate-200" />
                <div className="h-5 w-2/3 animate-pulse rounded-full bg-slate-200" />
              </div>
              <p className="mt-6 text-sm leading-6 text-slate-600">Generating a structured blueprint from your workflow description. This can take a few seconds.</p>
            </div>
          ) : null}

          {error ? (
            <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-800 shadow-sm">
              <h2 className="font-semibold">Blueprint generation failed</h2>
              <p className="mt-2 text-sm leading-6">{error}</p>
              <p className="mt-4 text-sm leading-6">Check your API key, make the workflow description specific, and retry. If the AI returned invalid JSON, retrying usually fixes it.</p>
            </div>
          ) : null}

          {!blueprint && !isLoading && !error ? (
            <EmptyState
              title="Your blueprint will appear here"
              description="Load a template or describe your own process. The result includes a workflow summary, trigger, required nodes, connections, risks, and conceptual JSON."
            />
          ) : null}

          {blueprint ? <BlueprintResult blueprint={blueprint} /> : null}
        </div>
      </div>
    </div>
  );
}
