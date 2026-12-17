# Model Tiers

Quality tiers are defined per task type on a 1–4 scale and mirrored in `src/data/tiers.json` (checked **2026-12-16**):

- **Tier 1 (Frontier):** Highest reasoning, coding, and long-horizon agentic reliability. Required for `must_stay_frontier`.
- **Tier 2 (Strong):** High-capability mid-tier and open-weight flagships; strong generalists.
- **Tier 3 (Good Enough):** Fast, cost-efficient models suitable for `good_enough` workloads on structured or bounded tasks.
- **Tier 4 (Small & Cheap):** Ultra-low-cost models for `cheapest_that_works` or simple high-volume tasks.

Quality requirement mapping in the cost engine:
- `must_stay_frontier` → `tier <= 1`
- `good_enough` → `tier <= 3`
- `cheapest_that_works` → `tier <= 4` (with an honest trade-off warning on complex tasks)

## Quality Tiers per Task Type

| Model | Provider | Chat | Classification / Extraction | Summarisation | Code Generation | RAG / Q&A | Agentic / Multi-step | Primary Source |
|---|---|---|---|---|---|---|---|---|
| `gpt-6.3-astra` | openai | 1 | 1 | 1 | 1 | 1 | 1 | [Artificial Analysis Leaderboard](https://artificialanalysis.ai/leaderboards/models) |
| `claude-fable-5-2` | anthropic | 1 | 1 | 1 | 1 | 1 | 1 | [Artificial Analysis Leaderboard](https://artificialanalysis.ai/leaderboards/models) |
| `claude-opus-5-5` | anthropic | 1 | 1 | 1 | 1 | 1 | 1 | [Artificial Analysis Leaderboard](https://artificialanalysis.ai/leaderboards/models) |
| `gemini-4-carbon` | google | 1 | 1 | 1 | 1 | 1 | 1 | [Artificial Analysis Leaderboard](https://artificialanalysis.ai/leaderboards/models) |
| `gpt-6.2-sol` | openai | 2 | 1 | 2 | 2 | 2 | 2 | [OpenAI Pricing & Model Docs](https://openai.com/api/pricing/) |
| `claude-sonnet-5-5` | anthropic | 2 | 1 | 2 | 2 | 2 | 2 | [Anthropic Pricing & Model Docs](https://www.anthropic.com/pricing) |
| `gemini-4-neon` | google | 2 | 1 | 2 | 2 | 2 | 2 | [Artificial Analysis Leaderboard](https://artificialanalysis.ai/leaderboards/models) |
| `mistral-large-4` | mistral | 2 | 2 | 2 | 2 | 2 | 2 | [Mistral Pricing & Docs](https://mistral.ai/pricing) |
| `deepseek-v4-pro` | deepseek | 2 | 2 | 2 | 2 | 2 | 2 | [DeepSeek API Docs](https://api-docs.deepseek.com/quick_start/pricing) |
| `llama-3.3-70b-versatile` | groq | 2 | 2 | 2 | 3 | 2 | 3 | [Groq Pricing & Model Docs](https://groq.com/pricing) |
| `gpt-6.1-terra` | openai | 3 | 2 | 2 | 3 | 3 | 3 | [OpenAI Pricing & Model Docs](https://openai.com/api/pricing/) |
| `gemini-4-hydrogen` | google | 3 | 2 | 2 | 3 | 3 | 3 | [Gemini API Pricing & Docs](https://ai.google.dev/gemini-api/docs/pricing) |
| `mistral-medium-3.5` | mistral | 3 | 2 | 2 | 3 | 3 | 3 | [Mistral Pricing & Docs](https://mistral.ai/pricing) |
| `deepseek-flash` | deepseek | 3 | 2 | 2 | 3 | 3 | 3 | [DeepSeek API Docs](https://api-docs.deepseek.com/quick_start/pricing) |
| `llama-4-maverick` | groq | 3 | 2 | 3 | 3 | 3 | 4 | [Groq Pricing & Model Docs](https://groq.com/pricing) |
| `gpt-6-luna` | openai | 4 | 3 | 3 | 4 | 4 | 4 | [OpenAI Pricing & Model Docs](https://openai.com/api/pricing/) |
| `claude-haiku-5-5` | anthropic | 4 | 3 | 3 | 4 | 4 | 4 | [Anthropic Pricing & Model Docs](https://www.anthropic.com/pricing) |
| `gemini-3.1-flash-lite` | google | 4 | 3 | 3 | 4 | 4 | 4 | [Gemini API Pricing & Docs](https://ai.google.dev/gemini-api/docs/pricing) |
| `mistral-small-4` | mistral | 4 | 3 | 4 | 4 | 4 | 4 | [Mistral Pricing & Docs](https://mistral.ai/pricing) |
| `llama-3.1-8b-instant` | groq | 4 | 3 | 4 | 4 | 4 | 4 | [Groq Pricing & Model Docs](https://groq.com/pricing) |

## Judgment Notes

1. **Public leaderboard vs. per-task disaggregation:** Public leaderboards (such as Artificial Analysis's Intelligence Index) aggregate general reasoning, coding, and knowledge scores rather than publishing a separate score for every one of our six task types. Task-specific tier adjustments below reflect engineering judgment backed by provider documentation:
2. **Classification / Extraction & Summarisation promotion:** Mid-tier models (`gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-neon`) are placed at Tier 1 for `classification_extraction`, and small models (`gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.1-flash-lite`, `mistral-small-4`, `llama-3.1-8b-instant`) are placed at Tier 3 (instead of Tier 4) for `classification_extraction`, because structured tagging and extraction have narrow output schemas where smaller models match frontier reliability.
3. **Code Generation & Agentic demotion for open-weight / small models:** `llama-3.3-70b-versatile` is rated Tier 3 (rather than Tier 2) on `code_generation` and `agentic_multistep`, and `llama-4-maverick` is rated Tier 4 on `agentic_multistep`, because multi-step tool calling and repository-scale coding degrade faster than single-turn chat/RAG on smaller parameter footprints.
4. **Good-enough threshold:** Mapping `good_enough` to `tier <= 3` allows mid-tier and fast-tier models to be recommended for `chat`, `summarisation`, and `classification_extraction`, while keeping `tier = 4` models reserved for `cheapest_that_works` (or `classification_extraction` where they reach Tier 3).
