import Link from "next/link";

import { formatBRL } from "@/lib/format";
import type { Category, Expense } from "@/lib/types";

type Props = {
  expenses: Expense[];
  categories: Category[];
};

export function RecentExpenses({ expenses, categories }: Props) {
  const sorted = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const top5 = sorted.slice(0, 5);
  const catMap = new Map(categories.map((c) => [c.id, c]));

  return (
    <div className="panel p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-medium text-[var(--text-primary)]">
          Despesas recentes
        </h3>
        <Link
          href="/expenses"
          className="focus-ring text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Ver todas
        </Link>
      </div>
      {top5.length === 0 ? (
        <p className="text-sm text-[var(--text-muted)]">
          Nenhuma despesa lançada ainda.
        </p>
      ) : (
        <ul className="space-y-3">
          {top5.map((e) => {
            const cat = catMap.get(e.categoryId);
            return (
              <li
                key={e.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deep)]/40 px-3 py-2"
              >
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    {e.title}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {cat?.name ?? "—"} ·{" "}
                    {new Date(e.date + "T12:00:00").toLocaleDateString("pt-BR")}
                    {e.type === "recorrente" && e.recurrence?.active ? (
                      <span className="ml-2 rounded-full bg-[var(--accent-dim)] px-2 py-0.5 text-[var(--accent)]">
                        Recorrente
                      </span>
                    ) : null}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold text-[var(--text-primary)]">
                  {formatBRL(e.amount)}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
