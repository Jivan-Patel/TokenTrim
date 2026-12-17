# Pricing Sources

All prices are in USD per 1M tokens, mirrored in `src/data/prices.json`, and verified on **2026-12-16**.

## OpenAI

- `gpt-6.3-astra`: input $8.00 / output $40.00 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-16
  - Prompt caching: write $10.00 / read $0.40 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-16
  - Batch API: 50% discount (stacks with cached input at $0.20 per 1M tokens) — https://openai.com/api/pricing/ — checked 2026-12-16
- `gpt-6.2-sol`: input $2.00 / output $10.00 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-16
  - Prompt caching: write $2.50 / read $0.10 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-16
  - Batch API: 50% discount (stacks with cached input at $0.05 per 1M tokens) — https://openai.com/api/pricing/ — checked 2026-12-16
- `gpt-6.1-terra`: input $1.00 / output $5.00 per 1M tokens (derived from 50%-off Batch API rates of $0.50 / $2.50) — https://openai.com/api/pricing/ — checked 2026-12-16
  - Prompt caching: write $1.00 / read $0.05 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-16
- `gpt-6-luna`: input $0.10 / output $0.50 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-16
  - Prompt caching: write $0.10 / read $0.01 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-16
  - Batch API: 50% discount (batch cached input $0.005 per 1M tokens) — https://openai.com/api/pricing/ — checked 2026-12-16

## Anthropic

- `claude-fable-5-2`: input $8.00 / output $40.00 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-16
  - Prompt caching: write $10.00 (1.25x, 5m TTL) / read $0.20 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-16
  - Batch API: 50% discount (stacks with prompt caching rates) — https://www.anthropic.com/pricing — checked 2026-12-16
- `claude-opus-5-5`: input $4.00 / output $20.00 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-16
  - Prompt caching: write $5.00 (1.25x, 5m TTL) / read $0.20 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-16
  - Batch API: 50% discount (stacks with prompt caching rates) — https://www.anthropic.com/pricing — checked 2026-12-16
- `claude-sonnet-5-5`: input $2.00 / output $10.00 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-16
  - Prompt caching: write $2.50 (1.25x, 5m TTL) / read $0.10 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-16
  - Batch API: 50% discount (stacks with prompt caching rates) — https://www.anthropic.com/pricing — checked 2026-12-16
- `claude-haiku-5-5` (prompts ≤ 100K tokens): input $0.10 / output $0.50 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-16
  - Prompt caching: write $0.125 (1.25x, 5m TTL) / read $0.01 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-16
  - Batch API: 50% discount (stacks with prompt caching rates) — https://www.anthropic.com/pricing — checked 2026-12-16

## Google (Gemini)

- `gemini-4-carbon`: input $4.00 / output $20.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
  - Context caching: write $4.00 (implicit caching, no write uplift; hourly storage excluded from per-request token formula) / read $0.20 (95% discount) per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
  - Batch API: 50% discount — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
- `gemini-4-neon`: input $3.00 / output $15.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
  - Context caching: write $3.00 / read $0.15 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
  - Batch API: 50% discount — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
- `gemini-4-hydrogen`: input $1.50 / output $7.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
  - Context caching: write $1.50 / read $0.075 (95% discount) per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
  - Batch API: 50% discount — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
- `gemini-3.1-flash-lite`: input $0.25 / output $1.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
  - Context caching: write $0.25 / read $0.025 (90% discount) per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16
  - Batch API: 50% discount — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16

## Mistral

- `mistral-large-4`: input $1.36 / output $4.18 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-16
  - Prompt caching: write $1.36 / read $0.14 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-16
  - Batch API: 50% discount (does not stack with caching) — https://mistral.ai/pricing — checked 2026-12-16
- `mistral-medium-3.5`: input $1.50 / output $7.50 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-16
  - Prompt caching: write $1.50 / read $0.15 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-16
  - Batch API: 50% discount (does not stack with caching) — https://mistral.ai/pricing — checked 2026-12-16
- `mistral-small-4`: input $0.15 / output $0.60 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-16
  - Prompt caching: write $0.15 / read $0.015 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-16
  - Batch API: 50% discount (does not stack with caching) — https://mistral.ai/pricing — checked 2026-12-16

## DeepSeek

*(Note: DeepSeek's current API lineup consolidates into two models—`deepseek-v4-pro` and `deepseek-flash`—with Peak vs. Off-Peak rates instead of a Batch API. Standard Peak rates are used below so savings are never overstated.)*

- `deepseek-v4-pro`: input $1.32 / output $3.96 per 1M tokens (Peak) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
  - Context caching: write $1.32 (cache miss) / read $0.044 (cache hit) per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
  - Batch API: none (0% discount; Off-Peak schedule is 50% off) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
- `deepseek-flash`: input $0.30 / output $1.20 per 1M tokens (Peak) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
  - Context caching: write $0.30 (cache miss) / read $0.006 (cache hit) per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
  - Batch API: none (0% discount) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16

## Hosted Open-Weight Provider (Groq)

*(Prompt caching is not modeled for Groq Llama endpoints; batch discount is 50% and does not stack with caching.)*

- `llama-3.3-70b-versatile`: input $0.59 / output $0.79 per 1M tokens — https://groq.com/pricing — checked 2026-12-16
  - Batch API: 50% discount — https://groq.com/pricing — checked 2026-12-16
- `llama-4-maverick`: input $0.20 / output $0.60 per 1M tokens — https://groq.com/pricing — checked 2026-12-16
  - Batch API: 50% discount — https://groq.com/pricing — checked 2026-12-16
- `llama-3.1-8b-instant`: input $0.05 / output $0.08 per 1M tokens — https://groq.com/pricing — checked 2026-12-16
  - Batch API: 50% discount — https://groq.com/pricing — checked 2026-12-16
