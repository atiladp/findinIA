"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

import { ExpenseForm } from "@/components/expenses/expense-form";
import { formatBRL } from "@/lib/format";
import type { Expense } from "@/lib/types";

type FormModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  initial?: Expense;
};

export function ExpenseFormModal({
  open,
  onOpenChange,
  mode,
  initial,
}: FormModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onOpenChange(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const titleId =
    mode === "create" ? "expense-modal-novo-title" : "expense-modal-edit-title";
  const title =
    mode === "create" ? "Nova despesa" : "Editar despesa";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onOpenChange(false)}
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="panel max-h-[90vh] w-full max-w-lg overflow-y-auto p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {mode === "create" ? "Lançamento" : "Edição"}
                </p>
                <h2
                  id={titleId}
                  className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[var(--text-primary)]"
                >
                  {title}
                </h2>
                {mode === "create" ? (
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Gastos pontuais ou recorrentes ficam salvos apenas no mock
                    local.
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                className="btn-ghost shrink-0 text-xs"
                onClick={() => onOpenChange(false)}
              >
                Fechar
              </button>
            </div>
            {mode === "edit" && !initial ? (
              <p className="text-sm text-[var(--text-muted)]">
                Despesa não encontrada.
              </p>
            ) : (
              <ExpenseForm
                key={mode === "edit" && initial ? initial.id : "create"}
                mode={mode}
                initial={initial}
                embedded
                onSuccess={() => onOpenChange(false)}
                onCancel={() => onOpenChange(false)}
              />
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

type DeleteModalProps = {
  expense: Expense | null;
  onClose: () => void;
  onConfirm: () => void;
};

export function DeleteExpenseModal({
  expense,
  onClose,
  onConfirm,
}: DeleteModalProps) {
  const open = expense !== null;

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && expense ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="panel w-full max-w-md p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-expense-title"
            aria-describedby="delete-expense-desc"
          >
            <h2
              id="delete-expense-title"
              className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[var(--text-primary)]"
            >
              Excluir despesa?
            </h2>
            <p
              id="delete-expense-desc"
              className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]"
            >
              <span className="font-medium text-[var(--text-primary)]">
                {expense.title}
              </span>{" "}
              ({formatBRL(expense.amount)}) será removida do histórico local
              (mock). Esta ação não pode ser desfeita.
            </p>
            <div className="mt-8 flex flex-wrap justify-end gap-3">
              <button type="button" className="btn-ghost" onClick={onClose}>
                Cancelar
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
              >
                Excluir
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
