"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";

import { useFinancy } from "@/contexts/financy-context";
import { AI_MODEL_OPTIONS } from "@/lib/constants/ai-models";
import { profileSchema } from "@/lib/schemas";

type ProfileValues = z.infer<typeof profileSchema>;

export function SettingsPageClient() {
  const { user, updateProfile, logout } = useFinancy();
  const router = useRouter();

  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    values: user
      ? {
          name: user.name,
          email: user.email,
          avatarUrl: user.avatarUrl ?? "",
        }
      : undefined,
  });

  const aiForm = useForm<{ aiModelId: string }>({
    values: user ? { aiModelId: user.aiModelId } : undefined,
  });

  const selectedModelId = useWatch({
    control: aiForm.control,
    name: "aiModelId",
  });

  function onSaveProfile(values: ProfileValues) {
    updateProfile({
      name: values.name,
      email: values.email,
      avatarUrl: values.avatarUrl || undefined,
    });
  }

  function onSaveAi(values: { aiModelId: string }) {
    updateProfile({ aiModelId: values.aiModelId });
  }

  function onLogout() {
    logout();
    router.replace("/");
  }

  return (
    <div className="mx-auto max-w-xl space-y-10">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Conta
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-semibold text-[var(--text-primary)]">
          Configurações
        </h1>
      </header>

      <section className="panel space-y-4 p-6">
        <h2 className="font-[family-name:var(--font-fraunces)] text-lg font-medium text-[var(--text-primary)]">
          Dados pessoais
        </h2>
        <form
          className="space-y-4"
          onSubmit={form.handleSubmit(onSaveProfile)}
          noValidate
        >
          <div>
            <label className="label" htmlFor="name">
              Nome
            </label>
            <input id="name" className="input-field" {...form.register("name")} />
            {form.formState.errors.name ? (
              <p className="error-text">{form.formState.errors.name.message}</p>
            ) : null}
          </div>
          <div>
            <label className="label" htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              className="input-field"
              {...form.register("email")}
            />
            {form.formState.errors.email ? (
              <p className="error-text">
                {form.formState.errors.email.message}
              </p>
            ) : null}
          </div>
          <div>
            <label className="label" htmlFor="avatar">
              URL da foto (opcional)
            </label>
            <input
              id="avatar"
              className="input-field"
              placeholder="https://"
              {...form.register("avatarUrl")}
            />
          </div>
          <button type="submit" className="btn-primary">
            Salvar perfil
          </button>
        </form>
      </section>

      <section className="panel space-y-4 p-6">
        <h2 className="font-[family-name:var(--font-fraunces)] text-lg font-medium text-[var(--text-primary)]">
          Modelo de IA
        </h2>
        <p className="text-sm text-[var(--text-muted)]">
          Escolha qual motor será usado nas análises quando a API estiver
          conectada. Hoje apenas o mock usa essa preferência na interface.
        </p>
        <form
          className="space-y-4"
          onSubmit={aiForm.handleSubmit(onSaveAi)}
          noValidate
        >
          <div>
            <label className="label" htmlFor="model">
              Provedor preferido
            </label>
            <select
              id="model"
              className="input-field"
              {...aiForm.register("aiModelId")}
            >
              {AI_MODEL_OPTIONS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {
                AI_MODEL_OPTIONS.find((m) => m.id === selectedModelId)
                  ?.description
              }
            </p>
          </div>
          <button type="submit" className="btn-ghost">
            Salvar preferência de IA
          </button>
        </form>
      </section>

      <section className="panel p-6">
        <h2 className="font-[family-name:var(--font-fraunces)] text-lg font-medium text-[var(--text-primary)]">
          Sessão
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Sair limpa o estado de sessão mock e redireciona ao login.
        </p>
        <button
          type="button"
          className="btn-danger mt-4"
          onClick={onLogout}
        >
          Sair da conta
        </button>
      </section>
    </div>
  );
}
