# Build Log

## Day 1 — 2026-12-16
**Hours worked:** 1.5
**Shipped today:** Scaffolded Next.js (App Router, strict TypeScript, Tailwind, ESLint, Vitest) in `TokenTrim/`, created the Section 7 folder structure, defined `WorkloadLine`, `ModelPrice`, `Tier`, `LeverResult`, and `LEVER_SEQUENCE` in `src/engine/types.ts`, added a passing Vitest smoke test, configured `.github/workflows/ci.yml`, added `.env.example`, and created structured stubs for all 13 required Markdown files.
**Learned:** npm package names cannot contain uppercase letters (`tokentrim` in `package.json`), and `vitest@5` requires `@types/node@^22`. Confirmed the F3 lever order so caching runs after the downgrade-or-routing decision to prevent double-counting.
**Stuck on:** Nothing blocking; still need to push to GitHub, deploy the skeleton to Vercel, and send 15+ customer interview outreach messages.
**Tomorrow:** Verify green CI and live Vercel URL, send interview outreach, collect official pricing for 18+ models into `PRICING_SOURCES.md` and `src/data/prices.json`, build `MODEL_TIERS.md` and `src/data/tiers.json`, and implement base cost + tier-aware downgrade with tests.

## Day 2 — 2026-12-17
**Hours worked:** 2
**Shipped today:** Collected verified official pricing for 20 models across 6 providers (`src/data/prices.json`, `PRICING_SOURCES.md`), built 120 task-specific quality tier placements (`src/data/tiers.json`, `MODEL_TIERS.md`), implemented the base cost and tier-aware downgrade selector (`src/engine/pricing.ts`, `src/engine/plan.ts`), and added 7 engine unit tests (`tests/engine-base.test.ts`, `TESTS.md`).
**Learned:** DeepSeek currently consolidates into 2 active API models (`deepseek-v4-pro`, `deepseek-flash`) with Peak/Off-Peak pricing instead of a Batch API, and Groq Llama endpoints do not support prompt caching stacking with Batch—modeling `batchDiscountFactor` and `batchStacksWithCache` per model keeps the engine honest.
**Stuck on:** Nothing technical; customer interviews still need to be conducted and logged in `CUSTOMER_CONVERSATIONS.md`.
**Tomorrow:** Implement the full lever stack (caching, batch, routing, committed capacity) with the failing-first no-double-counting test, build the multi-line workload input form with schema-versioned `localStorage` persistence, and conduct Interviews 1 and 2.

## Day 3 — YYYY-MM-DD
**Hours worked:** 0
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO

## Day 4 — YYYY-MM-DD
**Hours worked:** 0
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO

## Day 5 — YYYY-MM-DD
**Hours worked:** 0
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO

## Day 6 — YYYY-MM-DD
**Hours worked:** 0
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO
