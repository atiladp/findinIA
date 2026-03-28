# Finançy IA

Gerenciador de finanças pessoais com telas para lançamentos, histórico e recomendações **mockadas** (IA local). Stack: **Next.js (App Router)**, **Tailwind CSS**, **Recharts**, **Framer Motion**, formulários com **react-hook-form** + **Zod**.

Dados ficam no **`localStorage`** do navegador. Há conta demo: `demo@financy.ia` / `demo`.

## Rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Rotas

| Rota            | Descrição                          |
| --------------- | ---------------------------------- |
| `/`             | Login e cadastro                   |
| `/dashboard`    | Painel, gráficos, central de IA    |
| `/expenses`     | Histórico com filtros e ações      |
| `/expenses/new` | Novo lançamento                    |
| `/expenses/:id/edit` | Edição                    |
| `/settings`     | Perfil, modelo de IA e logout      |

## Pastas úteis

- `app/(app)/` — layout autenticado (sidebar) + páginas do app
- `contexts/financy-context.tsx` — sessão mock + despesas persistidas
- `lib/mock/` — seed, recomendações de IA em texto
- `lib/data/` — stubs para futura troca por **Supabase** (ver `.env.example`)

## Build

```bash
npm run build
npm start
```

Deploy alinhado à **Vercel** após conectar o repositório.
