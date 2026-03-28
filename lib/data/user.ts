/**
 * Camada de dados do usuário — hoje delega ao estado mock em memória/localStorage.
 * Trocar implementação por Supabase (`auth`, `profiles`) mantendo as mesmas assinaturas.
 */

import type { User } from "@/lib/types";

export type ProfileUpdate = Partial<
  Pick<User, "name" | "email" | "avatarUrl" | "aiModelId">
>;
