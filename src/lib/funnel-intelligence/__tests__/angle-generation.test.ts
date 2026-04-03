/**
 * Tests for Angle Generation Engine
 */

import { generateAngles } from '../engines/angle-generation';
import { ProductInput, PsychologicalProfile } from '../types';

describe('Angle Generation Engine', () => {
  const mockProduct: ProductInput = {
    slug: 'test-product',
    nameAr: 'منتج تجريبي',
    shortDescAr: 'وصف قصير للمنتج',
    longDescAr: 'وصف طويل يحتوي على تنزل وزن وصحي ونتائج',
    taglineAr: 'شعار المنتج',
    priceAmount: 500,
    compareAtPrice: 800,
    benefitsListAr: ['فائدة 1', 'فائدة 2'],
    whoItsForAr: 'للجميع',
    category: 'entry',
  };

  const mockProfile: PsychologicalProfile = {
    productSlug: 'test-product',
    coreDesires: [
      { type: 'transformation', description: 'تحول جسدي', intensity: 'high' },
      { type: 'achievement', description: 'تحقيق الهدف', intensity: 'high' },
    ],
    coreFears: [
      { type: 'failure', description: 'الخوف من الفشل', intensity: 'high' },
      { type: 'health_risk', description: 'الخوف من المخاطر', intensity: 'medium' },
    ],
    explicitPainPoints: ['الحرمان', 'الجوع'],
    latentPainPoints: ['الإحباط'],
    applicableBiases: [
      { bias: 'social_proof', application: 'استخدام الشهادات' },
      { bias: 'scarcity', application: 'عرض محدود' },
    ],
    objections: [
      { objection: 'هل سينجح؟', severity: 'high', neutralizationStrategy: 'عرض النتائج' },
    ],
    beliefGaps: [
      {
        currentBelief: 'صعب',
        desiredBelief: 'سهل',
        bridgeStrategy: 'شرح البساطة',
      },
    ],
  };

  it('should generate at least 5 angles', () => {
    const result = generateAngles({
      product: mockProduct,
      psychologicalProfile: mockProfile,
    });

    expect(result.angles.length).toBeGreaterThanOrEqual(5);
  });

  it('should include a contrarian angle', () => {
    const result = generateAngles({
      product: mockProduct,
      psychologicalProfile: mockProfile,
    });

    const hasContrarian = result.angles.some(a => a.angleType === 'contrarian');
    expect(hasContrarian).toBe(true);
  });

  it('should assign awareness stages to all angles', () => {
    const result = generateAngles({
      product: mockProduct,
      psychologicalProfile: mockProfile,
    });

    result.angles.forEach(angle => {
      expect(angle.awarenessStage).toBeDefined();
      expect(['unaware', 'problem_aware', 'solution_aware', 'product_aware', 'most_aware']).toContain(
        angle.awarenessStage
      );
    });
  });

  it('should assign audience segments to all angles', () => {
    const result = generateAngles({
      product: mockProduct,
      psychologicalProfile: mockProfile,
    });

    result.angles.forEach(angle => {
      expect(angle.targetAudienceSegment).toBeDefined();
      expect(angle.targetAudienceSegment.length).toBeGreaterThan(0);
    });
  });

  it('should prioritize angles by conversion impact', () => {
    const result = generateAngles({
      product: mockProduct,
      psychologicalProfile: mockProfile,
    });

    // Check that high impact angles come before medium/low
    const impacts = result.angles.map(a => a.estimatedConversionImpact);
    const firstHighIndex = impacts.indexOf('high');
    const firstMediumIndex = impacts.indexOf('medium');
    const firstLowIndex = impacts.indexOf('low');

    if (firstHighIndex !== -1 && firstMediumIndex !== -1) {
      expect(firstHighIndex).toBeLessThan(firstMediumIndex);
    }
    if (firstMediumIndex !== -1 && firstLowIndex !== -1) {
      expect(firstMediumIndex).toBeLessThan(firstLowIndex);
    }
  });

  it('should include emotional triggers for each angle', () => {
    const result = generateAngles({
      product: mockProduct,
      psychologicalProfile: mockProfile,
    });

    result.angles.forEach(angle => {
      expect(angle.emotionalTriggers).toBeDefined();
      expect(angle.emotionalTriggers.length).toBeGreaterThan(0);
    });
  });

  it('should generate unique angle IDs', () => {
    const result = generateAngles({
      product: mockProduct,
      psychologicalProfile: mockProfile,
    });

    const ids = result.angles.map(a => a.angleId);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
