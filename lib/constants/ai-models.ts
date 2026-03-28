import type { AiModelOption } from "@/lib/types";

export const AI_MODEL_OPTIONS: AiModelOption[] = [
  {
    id: "gpt-4o",
    label: "GPT-4o",
    description: "OpenAI — equilíbrio qualidade e latência",
  },
  {
    id: "claude-3-5-sonnet",
    label: "Claude 3.5 Sonnet",
    description: "Anthropic — análises longas e nuance",
  },
  {
    id: "gemini-1-5-pro",
    label: "Gemini 1.5 Pro",
    description: "Google — contexto amplo",
  },
  {
    id: "local-mock",
    label: "Motor mock (offline)",
    description: "Dados de demonstração sem API",
  },
];

export const DEFAULT_AI_MODEL_ID = "gpt-4o";
