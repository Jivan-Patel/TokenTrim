import {
  calculateBaseMonthlyCost,
  DEFAULT_PRICES,
  DEFAULT_TIERS,
  findModelPrice,
  getModelTier,
  maxAllowedTier,
} from './pricing';
import type { ModelPrice, QualityTier, Tier, WorkloadLine } from './types';

export interface ModelOption {
  model: ModelPrice;
  qualityTier: QualityTier;
  monthlyCostUsd: number;
  monthlySavingsUsd: number;
  tradeOff: string;
}

export type DowngradeResult =
  | {
      ok: true;
      currentModel: ModelPrice;
      currentTier: QualityTier | null;
      recommendedModel: ModelPrice;
      recommendedTier: QualityTier | null;
      baselineMonthlyCostUsd: number;
      downgradedMonthlyCostUsd: number;
      marginalSavingsUsd: number;
      isAlreadyCheapest: boolean;
      topOptions: ModelOption[];
      reason: string;
    }
  | {
      ok: false;
      reason: 'unknown_model';
      message: string;
    };

function buildTradeOffNote(
  candidate: ModelPrice,
  candidateTier: QualityTier,
  current: ModelPrice,
  currentTier: QualityTier | null,
  isCheapest: boolean
): string {
  if (candidate.provider === current.provider && candidate.modelId === current.modelId) {
    return 'Current model (baseline).';
  }
  const tierDelta =
    currentTier !== null && candidateTier > currentTier
      ? `Moves from Tier ${currentTier} to Tier ${candidateTier}`
      : `Matches Tier ${candidateTier} quality`;
  const providerNote =
    candidate.provider !== current.provider ? `; switches to ${candidate.provider}` : '';
  const warning =
    candidateTier === 4 ? '; verify accuracy on complex edge cases' : '';
  const prefix = isCheapest ? 'Lowest-cost eligible option. ' : '';
  return `${prefix}${tierDelta}${providerNote}${warning}.`;
}

/**
 * Selects the cheapest model meeting the line's quality requirement for its task type.
 * Never recommends a model that raises cost above the current model.
 */
export function selectDowngrade(
  line: WorkloadLine,
  catalog: readonly ModelPrice[] = DEFAULT_PRICES,
  tiers: readonly Tier[] = DEFAULT_TIERS
): DowngradeResult {
  const currentModel = findModelPrice(line.provider, line.modelId, catalog);
  if (!currentModel) {
    return {
      ok: false,
      reason: 'unknown_model',
      message: `Model "${line.modelId}" on provider "${line.provider}" is not in the catalogue. Pick the closest supported model.`,
    };
  }

  const baselineCost = calculateBaseMonthlyCost(line, currentModel);
  const currentTier = getModelTier(line.provider, line.modelId, line.taskType, tiers) ?? null;
  const maxTier = maxAllowedTier(line.qualityRequirement);

  const eligible: ModelOption[] = [];
  for (const candidate of catalog) {
    const candidateTier = getModelTier(candidate.provider, candidate.modelId, line.taskType, tiers);
    if (candidateTier === undefined || candidateTier > maxTier) {
      continue;
    }
    const candidateCost = calculateBaseMonthlyCost(line, candidate);
    // Never recommend a downgrade that raises cost above baseline.
    if (candidateCost > baselineCost) {
      continue;
    }
    eligible.push({
      model: candidate,
      qualityTier: candidateTier,
      monthlyCostUsd: candidateCost,
      monthlySavingsUsd: Math.max(0, baselineCost - candidateCost),
      tradeOff: '',
    });
  }

  eligible.sort((a, b) => a.monthlyCostUsd - b.monthlyCostUsd);

  const topThree = eligible.slice(0, 3).map((opt, idx) => ({
    ...opt,
    tradeOff: buildTradeOffNote(
      opt.model,
      opt.qualityTier,
      currentModel,
      currentTier,
      idx === 0
    ),
  }));

  const best = topThree[0];
  if (!best || best.monthlySavingsUsd <= 0) {
    return {
      ok: true,
      currentModel,
      currentTier,
      recommendedModel: currentModel,
      recommendedTier: currentTier,
      baselineMonthlyCostUsd: baselineCost,
      downgradedMonthlyCostUsd: baselineCost,
      marginalSavingsUsd: 0,
      isAlreadyCheapest: true,
      topOptions: topThree,
      reason: `${currentModel.displayName} is already the cheapest model meeting your ${line.qualityRequirement.replaceAll('_', ' ')} requirement.`,
    };
  }

  return {
    ok: true,
    currentModel,
    currentTier,
    recommendedModel: best.model,
    recommendedTier: best.qualityTier,
    baselineMonthlyCostUsd: baselineCost,
    downgradedMonthlyCostUsd: best.monthlyCostUsd,
    marginalSavingsUsd: best.monthlySavingsUsd,
    isAlreadyCheapest: false,
    topOptions: topThree,
    reason: `Switching from ${currentModel.displayName} to ${best.model.displayName} (Tier ${best.qualityTier}) saves $${best.monthlySavingsUsd.toFixed(2)}/mo while meeting your quality bar.`,
  };
}
