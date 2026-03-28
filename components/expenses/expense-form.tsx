"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";

import { useFinancy } from "@/contexts/financy-context";
import { expenseSchema } from "@/lib/schemas";
import type { Expense } from "@/lib/types";

type ExpenseFormInput = z.input<typeof expenseSchema>;
type ExpenseParsed = z.output<typeof expenseSchema>;

type Props = {
  mode: "create" | "edit";
  initial?: Expense;
  /** Forma compacta dentro de modal (sem painel duplicado). */
  embedded?: boolean;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export function ExpenseForm({
  mode,
  initial,
  embedded = false,
  onSuccess,
  onCancel,
}: Props) {
  const { categories, addExpense, updateExpense } = useFinancy();
  const router = useRouter();

  const form = useForm<ExpenseFormInput, unknown, ExpenseParsed>({
    resolver: zodResolver(expenseSchema),
    defaultValues: initial
      ? {
          title: initial.title,
          amount: String(initial.amount),
          date: initial.date,
          categoryId: initial.categoryId,
          type: initial.type,
          recurring: Boolean(
            initial.type === "recorrente" && initial.recurrence?.active,
          ),
        }
      : {
          title: "",
          amount: "",
          date: new Date().toISOString().slice(0, 10),
          categoryId: categories[0]?.id ?? "",
          type: "pontual",
          recurring: false,
        },
  });

  const type = useWatch({ control: form.control, name: "type" });
  const recurringWatch = useWatch({ control: form.control, name: "recurring" });

  function onSubmit(values: ExpenseParsed) {
    const payload: Omit<Expense, "id"> = {
      title: values.title,
      amount: values.amount,
      date: values.date,
      categoryId: values.categoryId,
      type: values.type,
      recurrence:
        values.type === "recorrente"
          ? { monthly: true, active: Boolean(values.recurring) }
          : undefined,
    };

    if (mode === "create") {
      addExpense(payload);
    } else if (initial) {
      updateExpense({ ...payload, id: initial.id });
    }
    if (onSuccess) {
      onSuccess();
    } else {
      router.push("/expenses");
    }
  }

  const formClass = embedded
    ? "mx-auto max-w-full space-y-5"
    : "panel mx-auto max-w-lg space-y-5 p-6 md:p-8";

  return (
    <form
      className={formClass}
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
    >
      <div>
        <label className="label" htmlFor="title">
          Título
        </label>
        <input id="title" className="input-field" {...form.register("title")} />
        {form.formState.errors.title ? (
          <p className="error-text">{form.formState.errors.title.message}</p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="amount">
            Valor (R$)
          </label>
          <input
            id="amount"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0,00"
            className="input-field"
            {...form.register("amount")}
          />
          {form.formState.errors.amount ? (
            <p className="error-text">{form.formState.errors.amount.message}</p>
          ) : null}
        </div>
        <div>
          <label className="label" htmlFor="date">
            Data
          </label>
          <input
            id="date"
            type="date"
            className="input-field"
            {...form.register("date")}
          />
          {form.formState.errors.date ? (
            <p className="error-text">{form.formState.errors.date.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="label" htmlFor="category">
          Categoria
        </label>
        <select
          id="category"
          className="input-field"
          {...form.register("categoryId")}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {form.formState.errors.categoryId ? (
          <p className="error-text">
            {form.formState.errors.categoryId.message}
          </p>
        ) : null}
      </div>

      <fieldset className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]/40 p-4">
        <legend className="px-1 text-sm font-medium text-[var(--text-muted)]">
          Tipo de despesa
        </legend>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-[var(--text-primary)]">
          <input type="radio" value="pontual" {...form.register("type")} />
          Pontual
        </label>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-[var(--text-primary)]">
          <input type="radio" value="recorrente" {...form.register("type")} />
          Recorrente
        </label>
      </fieldset>

      {type === "recorrente" ? (
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-dim)]/30 px-4 py-3 text-sm text-[var(--text-primary)]">
          <input type="checkbox" {...form.register("recurring")} />
          Repetir automaticamente todo mês
        </label>
      ) : null}

      {type === "recorrente" && recurringWatch === false ? (
        <p className="text-xs text-[var(--text-muted)]">
          Marque a repetição mensal para registrar como recorrência ativa.
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" className="btn-primary">
          {mode === "create" ? "Salvar despesa" : "Atualizar"}
        </button>
        {onCancel ? (
          <button type="button" className="btn-ghost" onClick={onCancel}>
            Cancelar
          </button>
        ) : (
          <Link href="/expenses" className="btn-ghost">
            Cancelar
          </Link>
        )}
      </div>
    </form>
  );
}
