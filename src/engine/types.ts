export type ProviderId =
  | 'openai'
  | 'anthropic'
  | 'google'
  | 'mistral'
  | 'deepseek'
  | 'groq'
  | 'together';

export type TaskType =
  | 'chat'
  | 'classification_extraction'
  | 'summarisation'
  | 'code_generation'
  | 'rag_qa'
  | 'agentic_multistep';

export type QualityRequirement =
  | 'must_stay_frontier'
  | 'good_enough'
  | 'cheapest_that_works';

/**
 * A single workload line entered by the user or extracted by AI intake (F1).
 */
export interface WorkloadLine {
  id: string;
  label?: string;
  provider: ProviderId;
  modelId: string;
  /** Integer > 0. */
  requestsPerMonth: number;
  /** Integer >= 0. */
  avgInputTokens: number;
  /** Integer >= 0. */
  avgOutputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  /** Share of input tokens that form a repeated prefix (0 to 1). */
  repeatedPrefixShare: number;
  /** Share of requests that can wait up to 24 hours for batch pricing (0 to 1). */
  batchEligibleShare: number;
}

export type ModelTierClass = 'flagship' | 'mid' | 'smallest';

/**
 * Published pricing metadata for a single model (F3).
 */
export interface ModelPrice {
  provider: ProviderId;
  modelId: string;
  displayName: string;
  tierClass: ModelTierClass;
  inputPerMillionUsd: number;
  outputPerMillionUsd: number;
  /** Null when the provider/model does not support prompt caching. */
  cacheReadPerMillionUsd: number | null;
  /** Null when the provider/model does not support prompt caching. */
  cacheWritePerMillionUsd: number | null;
  /** Discount factor in [0, 1) (e.g., 0.5 for 50% off); 0 if no batch API. */
  batchDiscountFactor: number;
  /** Whether batch and prompt-cache discounts stack for this provider. */
  batchStacksWithCache: boolean;
  sourceUrl: string;
  /** ISO date (YYYY-MM-DD) when the official pricing page was checked. */
  checkedAt: string;
}

/**
 * 1 = frontier, 2 = strong, 3 = good enough, 4 = small and cheap.
 */
export type QualityTier = 1 | 2 | 3 | 4;

/**
 * Sourced quality-tier placement for a model on a specific task type (F3).
 */
export interface Tier {
  provider: ProviderId;
  modelId: string;
  taskType: TaskType;
  tier: QualityTier;
  sourceUrl: string;
  /** ISO date (YYYY-MM-DD) when the benchmark/doc was checked. */
  checkedAt: string;
  judgmentNote?: string;
}

/**
 * Ordered F3 lever sequence:
 * 1. baseline
 * 2. structural change: downgrade OR routing (never both stacked)
 * 3. caching (applied to the structural plan's model(s))
 * 4. batch (applied to remaining eligible share)
 * 5. committed (20% off remaining list-price cost)
 */
export const LEVER_SEQUENCE = [
  'baseline',
  'structural',
  'caching',
  'batch',
  'committed',
] as const;

export type LeverStep = (typeof LEVER_SEQUENCE)[number];

export type LeverId =
  | 'baseline'
  | 'downgrade'
  | 'routing'
  | 'caching'
  | 'batch'
  | 'committed';

/**
 * Marginal cost and savings result for a single step in the F3 lever order.
 */
export interface LeverResult {
  lever: LeverId;
  step: LeverStep;
  /** Monthly cost in USD after applying this lever. */
  costAfterUsd: number;
  /** Marginal monthly savings in USD contributed at this position in the sequence. */
  marginalSavingsUsd: number;
  applied: boolean;
  note: string;
}
