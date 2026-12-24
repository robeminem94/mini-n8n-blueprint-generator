"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ComplexityBadge from "@/components/ComplexityBadge";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import type { EstimatedComplexity, SavedBlueprint } from "@/lib/blueprintTypes";
import { deleteSavedBlueprint, getSavedBlueprints } from "@/lib/localStorage";

const complexityOptions: Array<"All" | EstimatedComplexity> = ["All", "Low", "Medium", "High"];

export default function SavedBlueprintsPage() {
  const [items, setItems] = useState<SavedBlueprint[]>([]);
  const [search, setSearch] = useState("");
  const [complexity, setComplexity] = useState<"All" | EstimatedComplexity>("All");
  const [triggerType, setTriggerType] = useState("All");
  const [deleteFailed, setDeleteFailed] = useState(false);

  useEffect(() => {
    setItems(getSavedBlueprints());
  }, []);

  function handleDelete(id: string) {
    try {
      deleteSavedBlueprint(id);
      setDeleteFailed(false);
    } catch {
      setDeleteFailed(true);
    }
    setItems(getSavedBlueprints());
  }

  const triggerTypes = ["All", ...Array.from(new Set(items.map((item) => item.blueprint.trigger.type)))];
  const filteredItems = items.filter((item) => {
    const matchesSearch = item.blueprint.workflowName.toLowerCase().includes(search.toLowerCase());
    const matchesComplexity = complexity === "All" || item.blueprint.estimatedComplexity === complexity;
    const matchesTriggerType = triggerType === "All" || item.blueprint.trigger.type === triggerType;

    return matchesSearch && matchesComplexity && matchesTriggerType;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Saved blueprints"
        title="Local workflow blueprint library"
        description="Saved blueprints are stored in your browser local storage for version 1. They are not sent to a database."
        action={
          <Link href="/generate" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700">
            Generate new blueprint
          </Link>
        }
      />

      <section className="mb-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Search by workflow name</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search saved blueprints"
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Filter by complexity</span>
            <select
              value={complexity}
              onChange={(event) => setComplexity(event.target.value as "All" | EstimatedComplexity)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            >
              {complexityOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-slate-800">Filter by trigger type</span>
            <select
              value={triggerType}
              onChange={(event) => setTriggerType(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            >
              {triggerTypes.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {deleteFailed ? (
        <div role="alert" className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          Could not delete this blueprint, because the browser blocked the change to local storage.
        </div>
      ) : null}

      {items.length === 0 ? (
        <EmptyState
          title="No saved blueprints yet"
          description="Generate a blueprint and use the save button to keep it in this browser. Saved items are useful for comparing workflow ideas or preparing portfolio demos."
          action={
            <Link href="/generate" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700">
              Generate your first blueprint
            </Link>
          }
        />
      ) : filteredItems.length === 0 ? (
        <EmptyState title="No blueprints match your filters" description="Try a broader search term, clear the complexity filter, or choose a different trigger type." />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredItems.map((item) => (
            <article key={item.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">{item.blueprint.trigger.type}</p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-950">{item.blueprint.workflowName}</h2>
                  <p className="mt-2 text-sm text-slate-500">{item.blueprint.businessType}</p>
                </div>
                <ComplexityBadge complexity={item.blueprint.estimatedComplexity} />
              </div>
              <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <span className="block font-semibold text-slate-900">Number of nodes</span>
                  <span className="mt-1 block">{item.blueprint.nodes.length}</span>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <span className="block font-semibold text-slate-900">Created date</span>
                  <span className="mt-1 block">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-600">{item.blueprint.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href={`/blueprint/${item.id}`}
                  className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  View details
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-full border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
