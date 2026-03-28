"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { Category, Expense } from "@/lib/types";
import { formatBRL } from "@/lib/format";

type Props = {
  expenses: Expense[];
  categories: Category[];
};

function aggregate(expenses: Expense[], categories: Category[]) {
  const map = new Map<string, { name: string; value: number; color: string }>();
  for (const c of categories) {
    map.set(c.id, { name: c.name, value: 0, color: c.color });
  }
  for (const e of expenses) {
    const row = map.get(e.categoryId);
    if (row) row.value += e.amount;
  }
  return Array.from(map.values()).filter((d) => d.value > 0);
}

export function ExpenseCharts({ expenses, categories }: Props) {
  const data = aggregate(expenses, categories);

  if (!data.length) {
    return (
      <div className="panel flex min-h-[220px] items-center justify-center p-8 text-sm text-[var(--text-muted)]">
        Sem dados neste período para exibir gráficos.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="panel p-4 md:p-6">
        <h3 className="mb-4 font-[family-name:var(--font-fraunces)] text-lg font-medium text-[var(--text-primary)]">
          Distribuição (pizza)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={88}
                paddingAngle={2}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) =>
                  formatBRL(typeof value === "number" ? value : Number(value))
                }
                contentStyle={{
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="panel p-4 md:p-6">
        <h3 className="mb-4 font-[family-name:var(--font-fraunces)] text-lg font-medium text-[var(--text-primary)]">
          Comparativo (barras)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 8 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(148,163,184,0.15)"
              />
              <XAxis
                type="number"
                tickFormatter={(v) =>
                  `R$ ${Number(v).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`
                }
                stroke="var(--text-muted)"
              />
              <YAxis
                type="category"
                dataKey="name"
                width={96}
                stroke="var(--text-muted)"
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                formatter={(value) =>
                  formatBRL(typeof value === "number" ? value : Number(value))
                }
                contentStyle={{
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
