import { describe, expect, it } from 'vitest';
import { selectDowngrade } from '@/engine/plan';
import {
  calculateBaseMonthlyCost,
  DEFAULT_PRICES,
  DEFAULT_TIERS,
  findModelPrice,
  getModelTier,
} from '@/engine/pricing';
import type { TaskType, WorkloadLine } from '@/engine/types';

function makeLine(overrides: Partial<WorkloadLine> = {}): WorkloadLine {
  return {
    id: 'line-1',
    provider: 'openai',
    modelId: 'gpt-6.3-astra',
    requestsPerMonth: 40_000,
    avgInputTokens: 2_000,
    avgOutputTokens: 500,
    taskType: 'chat',
    qualityRequirement: 'good_enough',
    repeatedPrefixShare: 0,
    batchEligibleShare: 0,
    ...overrides,
  };
}

describe('Day 2 cost engine core', () => {
  it('includes at least 18 models across 6 providers with sourced tiers', () => {
    expect(DEFAULT_PRICES.length).toBeGreaterThanOrEqual(18);
    const providers = new Set(DEFAULT_PRICES.map((m) => m.provider));
    expect(providers.size).toBeGreaterThanOrEqual(6);

    const taskTypes: TaskType[] = [
      'chat',
      'classification_extraction',
      'summarisation',
      'code_generation',
      'rag_qa',
      'agentic_multistep',
    ];

    for (const model of DEFAULT_PRICES) {
      expect(model.sourceUrl).toMatch(/^https:\/\//);
      expect(model.checkedAt).toBe('2026-12-16');
      for (const taskType of taskTypes) {
        expect(getModelTier(model.provider, model.modelId, taskType, DEFAULT_TIERS)).toBeDefined();
      }
    }
  });

  it('computes base monthly cost matching a hand-calculated example', () => {
    const astra = findModelPrice('openai', 'gpt-6.3-astra');
    expect(astra).toBeDefined();

    // 40,000 * (2,000 * $8 + 500 * $40) / 1,000,000 = 40,000 * 0.036 = $1,440.00
    const cost = calculateBaseMonthlyCost(makeLine(), astra!);
    expect(cost).toBeCloseTo(1440, 6);
  });

  it('respects quality tier: must_stay_frontier never downgrades below Tier 1', () => {
    const result = selectDowngrade(
      makeLine({
        provider: 'openai',
        modelId: 'gpt-6.3-astra',
        taskType: 'code_generation',
        qualityRequirement: 'must_stay_frontier',
      })
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.recommendedTier).toBe(1);
    for (const opt of result.topOptions) {
      expect(opt.qualityTier).toBe(1);
    }
    expect(result.downgradedMonthlyCostUsd).toBeLessThanOrEqual(result.baselineMonthlyCostUsd);
  });

  it('downgrades good_enough workload to a cheaper Tier <= 3 model', () => {
    const result = selectDowngrade(
      makeLine({
        provider: 'openai',
        modelId: 'gpt-6.3-astra',
        taskType: 'classification_extraction',
        qualityRequirement: 'good_enough',
      })
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.isAlreadyCheapest).toBe(false);
    expect(result.marginalSavingsUsd).toBeGreaterThan(0);
    expect(result.recommendedTier).toBeLessThanOrEqual(3);
    expect(result.topOptions.length).toBeLessThanOrEqual(3);
  });

  it('returns zero savings and isAlreadyCheapest when already on the cheapest eligible model', () => {
    const result = selectDowngrade(
      makeLine({
        provider: 'groq',
        modelId: 'llama-3.1-8b-instant',
        taskType: 'chat',
        qualityRequirement: 'cheapest_that_works',
      })
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.isAlreadyCheapest).toBe(true);
    expect(result.marginalSavingsUsd).toBe(0);
    expect(result.recommendedModel.modelId).toBe('llama-3.1-8b-instant');
  });

  it('never recommends a model that costs more than the baseline', () => {
    const result = selectDowngrade(
      makeLine({
        provider: 'google',
        modelId: 'gemini-4-carbon',
        taskType: 'chat',
        qualityRequirement: 'must_stay_frontier',
      })
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.downgradedMonthlyCostUsd).toBeLessThanOrEqual(result.baselineMonthlyCostUsd);
    for (const opt of result.topOptions) {
      expect(opt.monthlyCostUsd).toBeLessThanOrEqual(result.baselineMonthlyCostUsd);
    }
  });

  it('returns a typed unknown_model result for models absent from the catalogue', () => {
    const result = selectDowngrade(
      makeLine({
        provider: 'openai',
        modelId: 'non-existent-model',
      })
    );

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.reason).toBe('unknown_model');
  });
});
