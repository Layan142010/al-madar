# المدار الذكي (Smart Orbit)

منصة فينتك سعودية تجمع الحسابات البنكية في مكان واحد وتقدم توصيات مالية ذكية مع موافقة المستخدم قبل أي إجراء. نسخة تجريبية وهمية لعرض تجربة الهاتف المحمول بالكامل باللغة العربية واتجاه RTL.

## Run & Operate

- `pnpm --filter @workspace/al-madar run dev` — run the web app (development)
- `pnpm --filter @workspace/api-server run dev` — run the shared API server
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (provided by Replit)
- Required secret for real AI advisor: `ANTHROPIC_API_KEY` — otherwise Lian runs in demo-reply mode

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Web app: React + Vite + Tailwind CSS v4 + shadcn/ui components + Recharts + framer-motion + wouter
- API: Express 5 with esbuild bundle
- Validation: Zod (`zod/v4`), generated from OpenAPI via Orval
- API codegen: Orval (from `lib/api-spec/openapi.yaml`)
- AI: `@anthropic-ai/sdk` with user-provided API key; demo fallback when the key is missing or rejected

## Where things live

- `artifacts/al-madar/` — Web application (React + Tailwind)
  - `src/App.tsx` — router and providers
  - `src/pages/` — all screens (welcome, register, verify, connect, consent, redirect, home, solution, accounts, advisor, more)
  - `src/data/mock-data.json` — single source of truth for all mock account/balance/transaction data
  - `src/index.css` — brand theme, Tajawal font, RTL utilities
- `artifacts/api-server/` — Shared Express backend
  - `src/routes/advisor.ts` — `POST /api/advisor/chat` (Lian AI advisor)
  - `src/routes/health.ts` — `/api/healthz`
- `lib/api-spec/openapi.yaml` — Source-of-truth API contract
- `lib/api-client-react/` — Generated React Query hooks
- `lib/api-zod/` — Generated Zod validation schemas
- `lib/db/` — Drizzle ORM schema and connection (not used by the demo features)

## Architecture decisions

- OpenAPI-first contract: only the AI advisor chat endpoint is exposed from the backend; all UI data flows from the single mock-data JSON file in the frontend.
- The backend uses the Anthropic SDK directly with a user-provided `ANTHROPIC_API_KEY` instead of Replit AI Integrations (which requires phone verification).
- If the API key is missing or rejected by Anthropic (401), the advisor route returns contextual Arabic demo replies so the demo remains functional without a real key.
- No database tables are required for the first build; mock state is held in React context and `localStorage` (optional) by the frontend.

## Product

- Welcome screen with animated orbit logo, demo-account shortcut, and trust links.
- Simulated Saudi onboarding: registration, Nafath identity verification, bank linking, consent, and SCA redirect.
- Home dashboard: unified balance, live pulse indicator, 6-month spending chart, financial weather card with deficit countdown, weekly achievement, and a goal progress card that ties recommendations to a tangible savings goal (e.g., emergency, car, umrah).
- Interactive "show the solution" simulator: slider and dual projected-balance charts, with explicit impact on the savings goal.
- Accounts tab with linked banks and forgotten subscriptions.
- AI advisor chat (Lian) with quick-question chips and automated-guidance disclaimer.
- More tab: Zakat estimator, consent toggles, and a points/rewards catalog where users can redeem points for gifts such as a free subscription.

## User preferences

- Arabic language only; RTL layout everywhere.
- Brand palette: green gradient from `#0F5C3F` to `#1FA96A`, white/glass cards, wide rounded typography.
- Mobile-first, ~390px base viewport.
- Use Tajawal Arabic font from Google Fonts.
- All numbers and charts must derive from the same mock-data.json source.

## Gotchas

- After adding or changing `ANTHROPIC_API_KEY`, restart the `artifacts/api-server: API Server` workflow for the new key to take effect.
- The API route is mounted at `/api/advisor/chat` and called by the generated `useSendAdvisorMessage` hook.
- If you re-run codegen, the frontend should use the latest generated hooks from `lib/api-client-react`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
- See the `react-vite` skill for frontend conventions and the design subagent flow.
