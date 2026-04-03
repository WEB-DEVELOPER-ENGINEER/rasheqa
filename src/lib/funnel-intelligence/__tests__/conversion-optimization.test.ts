/**
 * Tests for Conversion Optimization Engine - Paid Traffic Features
 */

import {
  applyPaidTrafficOptimizations,
  optimizeForColdTraffic,
  placeRapidTrustElements,
  validateAboveFoldValueProposition,
  optimizeMediaForPerformance,
  applyMobileFirstDesign,
  integrateTrackingMechanisms,
  createPaidTrafficConfig,
  minimizeFrictionPoints,
} from '../engines/conversion-optimization';
import {
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
  FunnelArchitecture,
  HeroSection,
  TrustElement,
} from '../types';

describe('Conversion Optimization Engine - Paid Traffic Features', () => {
  // Sample test data
  const sampleProduct: ProductInput = {
    slug: 'test-product',
    nameAr: 'منتج تجريبي',
    shortDescAr: 'وصف قصير',
    longDescAr: 'وصف طويل للمنتج',
    taglineAr: 'شعار المنتج',
    priceAmount: 1200,
    compareAtPrice: 1500,
    benefitsListAr: ['فائدة 1', 'فائدة 2', 'فائدة 3'],
    whoItsForAr: 'للجميع',
    category: 'premium',
    coverImageUrl: '/images/product.jpg',
    previewImages: ['/images/preview1.jpg', '/images/preview2.jpg'],
    averageRating: 4.8,
    reviewCount: 250,
  };

  const sampleProfile: PsychologicalProfile = {
    productSlug: 'test-product',
    coreDesires: [
      { type: 'transformation', description: 'تحول جسدي', intensity: 'high' },
    ],
    coreFears: [
      { type: 'wasted_money', description: 'الخوف من إضاعة المال', intensity: 'high' },
    ],
    explicitPainPoints: ['ألم 1'],
    latentPainPoints: ['ألم كامن 1'],
    applicableBiases: [
      { bias: 'social_proof', application: 'تطبيق الإثبات الاجتماعي' },
    ],
    objections: [
      {
        objection: 'هل السعر مناسب؟',
        severity: 'high',
        neutralizationStrategy: 'نوفر ضمان استرجاع المال',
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
    landingPageHeadline: 'عنوان الصفحة الرئيسية',
    landingPageSubheadline: 'عنوان فرعي يوضح القيمة',
    estimatedConversionImpact: 'high',
    differentiationScore: 8,
    primaryDesire: 'تحول',
    primaryFear: 'فشل',
    primaryBias: 'social_proof',
  };

  const sampleHeroSection: HeroSection = {
    enabled: true,
    headline: 'عنوان رئيسي قوي',
    subheadline: 'عنوان فرعي يشرح القيمة',
    ctaText: 'ابدأ الآن',
    images: ['/img1.jpg', '/img2.jpg'],
    bgType: 'gradient',
    bgValue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  };

  const sampleFunnelArchitecture: FunnelArchitecture = {
    productSlug: 'test-product',
    funnelSlug: 'test-product-funnel',
    funnelType: 'long_form',
    entryPoint: {
      adPlatform: 'meta',
      adHook: 'عنوان الإعلان',
      landingPageType: 'sales',
    },
    sections: {
      hero: sampleHeroSection,
      productDetails: {
        enabled: true,
        headline: 'تفاصيل المنتج',
        content: 'محتوى تفصيلي',
        specifications: [],
      },
      visualStory: {
        enabled: true,
        headline: 'القصة المرئية',
        visualItems: [],
      },
      benefits: {
        enabled: true,
        headline: 'الفوائد',
        benefitsList: [],
      },
      socialProof: {
        enabled: true,
        purchaseCount: 1000,
        verifiedBuyers: 800,
        showStarRating: true,
        customBadges: [],
      },
      testimonials: {
        enabled: true,
        headline: 'الشهادات',
        testimonials: [],
      },
      faq: {
        enabled: true,
        headline: 'الأسئلة الشائعة',
        faqItems: [],
      },
      checkout: {
        enabled: true,
        headline: 'اطلب الآن',
        subheadline: 'احصل على المنتج',
        promoCodesEnabled: true,
      },
      finalCTA: {
        enabled: true,
        headline: 'لا تفوت الفرصة',
        subheadline: 'ابدأ الآن',
        buttonText: 'اشتر الآن',
      },
    },
    sectionOrder: [
      'hero',
      'socialProof',
      'productDetails',
      'benefits',
      'visualStory',
      'testimonials',
      'faq',
      'checkout',
      'finalCTA',
    ],
    conversionMechanisms: [],
    trustElements: [],
    objectionHandling: [],
    postPurchaseFlow: {
      upsellOffer: '',
      downsellOffer: '',
    },
    styling: {
      primaryColor: '#667eea',
      secondaryColor: '#764ba2',
      fontFamily: 'Cairo, sans-serif',
    },
    seo: {
      metaTitle: 'عنوان SEO',
      metaDescription: 'وصف SEO',
      ogImage: '/og-image.jpg',
    },
  };

  describe('optimizeForColdTraffic', () => {
    it('should add trust badges to hero section for cold traffic', () => {
      const sections = { ...sampleFunnelArchitecture.sections };
      const trustElements: TrustElement[] = [];
      const sectionOrder = sampleFunnelArchitecture.sectionOrder;

      const optimized = optimizeForColdTraffic(sections, trustElements, sectionOrder);

      expect(optimized.hero.trustBadges).toBeDefined();
      expect(optimized.hero.trustBadges.length).toBeGreaterThan(0);
      expect(optimized.hero.trustBadges[0].text).toContain('ضمان');
    });

    it('should ensure minimum credible social proof numbers', () => {
      const sections = {
        ...sampleFunnelArchitecture.sections,
        socialProof: {
          enabled: true,
          purchaseCount: 100,
          verifiedBuyers: 50,
          showStarRating: true,
          customBadges: [],
        },
      };

      const optimized = optimizeForColdTraffic(
        sections,
        [],
        sampleFunnelArchitecture.sectionOrder
      );

      expect(optimized.socialProof.purchaseCount).toBeGreaterThanOrEqual(800);
      expect(optimized.socialProof.verifiedBuyers).toBeGreaterThanOrEqual(650);
    });

    it('should add guarantee question to FAQ if missing', () => {
      const sections = {
        ...sampleFunnelArchitecture.sections,
        faq: {
          enabled: true,
          headline: 'الأسئلة',
          faqItems: [
            { question: 'سؤال عام', answer: 'جواب عام' },
          ],
        },
      };

      const optimized = optimizeForColdTraffic(
        sections,
        [],
        sampleFunnelArchitecture.sectionOrder
      );

      const hasGuarantee = optimized.faq.faqItems.some(
        (item: any) => item.question.includes('ضمان') || item.answer.includes('ضمان')
      );
      expect(hasGuarantee).toBe(true);
    });
  });

  describe('placeRapidTrustElements', () => {
    it('should add trust element to hero section if missing', () => {
      const existingTrustElements: TrustElement[] = [];
      const sectionOrder = sampleFunnelArchitecture.sectionOrder;

      const trustElements = placeRapidTrustElements(
        existingTrustElements,
        sampleProduct,
        sampleProfile,
        sectionOrder
      );

      const hasHeroTrust = trustElements.some(te => te.placement === 'hero');
      expect(hasHeroTrust).toBe(true);
    });

    it('should add social proof element early in funnel', () => {
      const existingTrustElements: TrustElement[] = [];
      const sectionOrder = sampleFunnelArchitecture.sectionOrder;

      const trustElements = placeRapidTrustElements(
        existingTrustElements,
        sampleProduct,
        sampleProfile,
        sectionOrder
      );

      const hasSocialProof = trustElements.some(
        te => te.type === 'social_proof' && te.placement === 'socialProof'
      );
      expect(hasSocialProof).toBe(true);
    });

    it('should add authority element for credibility', () => {
      const existingTrustElements: TrustElement[] = [];
      const sectionOrder = sampleFunnelArchitecture.sectionOrder;

      const trustElements = placeRapidTrustElements(
        existingTrustElements,
        sampleProduct,
        sampleProfile,
        sectionOrder
      );

      const hasAuthority = trustElements.some(te => te.type === 'authority');
      expect(hasAuthority).toBe(true);
    });

    it('should add risk reversal in multiple locations', () => {
      const existingTrustElements: TrustElement[] = [];
      const sectionOrder = sampleFunnelArchitecture.sectionOrder;

      const trustElements = placeRapidTrustElements(
        existingTrustElements,
        sampleProduct,
        sampleProfile,
        sectionOrder
      );

      const riskReversalElements = trustElements.filter(te => te.type === 'risk_reversal');
      expect(riskReversalElements.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('validateAboveFoldValueProposition', () => {
    it('should pass validation for complete hero section', () => {
      expect(() => {
        validateAboveFoldValueProposition(sampleHeroSection);
      }).not.toThrow();
    });

    it('should throw error if headline is empty', () => {
      const invalidHero: HeroSection = {
        ...sampleHeroSection,
        headline: '',
      };

      expect(() => {
        validateAboveFoldValueProposition(invalidHero);
      }).toThrow('headline must be non-empty');
    });

    it('should throw error if subheadline is empty', () => {
      const invalidHero: HeroSection = {
        ...sampleHeroSection,
        subheadline: '',
      };

      expect(() => {
        validateAboveFoldValueProposition(invalidHero);
      }).toThrow('subheadline must be non-empty');
    });

    it('should throw error if CTA is empty', () => {
      const invalidHero: HeroSection = {
        ...sampleHeroSection,
        ctaText: '',
      };

      expect(() => {
        validateAboveFoldValueProposition(invalidHero);
      }).toThrow('CTA must be non-empty');
    });
  });

  describe('optimizeMediaForPerformance', () => {
    it('should limit hero images to maximum of 5', () => {
      const sections = {
        ...sampleFunnelArchitecture.sections,
        hero: {
          ...sampleHeroSection,
          images: ['/img1.jpg', '/img2.jpg', '/img3.jpg', '/img4.jpg', '/img5.jpg', '/img6.jpg', '/img7.jpg'],
        },
      };

      const optimized = optimizeMediaForPerformance(sections);

      expect(optimized.hero.images.length).toBeLessThanOrEqual(5);
    });

    it('should limit visual story items to 4', () => {
      const sections = {
        ...sampleFunnelArchitecture.sections,
        visualStory: {
          enabled: true,
          headline: 'القصة',
          visualItems: [
            { imageUrl: '/img1.jpg', caption: 'نص 1', ctaText: 'CTA 1' },
            { imageUrl: '/img2.jpg', caption: 'نص 2', ctaText: 'CTA 2' },
            { imageUrl: '/img3.jpg', caption: 'نص 3', ctaText: 'CTA 3' },
            { imageUrl: '/img4.jpg', caption: 'نص 4', ctaText: 'CTA 4' },
            { imageUrl: '/img5.jpg', caption: 'نص 5', ctaText: 'CTA 5' },
            { imageUrl: '/img6.jpg', caption: 'نص 6', ctaText: 'CTA 6' },
          ],
        },
      };

      const optimized = optimizeMediaForPerformance(sections);

      expect(optimized.visualStory.visualItems.length).toBeLessThanOrEqual(4);
    });

    it('should limit testimonials to 6', () => {
      const sections = {
        ...sampleFunnelArchitecture.sections,
        testimonials: {
          enabled: true,
          headline: 'الشهادات',
          testimonials: Array(10).fill({
            name: 'عميل',
            avatar: '/avatar.jpg',
            quote: 'شهادة رائعة',
            rating: 5,
          }),
        },
      };

      const optimized = optimizeMediaForPerformance(sections);

      expect(optimized.testimonials.testimonials.length).toBeLessThanOrEqual(6);
    });

    it('should limit benefits to 8', () => {
      const sections = {
        ...sampleFunnelArchitecture.sections,
        benefits: {
          enabled: true,
          headline: 'الفوائد',
          benefitsList: Array(12).fill({
            icon: '✨',
            title: 'فائدة',
            description: 'وصف الفائدة',
          }),
        },
      };

      const optimized = optimizeMediaForPerformance(sections);

      expect(optimized.benefits.benefitsList.length).toBeLessThanOrEqual(8);
    });
  });

  describe('applyMobileFirstDesign', () => {
    it('should add mobile optimizations to hero section', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = applyMobileFirstDesign(sections);

      expect(optimized.hero.mobileOptimizations).toBeDefined();
      expect(optimized.hero.mobileOptimizations.stackedLayout).toBe(true);
      expect(optimized.hero.mobileOptimizations.largerCTAButton).toBe(true);
    });

    it('should add mobile optimizations to checkout section', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = applyMobileFirstDesign(sections);

      expect(optimized.checkout.mobileOptimizations).toBeDefined();
      expect(optimized.checkout.mobileOptimizations.singleColumnForm).toBe(true);
      expect(optimized.checkout.mobileOptimizations.mobilePaymentOptions).toContain('apple_pay');
    });

    it('should add mobile optimizations to FAQ section', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = applyMobileFirstDesign(sections);

      expect(optimized.faq.mobileOptimizations).toBeDefined();
      expect(optimized.faq.mobileOptimizations.accordionStyle).toBe(true);
    });

    it('should add mobile optimizations to testimonials section', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = applyMobileFirstDesign(sections);

      expect(optimized.testimonials.mobileOptimizations).toBeDefined();
      expect(optimized.testimonials.mobileOptimizations.carouselEnabled).toBe(true);
      expect(optimized.testimonials.mobileOptimizations.swipeGestures).toBe(true);
    });
  });

  describe('integrateTrackingMechanisms', () => {
    it('should include UTM parameters for all platforms', () => {
      const mechanisms = integrateTrackingMechanisms('meta', 'test-product');

      const utmMechanism = mechanisms.find(m => m.type === 'utm');
      expect(utmMechanism).toBeDefined();
      expect(utmMechanism?.configuration.utm_source).toBe('meta');
    });

    it('should include Meta pixel events for Meta platform', () => {
      const mechanisms = integrateTrackingMechanisms('meta', 'test-product');

      const metaPixels = mechanisms.filter(m => m.platform === 'meta' && m.type === 'pixel');
      expect(metaPixels.length).toBeGreaterThan(0);
      
      const eventNames = metaPixels.map(m => m.eventName);
      expect(eventNames).toContain('PageView');
      expect(eventNames).toContain('ViewContent');
      expect(eventNames).toContain('InitiateCheckout');
      expect(eventNames).toContain('Purchase');
    });

    it('should include Meta Conversion API for server-side tracking', () => {
      const mechanisms = integrateTrackingMechanisms('meta', 'test-product');

      const conversionAPI = mechanisms.find(
        m => m.platform === 'meta' && m.type === 'conversion_api'
      );
      expect(conversionAPI).toBeDefined();
      expect(conversionAPI?.configuration.serverSide).toBe(true);
    });

    it('should include Google Ads tracking for Google platform', () => {
      const mechanisms = integrateTrackingMechanisms('google', 'test-product');

      const googleTracking = mechanisms.filter(m => m.platform === 'google');
      expect(googleTracking.length).toBeGreaterThan(0);
    });

    it('should include TikTok pixel events for TikTok platform', () => {
      const mechanisms = integrateTrackingMechanisms('tiktok', 'test-product');

      const tiktokPixels = mechanisms.filter(m => m.platform === 'tiktok');
      expect(tiktokPixels.length).toBeGreaterThan(0);
      
      const eventNames = tiktokPixels.map(m => m.eventName);
      expect(eventNames).toContain('ViewContent');
      expect(eventNames).toContain('CompletePayment');
    });
  });

  describe('createPaidTrafficConfig', () => {
    it('should create config with cold traffic optimization enabled', () => {
      const config = createPaidTrafficConfig(sampleFunnelArchitecture, []);

      expect(config.coldTrafficOptimized).toBe(true);
    });

    it('should validate above-fold value proposition', () => {
      const config = createPaidTrafficConfig(sampleFunnelArchitecture, []);

      expect(config.aboveFoldValuePropValidated).toBe(true);
      expect(config.aboveFoldElements).toContain('headline');
      expect(config.aboveFoldElements).toContain('subheadline');
      expect(config.aboveFoldElements).toContain('cta');
    });

    it('should confirm image optimization applied', () => {
      const config = createPaidTrafficConfig(sampleFunnelArchitecture, []);

      expect(config.imageOptimizationApplied).toBe(true);
      expect(config.maxImagesPerSection).toBe(5);
    });

    it('should enable mobile-first design', () => {
      const config = createPaidTrafficConfig(sampleFunnelArchitecture, []);

      expect(config.mobileFirstEnabled).toBe(true);
      expect(config.mobileOptimizations).toContain('touch_friendly_ctas');
      expect(config.mobileOptimizations).toContain('responsive_images');
    });

    it('should enable tracking mechanisms', () => {
      const trackingMechanisms = integrateTrackingMechanisms('meta', 'test-product');
      const config = createPaidTrafficConfig(sampleFunnelArchitecture, trackingMechanisms);

      expect(config.utmParametersEnabled).toBe(true);
      expect(config.pixelEventsEnabled).toBe(true);
      expect(config.trackingMechanisms.length).toBeGreaterThan(0);
    });
  });

  describe('minimizeFrictionPoints', () => {
    it('should enable guest checkout', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = minimizeFrictionPoints(sections);

      expect(optimized.checkout.guestCheckoutEnabled).toBe(true);
    });

    it('should minimize required fields', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = minimizeFrictionPoints(sections);

      expect(optimized.checkout.requiredFields).toBeDefined();
      expect(optimized.checkout.requiredFields.length).toBeLessThanOrEqual(5);
    });

    it('should enable express payment options', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = minimizeFrictionPoints(sections);

      expect(optimized.checkout.expressPaymentOptions).toBeDefined();
      expect(optimized.checkout.expressPaymentOptions).toContain('apple_pay');
      expect(optimized.checkout.expressPaymentOptions).toContain('google_pay');
    });

    it('should enable single-page checkout', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = minimizeFrictionPoints(sections);

      expect(optimized.checkout.singlePageCheckout).toBe(true);
    });

    it('should add security badges to checkout', () => {
      const sections = { ...sampleFunnelArchitecture.sections };

      const optimized = minimizeFrictionPoints(sections);

      expect(optimized.checkout.securityBadges).toBeDefined();
      expect(optimized.checkout.securityBadges.length).toBeGreaterThan(0);
    });
  });

  describe('applyPaidTrafficOptimizations (integration)', () => {
    it('should apply all optimizations to funnel architecture', () => {
      const optimized = applyPaidTrafficOptimizations(
        sampleFunnelArchitecture,
        sampleProduct,
        sampleProfile,
        sampleAngle
      );

      // Should have paid traffic config
      expect((optimized as any).paidTrafficConfig).toBeDefined();
      
      // Should have trust elements
      expect(optimized.trustElements.length).toBeGreaterThan(0);
      
      // Should have mobile optimizations
      expect((optimized.sections.hero as any).mobileOptimizations).toBeDefined();
      
      // Should have limited images
      expect(optimized.sections.hero.images.length).toBeLessThanOrEqual(5);
    });

    it('should maintain funnel structure after optimization', () => {
      const optimized = applyPaidTrafficOptimizations(
        sampleFunnelArchitecture,
        sampleProduct,
        sampleProfile,
        sampleAngle
      );

      expect(optimized.productSlug).toBe(sampleFunnelArchitecture.productSlug);
      expect(optimized.funnelType).toBe(sampleFunnelArchitecture.funnelType);
      expect(optimized.sections.hero).toBeDefined();
      expect(optimized.sections.checkout).toBeDefined();
    });
  });
});
