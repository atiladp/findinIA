/**
 * Camada de dados de despesas — hoje mock; substituir por queries Supabase (RLS).
 */

import type { Expense } from "@/lib/types";

export type ExpenseInput = Omit<Expense, "id">;
