import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";

import { FinancyProvider } from "@/contexts/financy-context";

import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Finançy IA | Finanças inteligentes",
  description:
    "Gerenciador de finanças pessoais com análises e recomendações assistidas por IA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="mesh-bg min-h-full flex flex-col font-[family-name:var(--font-dm-sans)]">
        <FinancyProvider>{children}</FinancyProvider>
      </body>
    </html>
  );
}
