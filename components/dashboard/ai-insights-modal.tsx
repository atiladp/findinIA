"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { useFinancy } from "@/contexts/financy-context";
import { delay, getMockAiRecommendations } from "@/lib/mock/ai";
import { currentYearMonth, monthYearLabel } from "@/lib/format";
import type { Category, Expense } from "@/lib/types";

type Props = {
  monthExpenses: Expense[];
};

export function AiInsightsTrigger({ monthExpenses }: Props) {
  const { categories, user } = useFinancy();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [intro, setIntro] = useState<string | null>(null);
  const [items, setItems] = useState<
    { title: string; detail: string; impact: string }[]
  >([]);

  async function runAnalysis(cats: Category[]) {
    setLoading(true);
    setIntro(null);
    setItems([]);
    await delay(620);
    const ym = currentYearMonth();
    const label = monthYearLabel(ym);
    const modelNote = user?.aiModelId
      ? ` Preferência salva: ${user.aiModelId}.`
      : "";
    const result = getMockAiRecommendations(label, monthExpenses, cats);
    setIntro(result.intro + modelNote);
    setItems(result.items);
    setLoading(false);
  }

  return (
    <>
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="focus-ring relative w-full overflow-hidden rounded-2xl border border-[var(--accent)]/40 bg-gradient-to-br from-[var(--accent-dim)] to-transparent px-6 py-5 text-left shadow-[0_0_40px_-12px_var(--accent-glow)] md:max-w-md"
        onClick={() => {
          setOpen(true);
          void runAnalysis(categories);
        }}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Central de IA
        </span>
        <p className="mt-2 font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[var(--text-primary)]">
          Gerar recomendações do mês
        </p>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Mock local — simula o motor configurado em Configurações.
        </p>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !loading && setOpen(false)}
            role="presentation"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="panel max-h-[85vh] w-full max-w-lg overflow-y-auto p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="ai-modal-title"
            >
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="ai-modal-title"
                  className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[var(--text-primary)]"
                >
                  Recomendações personalizadas
                </h2>
                <button
                  type="button"
                  className="btn-ghost text-xs"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                >
                  Fechar
                </button>
              </div>

              {loading ? (
                <div className="mt-8 flex flex-col items-center gap-3 py-8">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
                  <p className="text-sm text-[var(--text-muted)]">
                    Processando seus dados mockados…
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {intro ? (
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {intro}
                    </p>
                  ) : null}
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li
                        key={item.title}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]/50 px-4 py-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-medium text-[var(--text-primary)]">
                            {item.title}
                          </p>
                          <span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                            {item.impact}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-[var(--text-muted)]">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
