"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Painel" },
  { href: "/expenses", label: "Despesas" },
  { href: "/expenses/new", label: "Nova despesa" },
  { href: "/settings", label: "Configurações" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-1 flex-col md:flex-row">
      <aside className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]/80 px-4 py-4 backdrop-blur-md md:w-56 md:border-b-0 md:border-r md:py-8">
        <Link href="/dashboard" className="group mb-8 block">
          <p className="font-[family-name:var(--font-fraunces)] text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Finançy{" "}
            <span className="text-[var(--accent)] transition-colors group-hover:text-[var(--text-primary)]">
              IA
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Inteligência para o bolso
          </p>
        </Link>
        <nav className="flex flex-wrap gap-2 md:flex-col md:gap-1">
          {nav.map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : item.href === "/settings"
                  ? pathname === "/settings"
                  : item.href === "/expenses/new"
                    ? pathname === "/expenses/new"
                    : item.href === "/expenses"
                      ? pathname === "/expenses" ||
                        /^\/expenses\/.+\/edit$/.test(pathname)
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--accent-dim)] text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="flex flex-1 flex-col px-4 py-8 md:px-10 lg:px-14">
        {children}
      </main>
    </div>
  );
}
