"use client";

import { useState } from "react";

import { AiInsightsTrigger } from "@/components/dashboard/ai-insights-modal";
import { ExpenseCharts } from "@/components/dashboard/expense-charts";
import { RecentExpenses } from "@/components/dashboard/recent-expenses";
import { ExpenseFormModal } from "@/components/expenses/expense-modals";
import { useFinancy } from "@/contexts/financy-context";

export default function DashboardPage() {
  const { expenses, categories } = useFinancy();
  const [createOpen, setCreateOpen] = useState(false);
  const now = new Date();
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthExpenses = expenses.filter((e) => e.date.startsWith(ym));
  const total = monthExpenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10">
      <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Painel financeiro
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-semibold text-[var(--text-primary)] md:text-4xl">
            Visão do mês
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
            Total em{" "}
            {now.toLocaleDateString("pt-BR", {
              month: "long",
              year: "numeric",
            })}
            :{" "}
            <span className="font-semibold text-[var(--accent)]">
              {total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn-primary"
            onClick={() => setCreateOpen(true)}
          >
            Novo gasto
          </button>
          <AiInsightsTrigger monthExpenses={monthExpenses} />
        </div>
      </header>

      <ExpenseCharts expenses={monthExpenses} categories={categories} />
      <RecentExpenses expenses={expenses} categories={categories} />

      <ExpenseFormModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        mode="create"
      />
    </div>
  );
}
