import type { Expense, UserCredentials } from "@/lib/types";
import { STORAGE_VERSION } from "@/lib/constants/storage";

export interface PersistedSnapshot {
  version: typeof STORAGE_VERSION;
  users: UserCredentials[];
  sessionUserId: string | null;
  expenses: Expense[];
}

export function emptySnapshot(): PersistedSnapshot {
  return {
    version: STORAGE_VERSION,
    users: [],
    sessionUserId: null,
    expenses: [],
  };
}

