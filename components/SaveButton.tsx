"use client";

import { useState } from "react";
import type { Blueprint } from "@/lib/blueprintTypes";
import { saveBlueprint } from "@/lib/localStorage";

type SaveButtonProps = {
  blueprint: Blueprint;
};

export default function SaveButton({ blueprint }: SaveButtonProps) {
  const [saved, setSaved] = useState(false);

  function handleSave() {
    saveBlueprint(blueprint);
    setSaved(true);
  }

  return (
    <button
      type="button"
      onClick={handleSave}
      disabled={saved}
      className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-default disabled:bg-emerald-600"
    >
      {saved ? "Saved blueprint" : "Save blueprint"}
    </button>
  );
}
