"use client";

import Link from "next/link";
import { useState } from "react";
import type { Blueprint } from "@/lib/blueprintTypes";
import { saveBlueprint } from "@/lib/localStorage";

type SaveButtonProps = {
  blueprint: Blueprint;
};

export default function SaveButton({ blueprint }: SaveButtonProps) {
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const saved = status === "saved";

  function handleSave() {
    try {
      saveBlueprint(blueprint);
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleSave}
        disabled={saved}
        className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-default disabled:bg-emerald-600"
      >
        {saved ? "Saved blueprint" : "Save blueprint"}
      </button>
      {saved ? (
        <Link href="/saved" className="px-2 py-2 text-sm font-semibold text-brand-700 underline">
          View saved blueprints
        </Link>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="w-full text-sm text-rose-700">
          Could not save in this browser. Copy the full blueprint JSON instead.
        </p>
      ) : null}
    </>
  );
}
