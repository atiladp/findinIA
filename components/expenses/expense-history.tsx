"use client";

import { useMemo, useState } from "react";

import {
  DeleteExpenseModal,
  ExpenseFormModal,
} from "@/components/expenses/expense-modals";
import { useFinancy } from "@/contexts/financy-context";
import { currentYearMonth, formatBRL } from "@/lib/format";
import type { Expense } from "@/lib/types";

export function ExpenseHistory() {
  const {
    expenses,
    categories,
    deleteExpense,
    cancelRecurrence,
  } = useFinancy();
  const [month, setMonth] = useState(currentYearMonth());
  const [categoryId, setCategoryId] = useState<string>("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [editExpense, setEditExpense] = useState<Expense | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null);

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      if (!e.date.startsWith(month)) return false;
      if (categoryId !== "all" && e.categoryId !== categoryId) return false;
      return true;
    });
  }, [expenses, month, categoryId]);

  const catMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories],
  );

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Histórico
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-semibold text-[var(--text-primary)]">
            Despesas
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Filtre por mês e categoria. Ações são persistidas no navegador
            (mock).
          </p>
        </div>
        <button
          type="button"
          className="btn-primary w-fit"
          onClick={() => setCreateOpen(true)}
        >
          Novo gasto
        </button>
      </header>

      <div className="panel flex flex-wrap gap-4 p-4 md:p-6">
        <div>
          <label className="label" htmlFor="filter-month">
            Mês
          </label>
          <input
            id="filter-month"
            type="month"
            className="input-field w-auto min-w-[12rem]"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="filter-cat">
            Categoria
          </label>
          <select
            id="filter-cat"
            className="input-field min-w-[12rem]"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="all">Todas</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="panel overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[var(--bg-deep)]/60 text-xs uppercase tracking-wide text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-3 font-medium">Título</th>
                <th className="px-4 py-3 font-medium">Categoria</th>
                <th className="px-4 py-3 font-medium">Data</th>
                <th className="px-4 py-3 font-medium">Tipo</th>
                <th className="px-4 py-3 font-medium text-right">Valor</th>
                <th className="px-4 py-3 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-[var(--text-muted)]"
                  >
                    Nenhuma despesa neste filtro.
                  </td>
                </tr>
              ) : (
                filtered.map((e) => {
                  const cat = catMap.get(e.categoryId);
                  return (
                    <tr
                      key={e.id}
                      className="border-t border-[var(--border-subtle)]"
                    >
                      <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                        {e.title}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">
                        {cat?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">
                        {new Date(e.date + "T12:00:00").toLocaleDateString(
                          "pt-BR",
                        )}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">
                        {e.type === "recorrente" && e.recurrence?.active
                          ? "Recorrente"
                          : "Pontual"}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-[var(--text-primary)]">
                        {formatBRL(e.amount)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex flex-wrap justify-end gap-2">
                          <button
                            type="button"
                            className="btn-ghost py-1 text-xs"
                            onClick={() => setEditExpense(e)}
                          >
                            Editar
                          </button>
                          {e.type === "recorrente" && e.recurrence?.active ? (
                            <button
                              type="button"
                              className="btn-ghost py-1 text-xs"
                              onClick={() => cancelRecurrence(e.id)}
                            >
                              Cancelar recorrência
                            </button>
                          ) : null}
                          <button
                            type="button"
                            className="btn-danger"
                            onClick={() => setDeleteTarget(e)}
                          >
                            Excluir
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ExpenseFormModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        mode="create"
      />
      <ExpenseFormModal
        open={editExpense !== null}
        onOpenChange={(open) => {
          if (!open) setEditExpense(null);
        }}
        mode="edit"
        initial={editExpense ?? undefined}
      />
      <DeleteExpenseModal
        expense={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteExpense(deleteTarget.id);
        }}
      />
    </div>
  );
}
