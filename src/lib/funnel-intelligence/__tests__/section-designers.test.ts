/**
 * Tests for Section Designers (Task 6)
 * 
 * Verifies that all section designers create complete, production-ready content
 * that meets the requirements specified in the design document.
 */

import { designFunnel } from '../engines/funnel-architecture';
import {
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
} from '../types';

describe('Funnel Architecture Engine - Section Designers', () => {
  // Test data
  const testProduct: ProductInput = {
    slug: 'test-product',
    nameAr: 'منتج تجريبي للتخسيس',
    shortDescAr: 'وصف قصير للمنتج',
    longDescAr: 'وصف طويل ومفصل للمنتج التجريبي يشرح كل التفاصيل والفوائد',
    taglineAr: 'شعار المنتج الجذاب',
    priceAmount: 1000,
    compareAtPrice: 1500,
    benefitsListAr: [
      'نزول وزن صحي وآمن',
      'بدون حرمان أو جوع',
      'نتائج سريعة ومضمونة',
      'دعم فني متواصل',
    ],
    whoItsForAr: 'مناسب للجميع من جميع الأعمار',
    category: 'premium',
    coverImageUrl: '/images/test.jpg',
    previewImages: ['/images/test1.jpg', '/images/test2.jpg', '/images/test3.jpg'],
    averageRating: 4.9,
    reviewCount: 1500,
  };

  const testProfile: PsychologicalProfile = {
    productSlug: 'test-product',
    coreDesires: [
      { type: 'transformation', description: 'تحول كامل في الجسم', intensity: 'high' },
      { type: 'status', description: 'ثقة بالنفس', intensity: 'medium' },
    ],
    coreFears: [
      { type: 'failure', description: 'الفشل في نزول الوزن', intensity: 'high' },
      { type: 'wasted_money', description: 'خسارة المال', intensity: 'medium' },
    ],
    explicitPainPoints: ['الوزن الزائد', 'قلة الثقة بالنفس'],
    latentPainPoints: ['الخوف من الحكم الاجتماعي'],
    applicableBiases: [
      { bias: 'scarcity', application: 'عرض محدود' },
      { bias: 'social_proof', application: 'آلاف العملاء الناجحين' },
    ],
    objections: [
      {
        objection: 'هل السعر مناسب؟',
        severity: 'high',
        neutralizationStrategy: 'السعر يستحق القيمة مع ضمان استرجاع المال',
      },
      {
        objection: 'هل البرنامج آمن؟',
        severity: 'high',
        neutralizationStrategy: 'البرنامج مصمم بطريقة علمية وصحية 100%',
      },
    ],
    beliefGaps: [],
  };

  const testAngle: MarketingAngle = {
    angleId: 'test-angle-1',
    angleName: 'زاوية التحول الكامل',
    angleType: 'transformation',
    awarenessStage: 'problem_aware',
    targetAudienceSegment: 'الباحثون عن تحول حقيقي',
    coreMessage: 'غير جسمك وغير حياتك',
    emotionalTriggers: ['تحول', 'ثقة', 'نجاح'],
    adHook: 'اكتشف السر الذي غير حياة آلاف الأشخاص',
    adBodyCopy: 'برنامج مجرب وفعال لنزول الوزن بدون حرمان',
    adCTA: 'ابدأ رحلة التحول الآن',
    landingPageHeadline: 'غير جسمك في 30 يوم بدون حرمان',
    landingPageSubheadline: 'برنامج علمي مجرب ساعد آلاف الأشخاص على تحقيق أحلامهم',
    estimatedConversionImpact: 'high',
    differentiationScore: 9,
    primaryDesire: 'تحول كامل',
    primaryFear: 'الفشل',
    primaryBias: 'دليل اجتماعي',
  };

  describe('Hero Section Designer', () => {
    it('should create hero section with angle-based messaging', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const hero = funnel.sections.hero;
      
      expect(hero.enabled).toBe(true);
      expect(hero.headline).toBe(testAngle.landingPageHeadline);
      expect(hero.subheadline).toBe(testAngle.landingPageSubheadline);
      expect(hero.ctaText).toBe(testAngle.adCTA);
      expect(hero.bgType).toBeDefined();
      expect(hero.bgValue).toBeDefined();
    });

    it('should include images (limited to 5 for performance)', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const hero = funnel.sections.hero;
      
      expect(hero.images).toBeDefined();
      expect(Array.isArray(hero.images)).toBe(true);
      expect(hero.images.length).toBeGreaterThan(0);
      expect(hero.images.length).toBeLessThanOrEqual(5); // Property 36
    });
  });

  describe('Product Details Section Designer', () => {
    it('should create product details section with specifications', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const details = funnel.sections.productDetails;
      
      expect(details.enabled).toBe(true);
      expect(details.headline).toContain(testProduct.nameAr);
      expect(details.content).toBe(testProduct.longDescAr);
      expect(details.specifications).toBeDefined();
      expect(Array.isArray(details.specifications)).toBe(true);
      expect(details.specifications.length).toBeGreaterThan(0);
    });

    it('should include format, delivery, and support specifications', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const specs = funnel.sections.productDetails.specifications;
      const labels = specs.map(s => s.label);
      
      expect(labels).toContain('الصيغة');
      expect(labels).toContain('التسليم');
      expect(labels).toContain('الدعم');
    });
  });

  describe('Visual Story Section Designer', () => {
    it('should create visual story section with journey items', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const visual = funnel.sections.visualStory;
      
      expect(visual.enabled).toBe(true);
      expect(visual.headline).toBeDefined();
      expect(visual.visualItems).toBeDefined();
      expect(Array.isArray(visual.visualItems)).toBe(true);
      expect(visual.visualItems.length).toBeGreaterThan(0);
    });

    it('should have visual items with imageUrl, caption, and ctaText', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const items = funnel.sections.visualStory.visualItems;
      
      items.forEach(item => {
        expect(item.imageUrl).toBeDefined();
        expect(item.caption).toBeDefined();
        expect(item.ctaText).toBeDefined();
        expect(item.caption.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Benefits Section Designer', () => {
    it('should create benefits section with psychological drivers', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const benefits = funnel.sections.benefits;
      
      expect(benefits.enabled).toBe(true);
      expect(benefits.headline).toBeDefined();
      expect(benefits.benefitsList).toBeDefined();
      expect(Array.isArray(benefits.benefitsList)).toBe(true);
      expect(benefits.benefitsList.length).toBeGreaterThan(0);
    });

    it('should have benefits with icon, title, and description', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const benefits = funnel.sections.benefits.benefitsList;
      
      benefits.forEach(benefit => {
        expect(benefit.icon).toBeDefined();
        expect(benefit.title).toBeDefined();
        expect(benefit.description).toBeDefined();
        expect(benefit.description.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Social Proof Section Designer', () => {
    it('should create social proof section with trust elements', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const socialProof = funnel.sections.socialProof;
      
      expect(socialProof.enabled).toBe(true);
      expect(socialProof.purchaseCount).toBeGreaterThan(0); // Property 14
      expect(socialProof.verifiedBuyers).toBeGreaterThan(0); // Property 14
      expect(socialProof.showStarRating).toBe(true);
    });

    it('should have custom badges', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const badges = funnel.sections.socialProof.customBadges;
      
      expect(Array.isArray(badges)).toBe(true);
      expect(badges.length).toBeGreaterThan(0);
      
      badges.forEach(badge => {
        expect(badge.text).toBeDefined();
        expect(badge.color).toBeDefined();
        expect(badge.icon).toBeDefined();
      });
    });

    it('should have higher counts for premium products', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const socialProof = funnel.sections.socialProof;
      
      // Premium product should have higher social proof
      expect(socialProof.purchaseCount).toBeGreaterThanOrEqual(1000);
      expect(socialProof.verifiedBuyers).toBeGreaterThanOrEqual(800);
    });
  });

  describe('Testimonials Section Designer', () => {
    it('should create testimonials section', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const testimonials = funnel.sections.testimonials;
      
      expect(testimonials.enabled).toBe(true);
      expect(testimonials.headline).toBeDefined();
      expect(testimonials.testimonials).toBeDefined();
      expect(Array.isArray(testimonials.testimonials)).toBe(true);
      expect(testimonials.testimonials.length).toBeGreaterThan(0);
    });

    it('should have testimonials with required fields and sufficient quote length', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const testimonials = funnel.sections.testimonials.testimonials;
      
      testimonials.forEach(testimonial => {
        expect(testimonial.name).toBeDefined();
        expect(testimonial.avatar).toBeDefined();
        expect(testimonial.quote).toBeDefined();
        expect(testimonial.rating).toBeDefined();
        expect(testimonial.quote.length).toBeGreaterThan(20); // Property 32
      });
    });
  });

  describe('FAQ Section Designer', () => {
    it('should create FAQ section with objection handling', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const faq = funnel.sections.faq;
      
      expect(faq.enabled).toBe(true);
      expect(faq.headline).toBeDefined();
      expect(faq.faqItems).toBeDefined();
      expect(Array.isArray(faq.faqItems)).toBe(true);
      expect(faq.faqItems.length).toBeGreaterThan(0);
    });

    it('should include guarantee/refund FAQ (Property 15)', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const faqItems = funnel.sections.faq.faqItems;
      const hasGuarantee = faqItems.some(
        item => item.question.includes('ضمان') || item.answer.includes('ضمان') ||
                item.question.includes('استرجاع') || item.answer.includes('استرجاع')
      );
      
      expect(hasGuarantee).toBe(true); // Property 15
    });

    it('should have FAQ items with question and answer', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const faqItems = funnel.sections.faq.faqItems;
      
      faqItems.forEach(item => {
        expect(item.question).toBeDefined();
        expect(item.answer).toBeDefined();
        expect(item.question.length).toBeGreaterThan(0);
        expect(item.answer.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Checkout Section Designer', () => {
    it('should create checkout section', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const checkout = funnel.sections.checkout;
      
      expect(checkout.enabled).toBe(true);
      expect(checkout.headline).toBeDefined();
      expect(checkout.subheadline).toBeDefined();
      expect(checkout.promoCodesEnabled).toBe(true);
    });

    it('should include product name in subheadline', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const checkout = funnel.sections.checkout;
      
      expect(checkout.subheadline).toContain(testProduct.nameAr);
    });
  });

  describe('Final CTA Section Designer', () => {
    it('should create final CTA section', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const finalCTA = funnel.sections.finalCTA;
      
      expect(finalCTA.enabled).toBe(true);
      expect(finalCTA.headline).toBeDefined();
      expect(finalCTA.subheadline).toBeDefined();
      expect(finalCTA.buttonText).toBe(testAngle.adCTA);
    });

    it('should have non-empty headline and subheadline', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const finalCTA = funnel.sections.finalCTA;
      
      expect(finalCTA.headline.length).toBeGreaterThan(0);
      expect(finalCTA.subheadline.length).toBeGreaterThan(0);
    });
  });

  describe('Objection Handling', () => {
    it('should create objection handling entries (Property 16)', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      expect(funnel.objectionHandling).toBeDefined();
      expect(Array.isArray(funnel.objectionHandling)).toBe(true);
      expect(funnel.objectionHandling.length).toBeGreaterThan(0); // Property 16
    });

    it('should have objection handling with required fields', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      funnel.objectionHandling.forEach(handling => {
        expect(handling.objection).toBeDefined();
        expect(handling.placementSection).toBeDefined();
        expect(handling.handlingCopy).toBeDefined();
        expect(handling.handlingCopy.length).toBeGreaterThan(30); // Property 31
      });
    });
  });

  describe('Integration - All Sections', () => {
    it('should have all sections enabled', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      expect(funnel.sections.hero.enabled).toBe(true);
      expect(funnel.sections.productDetails.enabled).toBe(true);
      expect(funnel.sections.visualStory.enabled).toBe(true);
      expect(funnel.sections.benefits.enabled).toBe(true);
      expect(funnel.sections.socialProof.enabled).toBe(true);
      expect(funnel.sections.testimonials.enabled).toBe(true);
      expect(funnel.sections.faq.enabled).toBe(true);
      expect(funnel.sections.checkout.enabled).toBe(true);
      expect(funnel.sections.finalCTA.enabled).toBe(true);
    });

    it('should have Arabic content in all text fields', () => {
      const funnel = designFunnel({
        product: testProduct,
        psychologicalProfile: testProfile,
        primaryAngle: testAngle,
        alternativeAngles: [],
      });

      const arabicRegex = /[\u0600-\u06FF]/;
      
      // Check hero
      expect(arabicRegex.test(funnel.sections.hero.headline)).toBe(true);
      expect(arabicRegex.test(funnel.sections.hero.subheadline)).toBe(true);
      
      // Check product details
      expect(arabicRegex.test(funnel.sections.productDetails.headline)).toBe(true);
      
      // Check benefits
      expect(arabicRegex.test(funnel.sections.benefits.headline)).toBe(true);
      
      // Check testimonials
      expect(arabicRegex.test(funnel.sections.testimonials.headline)).toBe(true);
      
      // Check FAQ
      expect(arabicRegex.test(funnel.sections.faq.headline)).toBe(true);
      
      // Check checkout
      expect(arabicRegex.test(funnel.sections.checkout.headline)).toBe(true);
      
      // Check final CTA
      expect(arabicRegex.test(funnel.sections.finalCTA.headline)).toBe(true);
    });
  });
});
