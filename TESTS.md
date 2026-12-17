# Automated Tests

## How to Run

Run the full test suite from `TokenTrim/`:

```powershell
npm test
```

Run lint, type-check, and tests together (matching CI):

```powershell
npm run lint
npm run typecheck
npm test
```

## Test Inventory

| File | Tests | What It Covers |
|---|---|---|
| `tests/smoke.test.ts` | 1 | Verifies `LEVER_SEQUENCE` matches the documented F3 lever order (`baseline`, `structural`, `caching`, `batch`, `committed`). |
| `tests/engine-base.test.ts` | 7 | Verifies 18+ models across 6 providers with sourced tiers, hand-calculated base monthly cost, `must_stay_frontier` tier enforcement, `good_enough` downgrade + top-3 options, already-cheapest (`$0` savings), no cost-raising recommendations, and `unknown_model` handling. |
