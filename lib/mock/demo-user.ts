import { DEFAULT_AI_MODEL_ID } from "@/lib/constants/ai-models";
import type { UserCredentials } from "@/lib/types";

/** Conta de demonstração quando não há dados em localStorage */
export const DEMO_USER: UserCredentials = {
  id: "user-demo",
  name: "Usuário demo",
  email: "demo@financy.ia",
  password: "demo",
  aiModelId: DEFAULT_AI_MODEL_ID,
};
