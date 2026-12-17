import pricesData from '@/data/prices.json';
import tiersData from '@/data/tiers.json';
import type {
  ModelPrice,
  ProviderId,
  QualityRequirement,
  QualityTier,
  TaskType,
  Tier,
  WorkloadLine,
} from './types';

export const DEFAULT_PRICES: readonly ModelPrice[] = pricesData as ModelPrice[];
export const DEFAULT_TIERS: readonly Tier[] = tiersData as Tier[];

/**
 * Pure base monthly cost in USD at list price:
 * requests * (inTok * pIn + outTok * pOut) / 1,000,000
 */
export function calculateBaseMonthlyCost(
  line: Pick<WorkloadLine, 'requestsPerMonth' | 'avgInputTokens' | 'avgOutputTokens'>,
  model: Pick<ModelPrice, 'inputPerMillionUsd' | 'outputPerMillionUsd'>
): number {
  const perRequestUsd =
    (line.avgInputTokens * model.inputPerMillionUsd +
      line.avgOutputTokens * model.outputPerMillionUsd) /
    1_000_000;
  return line.requestsPerMonth * perRequestUsd;
}

export function findModelPrice(
  provider: ProviderId,
  modelId: string,
  catalog: readonly ModelPrice[] = DEFAULT_PRICES
): ModelPrice | undefined {
  return catalog.find((m) => m.provider === provider && m.modelId === modelId);
}

export function getModelTier(
  provider: ProviderId,
  modelId: string,
  taskType: TaskType,
  tiers: readonly Tier[] = DEFAULT_TIERS
): QualityTier | undefined {
  return tiers.find(
    (t) => t.provider === provider && t.modelId === modelId && t.taskType === taskType
  )?.tier;
}

/**
 * Maps user quality requirement to the maximum acceptable QualityTier (1 = best).
 */
export function maxAllowedTier(requirement: QualityRequirement): QualityTier {
  switch (requirement) {
    case 'must_stay_frontier':
      return 1;
    case 'good_enough':
      return 3;
    case 'cheapest_that_works':
      return 4;
  }
}
