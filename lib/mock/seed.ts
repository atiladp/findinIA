import type { Category, Expense } from "@/lib/types";

export const SEED_CATEGORIES: Category[] = [
  { id: "cat-alim", name: "Alimentação", color: "#34d399" },
  { id: "cat-trans", name: "Transporte", color: "#38bdf8" },
  { id: "cat-mor", name: "Moradia", color: "#a78bfa" },
  { id: "cat-lazer", name: "Lazer", color: "#fb7185" },
  { id: "cat-serv", name: "Serviços", color: "#fbbf24" },
  { id: "cat-out", name: "Outros", color: "#94a3b8" },
];

const today = new Date();
const y = today.getFullYear();
const m = String(today.getMonth() + 1).padStart(2, "0");

export function createSeedExpenses(): Expense[] {
  return [
    {
      id: "exp-1",
      title: "Supermercado semanal",
      amount: 428.9,
      date: `${y}-${m}-05`,
      categoryId: "cat-alim",
      type: "pontual",
    },
    {
      id: "exp-2",
      title: "Assinatura streaming",
      amount: 45.9,
      date: `${y}-${m}-01`,
      categoryId: "cat-lazer",
      type: "recorrente",
      recurrence: { monthly: true, active: true },
    },
    {
      id: "exp-3",
      title: "Combustível",
      amount: 220,
      date: `${y}-${m}-08`,
      categoryId: "cat-trans",
      type: "pontual",
    },
    {
      id: "exp-4",
      title: "Aluguel",
      amount: 1800,
      date: `${y}-${m}-10`,
      categoryId: "cat-mor",
      type: "recorrente",
      recurrence: { monthly: true, active: true },
    },
    {
      id: "exp-5",
      title: "Farmácia",
      amount: 87.5,
      date: `${y}-${m}-12`,
      categoryId: "cat-out",
      type: "pontual",
    },
    {
      id: "exp-6",
      title: "Academia",
      amount: 99.9,
      date: `${y}-${m}-02`,
      categoryId: "cat-serv",
      type: "recorrente",
      recurrence: { monthly: true, active: true },
    },
  ];
}
