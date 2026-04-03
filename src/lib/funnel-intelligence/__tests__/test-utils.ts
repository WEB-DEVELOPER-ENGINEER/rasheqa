/**
 * Test utilities and generators for property-based testing
 */

import * as fc from 'fast-check';
import {
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
  FunnelArchitecture,
  CoreDesire,
  CoreFear,
  ApplicableBias,
  Objection,
  DesireType,
  FearType,
  BiasType,
  IntensityLevel,
  AngleType,
  AwarenessStage,
  ConversionImpact,
} from '../types';

// ============================================================================
// Arbitrary Generators for Property-Based Testing
// ============================================================================

/**
 * Generator for desire types
 */
export const desireTypeArb = fc.constantFrom<DesireType>(
  'status',
  'transformation',
  'belonging',
  'achievement',
  'security'
);

/**
 * Generator for fear types
 */
export const fearTypeArb = fc.constantFrom<FearType>(
  'failure',
  'judgment',
  'health_risk',
  'wasted_money',
  'time_loss'
);

/**
 * Generator for bias types
 */
export const biasTypeArb = fc.constantFrom<BiasType>(
  'scarcity',
  'loss_aversion',
  'social_proof',
  'authority',
  'reciprocity',
  'commitment'
);

/**
 * Generator for intensity levels
 */
export const intensityLevelArb = fc.constantFrom<IntensityLevel>('high', 'medium', 'low');

/**
 * Generator for angle types
 */
export const angleTypeArb = fc.constantFrom<AngleType>(
  'transformation',
  'contrarian',
  'urgency',
  'social_proof',
  'authority',
  'identity'
);

/**
 * Generator for awareness stages
 */
export const awarenessStageArb = fc.constantFrom<AwarenessStage>(
  'unaware',
  'problem_aware',
  'solution_aware',
  'product_aware',
  'most_aware'
);

/**
 * Generator for conversion impact
 */
export const conversionImpactArb = fc.constantFrom<ConversionImpact>('high', 'medium', 'low');

/**
 * Generator for Arabic text (simplified - uses Latin with Arabic markers)
 */
export const arabicTextArb = (minLength: number = 10, maxLength: number = 100) =>
  fc.string({ minLength, maxLength }).map(s => `نص عربي: ${s}`);

/**
 * Generator for product slugs
 */
export const productSlugArb = fc
  .array(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz-'.split('')), {
    minLength: 5,
    maxLength: 30,
  })
  .map(chars => chars.join(''))
  .filter(s => s.length >= 5);

/**
 * Generator for CoreDesire
 */
export const coreDesireArb: fc.Arbitrary<CoreDesire> = fc.record({
  type: desireTypeArb,
  description: arabicTextArb(20, 100),
  intensity: intensityLevelArb,
});

/**
 * Generator for CoreFear
 */
export const coreFearArb: fc.Arbitrary<CoreFear> = fc.record({
  type: fearTypeArb,
  description: arabicTextArb(20, 100),
  intensity: intensityLevelArb,
});

/**
 * Generator for ApplicableBias
 */
export const applicableBiasArb: fc.Arbitrary<ApplicableBias> = fc.record({
  bias: biasTypeArb,
  application: arabicTextArb(30, 150),
});

/**
 * Generator for Objection
 */
export const objectionArb: fc.Arbitrary<Objection> = fc.record({
  objection: arabicTextArb(20, 100),
  severity: intensityLevelArb,
  neutralizationStrategy: arabicTextArb(30, 150),
});

/**
 * Generator for ProductInput
 */
export const productInputArb: fc.Arbitrary<ProductInput> = fc.record({
  slug: productSlugArb,
  nameAr: arabicTextArb(10, 100),
  shortDescAr: arabicTextArb(50, 200),
  longDescAr: arabicTextArb(200, 1000),
  taglineAr: arabicTextArb(20, 100),
  priceAmount: fc.integer({ min: 100, max: 5000 }),
  compareAtPrice: fc.option(fc.integer({ min: 150, max: 6000 }), { nil: undefined }),
  benefitsListAr: fc.array(arabicTextArb(20, 100), { minLength: 3, maxLength: 10 }),
  whoItsForAr: arabicTextArb(50, 200),
  category: fc.constantFrom('premium', 'entry'),
});

/**
 * Generator for PsychologicalProfile
 */
export const psychologicalProfileArb: fc.Arbitrary<PsychologicalProfile> = fc.record({
  productSlug: productSlugArb,
  coreDesires: fc.array(coreDesireArb, { minLength: 1, maxLength: 5 }),
  coreFears: fc.array(coreFearArb, { minLength: 1, maxLength: 5 }),
  explicitPainPoints: fc.array(arabicTextArb(20, 100), { minLength: 0, maxLength: 10 }),
  latentPainPoints: fc.array(arabicTextArb(20, 100), { minLength: 0, maxLength: 10 }),
  applicableBiases: fc.array(applicableBiasArb, { minLength: 1, maxLength: 6 }),
  objections: fc.array(objectionArb, { minLength: 0, maxLength: 10 }),
  beliefGaps: fc.array(
    fc.record({
      currentBelief: arabicTextArb(20, 100),
      desiredBelief: arabicTextArb(20, 100),
      bridgeStrategy: arabicTextArb(30, 150),
    }),
    { minLength: 0, maxLength: 5 }
  ),
});

/**
 * Generator for MarketingAngle
 */
export const marketingAngleArb: fc.Arbitrary<MarketingAngle> = fc.record({
  angleId: fc.uuid(),
  angleName: arabicTextArb(10, 50),
  angleType: angleTypeArb,
  awarenessStage: awarenessStageArb,
  targetAudienceSegment: arabicTextArb(20, 100),
  coreMessage: arabicTextArb(50, 200),
  emotionalTriggers: fc.array(arabicTextArb(10, 50), { minLength: 1, maxLength: 5 }),
  adHook: arabicTextArb(20, 150),
  adBodyCopy: arabicTextArb(100, 500),
  adCTA: arabicTextArb(10, 50),
  landingPageHeadline: arabicTextArb(20, 100),
  landingPageSubheadline: arabicTextArb(30, 150),
  estimatedConversionImpact: conversionImpactArb,
  differentiationScore: fc.integer({ min: 1, max: 10 }),
  primaryDesire: arabicTextArb(20, 100),
  primaryFear: arabicTextArb(20, 100),
  primaryBias: arabicTextArb(20, 100),
});

/**
 * Helper function to check if text contains Arabic characters
 */
export function containsArabic(text: string): boolean {
  const arabicRegex = /[\u0600-\u06FF]/;
  return arabicRegex.test(text);
}

/**
 * Helper function to check if text contains placeholder patterns
 */
export function containsPlaceholder(text: string): boolean {
  const placeholderPatterns = /[{}<>\[\]]/;
  return placeholderPatterns.test(text);
}

/**
 * Helper function to validate minimum length
 */
export function meetsMinLength(text: string, minLength: number): boolean {
  return text.length >= minLength;
}
