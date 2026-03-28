"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";

import { DEFAULT_AI_MODEL_ID } from "@/lib/constants/ai-models";
import { STORAGE_VERSION } from "@/lib/constants/storage";
import type { ExpenseInput } from "@/lib/data/expenses";
import type { ProfileUpdate } from "@/lib/data/user";
import { DEMO_USER } from "@/lib/mock/demo-user";
import { createSeedExpenses, SEED_CATEGORIES } from "@/lib/mock/seed";
import { readSnapshot, writeSnapshot } from "@/lib/state/browser-storage";
import {
  emptySnapshot,
  type PersistedSnapshot,
} from "@/lib/state/persisted-types";
import type { Expense, User, UserCredentials } from "@/lib/types";

type Action =
  | { type: "HYDRATE"; payload: PersistedSnapshot }
  | { type: "LOGIN_OK"; payload: { userId: string } }
  | { type: "REGISTER_OK"; payload: { user: UserCredentials } }
  | { type: "LOGOUT" }
  | { type: "UPDATE_USER"; payload: ProfileUpdate }
  | { type: "ADD_EXPENSE"; payload: Expense }
  | { type: "UPDATE_EXPENSE"; payload: Expense }
  | { type: "DELETE_EXPENSE"; payload: { id: string } }
  | { type: "CANCEL_RECURRENCE"; payload: { id: string } };

function reducer(
  state: PersistedSnapshot,
  action: Action,
): PersistedSnapshot {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "LOGIN_OK":
      return { ...state, sessionUserId: action.payload.userId };
    case "REGISTER_OK": {
      return {
        ...state,
        users: [...state.users, action.payload.user],
        sessionUserId: action.payload.user.id,
      };
    }
    case "LOGOUT":
      return { ...state, sessionUserId: null };
    case "UPDATE_USER": {
      if (!state.sessionUserId) return state;
      const users = state.users.map((u) =>
        u.id === state.sessionUserId ? { ...u, ...action.payload } : u,
      );
      return { ...state, users };
    }
    case "ADD_EXPENSE":
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case "UPDATE_EXPENSE":
      return {
        ...state,
        expenses: state.expenses.map((e) =>
          e.id === action.payload.id ? action.payload : e,
        ),
      };
    case "DELETE_EXPENSE":
      return {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== action.payload.id),
      };
    case "CANCEL_RECURRENCE":
      return {
        ...state,
        expenses: state.expenses.map((e) =>
          e.id === action.payload.id
            ? {
                ...e,
                type: "pontual" as const,
                recurrence: e.recurrence
                  ? { ...e.recurrence, active: false }
                  : undefined,
              }
            : e,
        ),
      };
    default:
      return state;
  }
}

function ensureVersion(raw: PersistedSnapshot | null): PersistedSnapshot {
  const base = emptySnapshot();
  if (!raw || raw.version !== STORAGE_VERSION) {
    const mergedUsers = raw?.users?.length ? raw.users : [DEMO_USER];
    return {
      ...base,
      version: STORAGE_VERSION,
      users: mergedUsers,
      sessionUserId: raw?.sessionUserId ?? null,
      expenses:
        raw?.expenses?.length ? raw.expenses : createSeedExpenses(),
    };
  }
  return {
    ...base,
    ...raw,
    version: STORAGE_VERSION,
    users: raw.users ?? [],
    expenses: raw.expenses ?? [],
  };
}

function toPublicUser(cred: UserCredentials): User {
  return {
    id: cred.id,
    name: cred.name,
    email: cred.email,
    avatarUrl: cred.avatarUrl,
    aiModelId: cred.aiModelId,
  };
}

function newId(prefix: string) {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}`;
}

type FinancyContextValue = {
  hydrated: boolean;
  user: User | null;
  expenses: Expense[];
  categories: typeof SEED_CATEGORIES;
  login: (
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  register: (input: {
    name: string;
    email: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (patch: ProfileUpdate) => void;
  addExpense: (input: ExpenseInput) => void;
  updateExpense: (expense: Expense) => void;
  deleteExpense: (id: string) => void;
  cancelRecurrence: (id: string) => void;
};

const FinancyContext = createContext<FinancyContextValue | null>(null);

export function FinancyProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, emptySnapshot());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const snap = readSnapshot();
    dispatch({ type: "HYDRATE", payload: ensureVersion(snap) });
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    writeSnapshot(state);
  }, [state, mounted]);

  const user = useMemo((): User | null => {
    if (!state.sessionUserId) return null;
    const cred = state.users.find((u) => u.id === state.sessionUserId);
    return cred ? toPublicUser(cred) : null;
  }, [state.sessionUserId, state.users]);

  const login = useCallback(
    async (email: string, password: string) => {
      const cred = state.users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase(),
      );
      if (!cred || cred.password !== password) {
        return { ok: false as const, error: "E-mail ou senha inválidos." };
      }
      dispatch({ type: "LOGIN_OK", payload: { userId: cred.id } });
      return { ok: true as const };
    },
    [state.users],
  );

  const register = useCallback(
    async (input: { name: string; email: string; password: string }) => {
      if (
        state.users.some(
          (u) => u.email.toLowerCase() === input.email.toLowerCase(),
        )
      ) {
        return { ok: false as const, error: "Este e-mail já está cadastrado." };
      }
      const newUser: UserCredentials = {
        id: newId("user"),
        name: input.name,
        email: input.email,
        password: input.password,
        aiModelId: DEFAULT_AI_MODEL_ID,
      };
      dispatch({ type: "REGISTER_OK", payload: { user: newUser } });
      return { ok: true as const };
    },
    [state.users],
  );

  const logout = useCallback(() => dispatch({ type: "LOGOUT" }), []);

  const updateProfile = useCallback((patch: ProfileUpdate) => {
    dispatch({ type: "UPDATE_USER", payload: patch });
  }, []);

  const addExpense = useCallback((input: ExpenseInput) => {
    const expense: Expense = {
      ...input,
      id: newId("exp"),
    };
    dispatch({ type: "ADD_EXPENSE", payload: expense });
  }, []);

  const updateExpense = useCallback((expense: Expense) => {
    dispatch({ type: "UPDATE_EXPENSE", payload: expense });
  }, []);

  const deleteExpense = useCallback((id: string) => {
    dispatch({ type: "DELETE_EXPENSE", payload: { id } });
  }, []);

  const cancelRecurrence = useCallback((id: string) => {
    dispatch({ type: "CANCEL_RECURRENCE", payload: { id } });
  }, []);

  const value = useMemo(
    (): FinancyContextValue => ({
      hydrated: mounted,
      user,
      expenses: state.expenses,
      categories: SEED_CATEGORIES,
      login,
      register,
      logout,
      updateProfile,
      addExpense,
      updateExpense,
      deleteExpense,
      cancelRecurrence,
    }),
    [
      mounted,
      user,
      state.expenses,
      login,
      register,
      logout,
      updateProfile,
      addExpense,
      updateExpense,
      deleteExpense,
      cancelRecurrence,
    ],
  );

  return (
    <FinancyContext.Provider value={value}>{children}</FinancyContext.Provider>
  );
}

export function useFinancy() {
  const ctx = useContext(FinancyContext);
  if (!ctx) throw new Error("useFinancy must be used within FinancyProvider");
  return ctx;
}
