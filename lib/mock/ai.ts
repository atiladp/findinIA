import type { Category, Expense } from "@/lib/types";

export interface AiRecommendation {
  title: string;
  detail: string;
  impact: "alto" | "médio" | "baixo";
}

function sumByCategory(expenses: Expense[], categories: Category[]) {
  const map = new Map<string, number>();
  for (const e of expenses) {
    map.set(e.categoryId, (map.get(e.categoryId) ?? 0) + e.amount);
  }
  return categories
    .map((c) => ({ category: c, total: map.get(c.id) ?? 0 }))
    .filter((x) => x.total > 0)
    .sort((a, b) => b.total - a.total);
}

export function getMockAiRecommendations(
  monthLabel: string,
  expenses: Expense[],
  categories: Category[],
): { intro: string; items: AiRecommendation[] } {
  const totals = sumByCategory(expenses, categories);
  const top = totals[0];
  const second = totals[1];
  const totalSpend = expenses.reduce((s, e) => s + e.amount, 0);

  const items: AiRecommendation[] = [];

  if (top) {
    items.push({
      title: `Maior concentração: ${top.category.name}`,
      detail: `${top.category.name} responde por cerca de ${((top.total / totalSpend) * 100).toFixed(0)}% dos gastos em ${monthLabel}. Compare com meses anteriores e defina um teto mensal.`,
      impact: "alto",
    });
  }

  if (second) {
    items.push({
      title: `Segundo pilar de custo: ${second.category.name}`,
      detail: `Combine ${second.category.name} com ${top?.category.name ?? "outras rubricas"}: pequenos ajustes aqui costumam liberar fluxo rápido.`,
      impact: "médio",
    });
  }

  const recurring = expenses.filter(
    (e) => e.type === "recorrente" && e.recurrence?.active,
  );
  const recurringSum = recurring.reduce((s, e) => s + e.amount, 0);
  if (recurring.length > 0) {
    items.push({
      title: "Auditoria de recorrências",
      detail: `Há ${recurring.length} despesa(s) recorrente(s) somando R$ ${recurringSum.toFixed(2)}. Cancele serviços pouco usados ou troque por planos menores.`,
      impact: "alto",
    });
  }

  items.push({
    title: "Reserva de emergência",
    detail:
      "Com base no padrão atual, reserve um percentual fixo no dia do pagamento — automação reduz atrito e evita que o dinheiro “sobe” em gastos variáveis.",
    impact: "médio",
  });

  items.push({
    title: "Próximo passo",
    detail:
      "Marque uma revisão semanal de 10 minutos só para categorizar lançamentos; em mock, isso simula o hábito que a IA real reforçaria com alertas.",
    impact: "baixo",
  });

  return {
    intro: `Análise mock para ${monthLabel}: ${expenses.length} lançamento(s), total R$ ${totalSpend.toFixed(2)}. Substitua por chamada ao modelo escolhido em Configurações quando integrar API.`,
    items: items.slice(0, 6),
  };
}

export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
