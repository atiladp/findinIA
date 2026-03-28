import { STORAGE_KEY } from "@/lib/constants/storage";
import type { PersistedSnapshot } from "@/lib/state/persisted-types";

export function readSnapshot(): PersistedSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedSnapshot;
  } catch {
    return null;
  }
}

export function writeSnapshot(snapshot: PersistedSnapshot) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}
