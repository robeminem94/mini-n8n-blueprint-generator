import type { Blueprint, SavedBlueprint } from "./blueprintTypes";

const STORAGE_KEY = "mini-n8n-blueprint-generator:saved-blueprints";

function canUseStorage() {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    // Browsers that block site data throw when localStorage is accessed.
    return false;
  }
}

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function getSavedBlueprints(): SavedBlueprint[] {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedBlueprint[]) : [];
  } catch {
    return [];
  }
}

export function getSavedBlueprint(id: string): SavedBlueprint | null {
  return getSavedBlueprints().find((item) => item.id === id) ?? null;
}

export function saveBlueprint(blueprint: Blueprint): SavedBlueprint {
  const savedBlueprint: SavedBlueprint = {
    id: createId(),
    createdAt: new Date().toISOString(),
    blueprint,
  };

  const nextItems = [savedBlueprint, ...getSavedBlueprints()];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));

  return savedBlueprint;
}

export function deleteSavedBlueprint(id: string) {
  const nextItems = getSavedBlueprints().filter((item) => item.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
}
