"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import BlueprintResult from "@/components/BlueprintResult";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import type { SavedBlueprint } from "@/lib/blueprintTypes";
import { getSavedBlueprint } from "@/lib/localStorage";

export default function BlueprintDetailPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const [item, setItem] = useState<SavedBlueprint | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!id) {
      setLoaded(true);
      return;
    }

    setItem(getSavedBlueprint(id));
    setLoaded(true);
  }, [id]);

  if (!loaded) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <EmptyState title="Loading blueprint" description="Checking browser local storage for this saved workflow blueprint." />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <EmptyState
          title="Blueprint not found"
          description="This saved blueprint may have been deleted or created in a different browser. Version 1 stores saved items only in local storage."
          action={
            <Link href="/saved" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700">
              Back to saved blueprints
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Saved blueprint"
        title={item.blueprint.workflowName}
        description={`Saved on ${new Date(item.createdAt).toLocaleString()}. This detail page reads from browser local storage.`}
        action={
          <Link href="/saved" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700">
            Back to saved
          </Link>
        }
      />
      <BlueprintResult blueprint={item.blueprint} showSaveButton={false} />
    </div>
  );
}
