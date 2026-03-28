"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useFinancy } from "@/contexts/financy-context";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, hydrated } = useFinancy();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;
    if (!user) router.replace("/");
  }, [hydrated, user, router]);

  if (!hydrated || !user) {
    return (
      <div className="flex min-h-[60vh] flex-1 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div
            className="h-10 w-10 animate-pulse rounded-full border-2 border-[var(--accent)] border-t-transparent"
            aria-hidden
          />
          <p className="text-sm text-[var(--text-muted)]">Carregando sessão…</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
