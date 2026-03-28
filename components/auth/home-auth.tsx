"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { useFinancy } from "@/contexts/financy-context";
import { loginSchema, registerSchema } from "@/lib/schemas";
import type { z } from "zod";

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;

export function HomeAuth() {
  const { user, hydrated, login, register } = useFinancy();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated) return;
    if (user) router.replace("/dashboard");
  }, [hydrated, user, router]);

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirm: "",
    },
  });

  async function onLogin(values: LoginValues) {
    setFormError(null);
    const res = await login(values.email, values.password);
    if (!res.ok) {
      setFormError(res.error ?? "Não foi possível entrar.");
      return;
    }
    router.push("/dashboard");
  }

  async function onRegister(values: RegisterValues) {
    setFormError(null);
    const res = await register({
      name: values.name,
      email: values.email,
      password: values.password,
    });
    if (!res.ok) {
      setFormError(res.error ?? "Cadastro inválido.");
      return;
    }
    router.push("/dashboard");
  }

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="relative flex min-h-screen flex-1 flex-col items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="panel relative z-10 w-full max-w-md p-8 md:p-10"
      >
        <div className="mb-8 text-center">
          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-semibold text-[var(--text-primary)]">
            Finançy IA
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Reduza custos com análises orientadas por IA — demo com dados
            mockados.
          </p>
        </div>

        <div className="mb-6 flex rounded-full bg-[var(--bg-deep)] p-1">
          <button
            type="button"
            className={`focus-ring flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
              mode === "login"
                ? "bg-[var(--accent-dim)] text-[var(--accent)]"
                : "text-[var(--text-muted)]"
            }`}
            onClick={() => {
              setMode("login");
              setFormError(null);
            }}
          >
            Entrar
          </button>
          <button
            type="button"
            className={`focus-ring flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
              mode === "register"
                ? "bg-[var(--accent-dim)] text-[var(--accent)]"
                : "text-[var(--text-muted)]"
            }`}
            onClick={() => {
              setMode("register");
              setFormError(null);
            }}
          >
            Cadastro
          </button>
        </div>

        {formError ? (
          <p className="error-text mb-4 text-center" role="alert">
            {formError}
          </p>
        ) : null}

        {mode === "login" ? (
          <form
            className="space-y-4"
            onSubmit={loginForm.handleSubmit(onLogin)}
            noValidate
          >
            <div>
              <label className="label" htmlFor="login-email">
                E-mail
              </label>
              <input
                id="login-email"
                className="input-field"
                type="email"
                autoComplete="email"
                {...loginForm.register("email")}
              />
              {loginForm.formState.errors.email ? (
                <p className="error-text">
                  {loginForm.formState.errors.email.message}
                </p>
              ) : null}
            </div>
            <div>
              <label className="label" htmlFor="login-password">
                Senha
              </label>
              <input
                id="login-password"
                className="input-field"
                type="password"
                autoComplete="current-password"
                {...loginForm.register("password")}
              />
              {loginForm.formState.errors.password ? (
                <p className="error-text">
                  {loginForm.formState.errors.password.message}
                </p>
              ) : null}
            </div>
            <button type="submit" className="btn-primary mt-2 w-full">
              Entrar
            </button>
          </form>
        ) : (
          <form
            className="space-y-4"
            onSubmit={registerForm.handleSubmit(onRegister)}
            noValidate
          >
            <div>
              <label className="label" htmlFor="reg-name">
                Nome
              </label>
              <input
                id="reg-name"
                className="input-field"
                {...registerForm.register("name")}
              />
              {registerForm.formState.errors.name ? (
                <p className="error-text">
                  {registerForm.formState.errors.name.message}
                </p>
              ) : null}
            </div>
            <div>
              <label className="label" htmlFor="reg-email">
                E-mail
              </label>
              <input
                id="reg-email"
                className="input-field"
                type="email"
                autoComplete="email"
                {...registerForm.register("email")}
              />
              {registerForm.formState.errors.email ? (
                <p className="error-text">
                  {registerForm.formState.errors.email.message}
                </p>
              ) : null}
            </div>
            <div>
              <label className="label" htmlFor="reg-password">
                Senha
              </label>
              <input
                id="reg-password"
                className="input-field"
                type="password"
                autoComplete="new-password"
                {...registerForm.register("password")}
              />
              {registerForm.formState.errors.password ? (
                <p className="error-text">
                  {registerForm.formState.errors.password.message}
                </p>
              ) : null}
            </div>
            <div>
              <label className="label" htmlFor="reg-confirm">
                Confirmar senha
              </label>
              <input
                id="reg-confirm"
                className="input-field"
                type="password"
                autoComplete="new-password"
                {...registerForm.register("confirm")}
              />
              {registerForm.formState.errors.confirm ? (
                <p className="error-text">
                  {registerForm.formState.errors.confirm.message}
                </p>
              ) : null}
            </div>
            <button type="submit" className="btn-primary mt-2 w-full">
              Criar conta
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
          Conta demo:{" "}
          <button
            type="button"
            className="text-[var(--accent)] underline-offset-2 hover:underline"
            onClick={() => {
              loginForm.setValue("email", "demo@financy.ia");
              loginForm.setValue("password", "demo");
              setMode("login");
            }}
          >
            demo@financy.ia
          </button>{" "}
          / senha{" "}
          <span className="font-medium text-[var(--text-primary)]">demo</span>
        </p>
      </motion.div>

      <footer className="mt-10 text-center text-xs text-[var(--text-muted)]">
        Deploy pensado para Vercel · Supabase em breve
      </footer>
    </div>
  );
}
