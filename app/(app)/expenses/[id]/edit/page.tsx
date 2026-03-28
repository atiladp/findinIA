"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import { ExpenseFormModal } from "@/components/expenses/expense-modals";
import { useFinancy } from "@/contexts/financy-context";

export default function EditExpensePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { expenses } = useFinancy();
  const expense = expenses.find((e) => e.id === id);

  if (!expense) {
    return (
      <div className="mx-auto max-w-lg text-center">
        <h1 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[var(--text-primary)]">
          Despesa não encontrada
        </h1>
        <Link href="/expenses" className="btn-primary mt-6 inline-flex">
          Voltar ao histórico
        </Link>
      </div>
    );
  }

  return (
    <ExpenseFormModal
      open
      mode="edit"
      initial={expense}
      onOpenChange={(next) => {
        if (!next) router.push("/expenses");
      }}
    />
  );
}
