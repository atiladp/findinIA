"use client";

import { useRouter } from "next/navigation";

import { ExpenseFormModal } from "@/components/expenses/expense-modals";

export default function NewExpensePage() {
  const router = useRouter();

  return (
    <ExpenseFormModal
      open
      mode="create"
      onOpenChange={(next) => {
        if (!next) router.push("/expenses");
      }}
    />
  );
}
