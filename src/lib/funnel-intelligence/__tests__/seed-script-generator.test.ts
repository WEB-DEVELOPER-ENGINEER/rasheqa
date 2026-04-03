/**
 * Seed Script Generator Tests
 * 
 * Tests for the seed script generation functionality
 */

import {
  generateSeedScript,
  transformFunnelToSeedData,
  generateImports,
  generateFunnelCreationCode,
  generateIdempotencyChecks,
  formatScript,
} from '../engines/seed-script-generator';
import {
  SeedGenerationInput,
  FunnelArchitecture,
  ProductInput,
  SeedScriptGenerationError,
  SchemaValidationError,
} from '../types';

describe('Seed Script Generator', () => {
  // Sample test data
  const sampleProduct: ProductInput = {
    slug: 'test-product',
    nameAr: 'منتج تجريبي',
    shortDescAr: 'وصف قصير للمنتج التجريبي',
    longDescAr: 'وصف طويل للمنتج التجريبي يحتوي على تفاصيل أكثر',
    taglineAr: 'شعار المنتج',
    priceAmount: 500,
    benefitsListAr: ['فائدة 1', 'فائدة 2', 'فائدة 3'],
    whoItsForAr: 'هذا المنتج مناسب للجميع',
    category: 'entry',
  };

  const sampleFunnel: FunnelArchitecture = {
    productSlug: 'test-product',
    funnelSlug: 'test-product-funnel',
    funnelType: 'long_form',
    entryPoint: {
      adPlatform: 'meta',
      adHook: 'عنوان إعلان جذاب',
      landingPageType: 'sales',
    },
    sections: {
      hero: {
        enabled: true,
        headline: 'عنوان رئيسي قوي',
        subheadline: 'عنوان فرعي يشرح القيمة',
        ctaText: 'اشتري الآن',
        images: ['/image1.jpg', '/image2.jpg'],
        bgType: 'gradient',
        bgValue: 'linear-gradient(to right, #10b981, #3b82f6)',
      },
      productDetails: {
        enabled: true,
        headline: 'تفاصيل المنتج',
        content: 'محتوى تفصيلي عن المنتج',
        specifications: [
          { label: 'الصفحات', value: '50' },
          { label: 'الحجم', value: '5 MB' },
        ],
      },
      visualStory: {
        enabled: true,
        headline: 'قصة بصرية',
        visualItems: [
          { imageUrl: '/story1.jpg', caption: 'خطوة 1', ctaText: 'تعرف أكثر' },
        ],
      },
      benefits: {
        enabled: true,
        headline: 'الفوائد',
        benefitsList: [
          { icon: 'check', title: 'فائدة 1', description: 'وصف الفائدة 1' },
          { icon: 'check', title: 'فائدة 2', description: 'وصف الفائدة 2' },
        ],
      },
      socialProof: {
        enabled: true,
        purchaseCount: 150,
        verifiedBuyers: 120,
        showStarRating: true,
        customBadges: [
          { text: 'الأكثر مبيعاً', color: '#10b981', icon: 'star' },
        ],
      },
      testimonials: {
        enabled: true,
        headline: 'آراء العملاء',
        testimonials: [
          {
            name: 'أحمد محمد',
            avatar: '/avatar1.jpg',
            quote: 'منتج رائع ساعدني كثيراً في تحقيق أهدافي',
            rating: 5,
          },
        ],
      },
      faq: {
        enabled: true,
        headline: 'الأسئلة الشائعة',
        faqItems: [
          {
            question: 'هل يوجد ضمان استرجاع؟',
            answer: 'نعم، نوفر ضمان استرجاع كامل لمدة 30 يوم',
          },
        ],
      },
      checkout: {
        enabled: true,
        headline: 'أكمل الطلب',
        subheadline: 'املأ البيانات للحصول على المنتج',
        promoCodesEnabled: true,
      },
      finalCTA: {
        enabled: true,
        headline: 'لا تفوت الفرصة',
        subheadline: 'احصل على المنتج الآن',
        buttonText: 'اشتري الآن',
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
    conversionMechanisms: [
      {
        stage: 'hero',
        mechanism: 'scarcity_timer',
        configuration: { duration: 3600 },
      },
    ],
    trustElements: [
      {
        type: 'guarantee',
        placement: 'faq',
        content: 'ضمان استرجاع كامل',
      },
    ],
    objectionHandling: [
      {
        objection: 'السعر مرتفع',
        placementSection: 'faq',
        handlingCopy: 'نوفر خطط دفع مرنة وضمان استرجاع',
      },
    ],
    postPurchaseFlow: {
      upsellProductSlug: 'premium-product',
      upsellOffer: 'احصل على المنتج المتقدم بخصم 50%',
      downsellProductSlug: 'basic-product',
      downsellOffer: 'جرب المنتج الأساسي بسعر مخفض',
    },
    styling: {
      primaryColor: '#10b981',
      secondaryColor: '#3b82f6',
      fontFamily: 'Cairo, sans-serif',
    },
    seo: {
      metaTitle: 'منتج تجريبي - الأفضل في السوق',
      metaDescription: 'احصل على منتج تجريبي بأفضل سعر',
      ogImage: '/og-image.jpg',
    },
  };

  describe('generateImports', () => {
    it('should generate correct import statements', () => {
      const imports = generateImports();
      
      expect(imports).toContain("import { PrismaClient } from '@prisma/client'");
      expect(imports).toContain('const prisma = new PrismaClient()');
    });
  });

  describe('generateIdempotencyChecks', () => {
    it('should generate idempotency comment', () => {
      const checks = generateIdempotencyChecks();
      
      expect(checks).toContain('idempotent');
      expect(checks).toContain('run multiple times');
    });
  });

  describe('transformFunnelToSeedData', () => {
    it('should transform funnel to Prisma create input', () => {
      const seedData = transformFunnelToSeedData(sampleFunnel);
      
      expect(seedData.slug).toBe('test-product-funnel');
      expect(seedData.isActive).toBe(true);
      expect(seedData.heroEnabled).toBe(true);
      expect(seedData.heroHeadline).toBe('عنوان رئيسي قوي');
      expect(seedData.purchaseCount).toBe(150);
      expect(seedData.verifiedBuyers).toBe(120);
    });

    it('should include all required sections', () => {
      const seedData = transformFunnelToSeedData(sampleFunnel);
      
      expect(seedData.heroEnabled).toBeDefined();
      expect(seedData.detailsEnabled).toBeDefined();
      expect(seedData.benefitsEnabled).toBeDefined();
      expect(seedData.socialProofEnabled).toBeDefined();
      expect(seedData.testimonialsEnabled).toBeDefined();
      expect(seedData.faqEnabled).toBeDefined();
      expect(seedData.checkoutEnabled).toBeDefined();
      expect(seedData.finalCtaEnabled).toBeDefined();
    });

    it('should serialize JSON fields correctly', () => {
      const seedData = transformFunnelToSeedData(sampleFunnel);
      
      expect(Array.isArray(seedData.heroImages)).toBe(true);
      expect(Array.isArray(seedData.specifications)).toBe(true);
      expect(Array.isArray(seedData.benefitsList)).toBe(true);
      expect(Array.isArray(seedData.testimonials)).toBe(true);
      expect(Array.isArray(seedData.faqItems)).toBe(true);
    });
  });

  describe('generateFunnelCreationCode', () => {
    it('should generate valid TypeScript code', () => {
      const code = generateFunnelCreationCode(sampleFunnel, [sampleProduct]);
      
      expect(code).toContain('prisma.product.findUnique');
      expect(code).toContain('prisma.productFunnel.findUnique');
      expect(code).toContain('prisma.productFunnel.create');
      expect(code).toContain(sampleProduct.nameAr);
    });

    it('should include idempotency check', () => {
      const code = generateFunnelCreationCode(sampleFunnel, [sampleProduct]);
      
      expect(code).toContain('existingFunnel');
      expect(code).toContain('already exists');
    });

    it('should handle errors gracefully', () => {
      const code = generateFunnelCreationCode(sampleFunnel, [sampleProduct]);
      
      expect(code).toContain('try');
      expect(code).toContain('catch');
      expect(code).toContain('console.error');
    });

    it('should throw error if product not found', () => {
      expect(() => {
        generateFunnelCreationCode(sampleFunnel, []);
      }).toThrow(SeedScriptGenerationError);
    });
  });

  describe('formatScript', () => {
    it('should normalize line endings', () => {
      const input = 'line1\r\nline2\r\nline3';
      const output = formatScript(input);
      
      expect(output).not.toContain('\r\n');
      expect(output).toContain('\n');
    });

    it('should remove excessive blank lines', () => {
      const input = 'line1\n\n\n\nline2';
      const output = formatScript(input);
      
      expect(output).not.toContain('\n\n\n');
    });

    it('should ensure script ends with newline', () => {
      const input = 'some code';
      const output = formatScript(input);
      
      expect(output.endsWith('\n')).toBe(true);
    });
  });

  describe('generateSeedScript', () => {
    const validInput: SeedGenerationInput = {
      funnelArchitectures: [sampleFunnel],
      products: [sampleProduct],
    };

    it('should generate complete seed script', () => {
      const result = generateSeedScript(validInput);
      
      expect(result.scriptContent).toBeDefined();
      expect(result.fileName).toBe('seed-funnels.ts');
      expect(result.dependencies).toContain('@prisma/client');
    });

    it('should include imports', () => {
      const result = generateSeedScript(validInput);
      
      expect(result.scriptContent).toContain('import { PrismaClient }');
    });

    it('should include main function', () => {
      const result = generateSeedScript(validInput);
      
      expect(result.scriptContent).toContain('async function seedFunnels()');
      expect(result.scriptContent).toContain('seedFunnels()');
    });

    it('should include error handling', () => {
      const result = generateSeedScript(validInput);
      
      expect(result.scriptContent).toContain('.catch');
      expect(result.scriptContent).toContain('.finally');
      expect(result.scriptContent).toContain('prisma.$disconnect()');
    });

    it('should throw error for empty funnel architectures', () => {
      const invalidInput: SeedGenerationInput = {
        funnelArchitectures: [],
        products: [sampleProduct],
      };
      
      expect(() => {
        generateSeedScript(invalidInput);
      }).toThrow(SeedScriptGenerationError);
    });

    it('should throw error for empty products', () => {
      const invalidInput: SeedGenerationInput = {
        funnelArchitectures: [sampleFunnel],
        products: [],
      };
      
      expect(() => {
        generateSeedScript(invalidInput);
      }).toThrow(SeedScriptGenerationError);
    });

    it('should throw error for funnel missing required fields', () => {
      const invalidFunnel = {
        ...sampleFunnel,
        productSlug: '',
      };
      
      const invalidInput: SeedGenerationInput = {
        funnelArchitectures: [invalidFunnel as FunnelArchitecture],
        products: [sampleProduct],
      };
      
      expect(() => {
        generateSeedScript(invalidInput);
      }).toThrow(SchemaValidationError);
    });
  });
});
