/**
 * Tests for Funnel Architecture Engine - Core Structure
 */

import {
  designFunnel,
  selectFunnelType,
  defineEntryPoint,
  validateSectionPresence,
  determineSectionOrder,
} from '../engines/funnel-architecture';
import {
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
  FunnelDesignInput,
  FunnelSections,
} from '../types';

describe('Funnel Architecture Engine - Core Structure', () => {
  // Sample test data
  const sampleProduct: ProductInput = {
    slug: 'test-product',
    nameAr: 'منتج تجريبي',
    shortDescAr: 'وصف قصير',
    longDescAr: 'وصف طويل للمنتج',
    taglineAr: 'شعار المنتج',
    priceAmount: 1200,
    compareAtPrice: 1500,
    benefitsListAr: ['فائدة 1', 'فائدة 2'],
    whoItsForAr: 'للجميع',
    category: 'premium',
  };

  const sampleProfile: PsychologicalProfile = {
    productSlug: 'test-product',
    coreDesires: [
      { type: 'transformation', description: 'تحول جسدي', intensity: 'high' },
    ],
    coreFears: [
      { type: 'failure', description: 'الخوف من الفشل', intensity: 'high' },
    ],
    explicitPainPoints: ['ألم 1'],
    latentPainPoints: ['ألم كامن 1'],
    applicableBiases: [
      { bias: 'social_proof', application: 'تطبيق الإثبات الاجتماعي' },
    ],
    objections: [
      {
        objection: 'اعتراض 1',
        severity: 'high',
        neutralizationStrategy: 'استراتيجية',
      },
    ],
    beliefGaps: [],
  };

  const sampleAngle: MarketingAngle = {
    angleId: 'test-angle',
    angleName: 'زاوية تجريبية',
    angleType: 'transformation',
    awarenessStage: 'problem_aware',
    targetAudienceSegment: 'الجمهور المستهدف',
    coreMessage: 'رسالة أساسية',
    emotionalTriggers: ['محفز 1'],
    adHook: 'عنوان الإعلان الجذاب',
    adBodyCopy: 'نص الإعلان',
    adCTA: 'ابدأ الآن',
    landingPageHeadline: 'عنوان الصفحة',
    landingPageSubheadline: 'عنوان فرعي',
    estimatedConversionImpact: 'high',
    differentiationScore: 8,
    primaryDesire: 'تحول',
    primaryFear: 'فشل',
    primaryBias: 'social_proof',
  };

  describe('selectFunnelType', () => {
    it('should select VSL for contrarian angles', () => {
      const contrarianAngle: MarketingAngle = {
        ...sampleAngle,
        angleType: 'contrarian',
      };

      const funnelType = selectFunnelType(sampleProduct, contrarianAngle);
      expect(funnelType).toBe('vsl');
    });

    it('should select long_form for premium products (>= 1000 EGP)', () => {
      const premiumProduct: ProductInput = {
        ...sampleProduct,
        priceAmount: 1200,
      };

      const funnelType = selectFunnelType(premiumProduct, sampleAngle);
      expect(funnelType).toBe('long_form');
    });

    it('should select tripwire for entry products (< 1000 EGP)', () => {
      const entryProduct: ProductInput = {
        ...sampleProduct,
        priceAmount: 500,
        category: 'entry',
      };

      const funnelType = selectFunnelType(entryProduct, sampleAngle);
      expect(funnelType).toBe('tripwire');
    });

    it('should prioritize contrarian angle over price', () => {
      const entryProduct: ProductInput = {
        ...sampleProduct,
        priceAmount: 500,
        category: 'entry',
      };
      const contrarianAngle: MarketingAngle = {
        ...sampleAngle,
        angleType: 'contrarian',
      };

      const funnelType = selectFunnelType(entryProduct, contrarianAngle);
      expect(funnelType).toBe('vsl');
    });
  });

  describe('defineEntryPoint', () => {
    it('should define entry point with ad hook and landing page type', () => {
      const entryPoint = defineEntryPoint(sampleAngle, 'long_form');

      expect(entryPoint).toBeDefined();
      expect(entryPoint.adHook).toBe(sampleAngle.adHook);
      expect(entryPoint.landingPageType).toBeDefined();
      expect(entryPoint.adPlatform).toBeDefined();
    });

    it('should select VSL landing page for VSL funnel type', () => {
      const entryPoint = defineEntryPoint(sampleAngle, 'vsl');

      expect(entryPoint.landingPageType).toBe('vsl');
    });

    it('should select sales landing page for long_form funnel type', () => {
      const entryPoint = defineEntryPoint(sampleAngle, 'long_form');

      expect(entryPoint.landingPageType).toBe('sales');
    });

    it('should select Google for solution-aware angles (non-transformation)', () => {
      const solutionAwareAngle: MarketingAngle = {
        ...sampleAngle,
        angleType: 'contrarian', // Not transformation or identity
        awarenessStage: 'solution_aware',
      };

      const entryPoint = defineEntryPoint(solutionAwareAngle, 'long_form');

      expect(entryPoint.adPlatform).toBe('google');
    });

    it('should select TikTok for transformation angles', () => {
      const transformationAngle: MarketingAngle = {
        ...sampleAngle,
        angleType: 'transformation',
      };

      const entryPoint = defineEntryPoint(transformationAngle, 'long_form');

      expect(entryPoint.adPlatform).toBe('tiktok');
    });
  });

  describe('validateSectionPresence', () => {
    it('should not throw error when all required sections are present', () => {
      const completeSections: FunnelSections = {
        hero: {
          enabled: true,
          headline: 'عنوان',
          subheadline: 'عنوان فرعي',
          ctaText: 'اضغط هنا',
          images: [],
          bgType: 'gradient',
          bgValue: '',
        },
        productDetails: {
          enabled: true,
          headline: 'تفاصيل',
          content: 'محتوى',
          specifications: [],
        },
        visualStory: {
          enabled: true,
          headline: 'قصة',
          visualItems: [],
        },
        benefits: {
          enabled: true,
          headline: 'فوائد',
          benefitsList: [],
        },
        socialProof: {
          enabled: true,
          purchaseCount: 100,
          verifiedBuyers: 80,
          showStarRating: true,
          customBadges: [],
        },
        testimonials: {
          enabled: true,
          headline: 'شهادات',
          testimonials: [],
        },
        faq: {
          enabled: true,
          headline: 'أسئلة',
          faqItems: [],
        },
        checkout: {
          enabled: true,
          headline: 'اطلب',
          subheadline: 'اطلب الآن',
          promoCodesEnabled: true,
        },
        finalCTA: {
          enabled: true,
          headline: 'نهائي',
          subheadline: 'اضغط',
          buttonText: 'اطلب',
        },
      };

      expect(() => validateSectionPresence(completeSections)).not.toThrow();
    });

    it('should throw error when required sections are missing', () => {
      const incompleteSections = {
        hero: {
          enabled: true,
          headline: 'عنوان',
          subheadline: 'عنوان فرعي',
          ctaText: 'اضغط هنا',
          images: [],
          bgType: 'gradient' as const,
          bgValue: '',
        },
        // Missing other required sections
      } as any;

      expect(() => validateSectionPresence(incompleteSections)).toThrow();
    });
  });

  describe('determineSectionOrder', () => {
    const sampleSections: FunnelSections = {
      hero: {
        enabled: true,
        headline: '',
        subheadline: '',
        ctaText: '',
        images: [],
        bgType: 'gradient',
        bgValue: '',
      },
      productDetails: {
        enabled: true,
        headline: '',
        content: '',
        specifications: [],
      },
      visualStory: {
        enabled: true,
        headline: '',
        visualItems: [],
      },
      benefits: {
        enabled: true,
        headline: '',
        benefitsList: [],
      },
      socialProof: {
        enabled: true,
        purchaseCount: 0,
        verifiedBuyers: 0,
        showStarRating: true,
        customBadges: [],
      },
      testimonials: {
        enabled: true,
        headline: '',
        testimonials: [],
      },
      faq: {
        enabled: true,
        headline: '',
        faqItems: [],
      },
      checkout: {
        enabled: true,
        headline: '',
        subheadline: '',
        promoCodesEnabled: true,
      },
      finalCTA: {
        enabled: true,
        headline: '',
        subheadline: '',
        buttonText: '',
      },
    };

    it('should return section order array', () => {
      const order = determineSectionOrder('long_form', sampleSections);

      expect(Array.isArray(order)).toBe(true);
      expect(order.length).toBeGreaterThan(0);
    });

    it('should start with hero section', () => {
      const order = determineSectionOrder('long_form', sampleSections);

      expect(order[0]).toBe('hero');
    });

    it('should place socialProof before checkout', () => {
      const order = determineSectionOrder('long_form', sampleSections);

      const socialProofIndex = order.indexOf('socialProof');
      const checkoutIndex = order.indexOf('checkout');

      expect(socialProofIndex).toBeLessThan(checkoutIndex);
    });

    it('should end with finalCTA', () => {
      const order = determineSectionOrder('long_form', sampleSections);

      expect(order[order.length - 1]).toBe('finalCTA');
    });

    it('should have different order for VSL funnels', () => {
      const vslOrder = determineSectionOrder('vsl', sampleSections);
      const longFormOrder = determineSectionOrder('long_form', sampleSections);

      // VSL should have visualStory earlier
      const vslVisualIndex = vslOrder.indexOf('visualStory');
      const longFormVisualIndex = longFormOrder.indexOf('visualStory');

      expect(vslVisualIndex).toBeLessThan(longFormVisualIndex);
    });

    it('should have shorter order for tripwire funnels', () => {
      const tripwireOrder = determineSectionOrder('tripwire', sampleSections);
      const longFormOrder = determineSectionOrder('long_form', sampleSections);

      expect(tripwireOrder.length).toBeLessThan(longFormOrder.length);
    });
  });

  describe('designFunnel', () => {
    const designInput: FunnelDesignInput = {
      product: sampleProduct,
      psychologicalProfile: sampleProfile,
      primaryAngle: sampleAngle,
      alternativeAngles: [],
    };

    it('should create complete funnel architecture', () => {
      const funnel = designFunnel(designInput);

      expect(funnel).toBeDefined();
      expect(funnel.productSlug).toBe(sampleProduct.slug);
      expect(funnel.funnelSlug).toBe(`${sampleProduct.slug}-funnel`);
      expect(funnel.funnelType).toBeDefined();
      expect(funnel.entryPoint).toBeDefined();
      expect(funnel.sections).toBeDefined();
      expect(funnel.sectionOrder).toBeDefined();
    });

    it('should have all required sections', () => {
      const funnel = designFunnel(designInput);

      expect(funnel.sections.hero).toBeDefined();
      expect(funnel.sections.productDetails).toBeDefined();
      expect(funnel.sections.benefits).toBeDefined();
      expect(funnel.sections.socialProof).toBeDefined();
      expect(funnel.sections.testimonials).toBeDefined();
      expect(funnel.sections.faq).toBeDefined();
      expect(funnel.sections.checkout).toBeDefined();
      expect(funnel.sections.finalCTA).toBeDefined();
    });

    it('should have entry point with non-null adHook', () => {
      const funnel = designFunnel(designInput);

      expect(funnel.entryPoint.adHook).toBeDefined();
      expect(funnel.entryPoint.adHook).not.toBe('');
    });

    it('should have entry point with non-null landingPageType', () => {
      const funnel = designFunnel(designInput);

      expect(funnel.entryPoint.landingPageType).toBeDefined();
    });

    it('should have hero section with headline and subheadline', () => {
      const funnel = designFunnel(designInput);

      expect(funnel.sections.hero.headline).toBeDefined();
      expect(funnel.sections.hero.headline).not.toBe('');
      expect(funnel.sections.hero.subheadline).toBeDefined();
      expect(funnel.sections.hero.subheadline).not.toBe('');
    });

    it('should have social proof with positive counts', () => {
      const funnel = designFunnel(designInput);

      expect(funnel.sections.socialProof.purchaseCount).toBeGreaterThan(0);
      expect(funnel.sections.socialProof.verifiedBuyers).toBeGreaterThan(0);
    });

    it('should have styling configuration', () => {
      const funnel = designFunnel(designInput);

      expect(funnel.styling).toBeDefined();
      expect(funnel.styling.primaryColor).toBeDefined();
      expect(funnel.styling.secondaryColor).toBeDefined();
      expect(funnel.styling.fontFamily).toBeDefined();
    });

    it('should have SEO metadata', () => {
      const funnel = designFunnel(designInput);

      expect(funnel.seo).toBeDefined();
      expect(funnel.seo.metaTitle).toBeDefined();
      expect(funnel.seo.metaDescription).toBeDefined();
      expect(funnel.seo.ogImage).toBeDefined();
    });
  });
});
