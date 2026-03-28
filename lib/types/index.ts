export type ExpenseType = "pontual" | "recorrente";

export interface ExpenseRecurrence {
  monthly: boolean;
  active: boolean;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: string;
  categoryId: string;
  type: ExpenseType;
  recurrence?: ExpenseRecurrence;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  aiModelId: string;
}

/** Credencial mock local — substituir por Supabase Auth */
export interface UserCredentials extends User {
  password: string;
}

export interface AiModelOption {
  id: string;
  label: string;
  description: string;
}
