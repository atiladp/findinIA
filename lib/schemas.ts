import { z } from "zod";

export const loginSchema = z.object({
  email: z.email({ error: "E-mail inválido" }),
  password: z.string().min(4, "Mínimo 4 caracteres"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Informe seu nome"),
    email: z.email({ error: "E-mail inválido" }),
    password: z.string().min(4, "Mínimo 4 caracteres"),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: "As senhas não conferem",
    path: ["confirm"],
  });

export const expenseSchema = z.object({
  title: z.string().min(1, "Título obrigatório"),
  amount: z
    .string()
    .min(1, "Informe o valor")
    .transform((s) => Number(String(s).replace(",", ".")))
    .refine((n) => Number.isFinite(n) && n > 0, "Valor deve ser maior que zero"),
  date: z.string().min(1, "Data obrigatória"),
  categoryId: z.string().min(1, "Categoria obrigatória"),
  type: z.enum(["pontual", "recorrente"]),
  recurring: z.boolean().optional(),
});

export const profileSchema = z.object({
  name: z.string().min(2, "Nome muito curto"),
  email: z.email({ error: "E-mail inválido" }),
  avatarUrl: z.string().optional(),
});
