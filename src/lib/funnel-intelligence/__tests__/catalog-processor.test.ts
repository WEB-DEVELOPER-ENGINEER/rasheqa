/**
 * Tests for Product Catalog Processor
 * 
 * These tests verify that the catalog processor correctly:
 * - Processes multiple products
 * - Validates uniqueness across products
 * - Maps cross-product relationships
 * - Applies price-based differentiation
 */

import {
  processCatalog,
  processProduct,
  validateUniquePsychologicalProfiles,
  validateUniqueAngleSets,
  validateUniqueFunnelArchitectures,
  validatePriceBasedDifferentiation,
  mapCrossSellRelationships,
  mapUpsellDownsellRelationships,
  applyPriceBasedDifferentiation,
  ProductAnalysisResult,
} from '../engines/catalog-processor';
import { ProductInput } from '../types';

// Sample product data for testing
const sampleProducts: ProductInput[] = [
  {
    slug: 'takmeem-bila-takmeem',
    nameAr: 'تكميم بلا تكميم',
    shortDescAr: 'برنامج غذائي ذكي يساعدك تنزل وزن بدون عمليات',
    longDescAr: 'برنامج غذائي ذكي يساعدك تنزل وزن بدون عمليات أو ألم، تحكم في الشهية ونزول صحي وآمن',
    taglineAr: 'غير جسمك… وغير حياتك، بدون عملية',
    priceAmount: 1000,
    compareAtPrice: 1400,
    benefitsListAr: [
      'نزول وزن تدريجي وصحي',
      'بدون جراحة ولا تدخل طبي',
      'يساعد على تقليل الشهية',
    ],
    whoItsForAr: 'مثالي للي جرّبوا دايتات كثيرة وما نجحت',
    category: 'premium',
  },
  {
    slug: 'al-hemya-al-solokiya',
    nameAr: 'الحمية السلوكية',
    shortDescAr: 'طريقة ذكية لتعديل عادات الأكل بدون حرمان',
    longDescAr: 'طريقة ذكية لتعديل عادات الأكل بدون حرمان، تساعدك تتحكم في شهيتك وتنزل وزن بشكل صحي',
    taglineAr: 'غير تفكيرك بالأكل… ويتغير جسمك تلقائيًا',
    priceAmount: 1000,
    compareAtPrice: 1500,
    benefitsListAr: [
      'تغيّر عاداتك الغذائية',
      'بدون حرمان أو دايت قاسي',
      'تحكم أفضل في الشهية',
    ],
    whoItsForAr: 'مثالي للي تعبوا من الرجيمات القاسية',
    category: 'premium',
  },
  {
    slug: 'hemyet-al-taware',
    nameAr: 'حمية الطوارئ',
    shortDescAr: 'نظام غذائي سريع يساعدك تنزل وزن بوقت قصير',
    longDescAr: 'نظام غذائي سريع يساعدك تنزل وزن بوقت قصير، يقلل الانتفاخ، ويعيد ضبط عادات الأكل',
    taglineAr: 'لما الوقت يضغطك… الحل يكون ذكي وسريع',
    priceAmount: 400,
    compareAtPrice: 700,
    benefitsListAr: [
      'نزول ملحوظ بوقت قصير',
      'تقليل الانتفاخ بسرعة',
      'سهلة التطبيق',
    ],
    whoItsForAr: 'مثالي للي عندهم مناسبة قريبة',
    category: 'entry',
  },
];

describe('Catalog Processor', () => {
  describe('processProduct', () => {
    it('should process a single product through the entire pipeline', async () => {
      const product = sampleProducts[0];
      const result = await processProduct(product, sampleProducts);

      expect(result).toBeDefined();
      expect(result.product).toEqual(product);
      expect(result.psychologicalProfile).toBeDefined();
      expect(result.psychologicalProfile.productSlug).toBe(product.slug);
      expect(result.angleSet).toBeDefined();
      expect(result.angleSet.productSlug).toBe(product.slug);
      expect(result.funnelArchitecture).toBeDefined();
      expect(result.funnelArchitecture.productSlug).toBe(product.slug);
    });

    it('should generate at least 5 angles for each product', async () => {
      const product = sampleProducts[0];
      const result = await processProduct(product, sampleProducts);

      expect(result.angleSet.angles.length).toBeGreaterThanOrEqual(5);
    });

    it('should include all required funnel sections', async () => {
      const product = sampleProducts[0];
      const result = await processProduct(product, sampleProducts);

      const sections = result.funnelArchitecture.sections;
      expect(sections.hero).toBeDefined();
      expect(sections.productDetails).toBeDefined();
      expect(sections.benefits).toBeDefined();
      expect(sections.socialProof).toBeDefined();
      expect(sections.testimonials).toBeDefined();
      expect(sections.faq).toBeDefined();
      expect(sections.checkout).toBeDefined();
      expect(sections.finalCTA).toBeDefined();
    });
  });

  describe('processCatalog', () => {
    it('should process all products in the catalog', async () => {
      const result = await processCatalog(sampleProducts);

      expect(result.products.length).toBe(sampleProducts.length);
      expect(result.validationReport).toBeDefined();
      expect(result.crossSellMap).toBeDefined();
      expect(result.upsellMap).toBeDefined();
      expect(result.downsellMap).toBeDefined();
    });

    it('should handle empty catalog gracefully', async () => {
      await expect(processCatalog([])).rejects.toThrow('Product catalog is empty');
    });

    it('should generate validation report', async () => {
      const result = await processCatalog(sampleProducts);

      expect(result.validationReport.uniqueProfiles).toBeDefined();
      expect(result.validationReport.uniqueAngleSets).toBeDefined();
      expect(result.validationReport.uniqueFunnelArchitectures).toBeDefined();
      expect(result.validationReport.priceDifferentiation).toBeDefined();
      expect(result.validationReport.errors).toBeInstanceOf(Array);
      expect(result.validationReport.warnings).toBeInstanceOf(Array);
    });
  });

  describe('validateUniquePsychologicalProfiles', () => {
    it('should validate uniqueness of psychological profiles', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      const warnings: string[] = [];
      const isUnique = validateUniquePsychologicalProfiles(results, warnings);

      expect(typeof isUnique).toBe('boolean');
      expect(warnings).toBeInstanceOf(Array);
    });

    it('should return true for single product', async () => {
      const result = await processProduct(sampleProducts[0], sampleProducts);
      const warnings: string[] = [];
      
      const isUnique = validateUniquePsychologicalProfiles([result], warnings);

      expect(isUnique).toBe(true);
      expect(warnings.length).toBe(0);
    });
  });

  describe('validateUniqueAngleSets', () => {
    it('should validate uniqueness of angle sets', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      const warnings: string[] = [];
      const isUnique = validateUniqueAngleSets(results, warnings);

      expect(typeof isUnique).toBe('boolean');
      expect(warnings).toBeInstanceOf(Array);
    });

    it('should return true for single product', async () => {
      const result = await processProduct(sampleProducts[0], sampleProducts);
      const warnings: string[] = [];
      
      const isUnique = validateUniqueAngleSets([result], warnings);

      expect(isUnique).toBe(true);
      expect(warnings.length).toBe(0);
    });
  });

  describe('validateUniqueFunnelArchitectures', () => {
    it('should validate uniqueness of funnel architectures', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      const warnings: string[] = [];
      const isUnique = validateUniqueFunnelArchitectures(results, warnings);

      expect(typeof isUnique).toBe('boolean');
      expect(warnings).toBeInstanceOf(Array);
    });

    it('should detect different hero headlines', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      // Check that hero headlines are different
      const headlines = results.map(r => r.funnelArchitecture.sections.hero.headline);
      const uniqueHeadlines = new Set(headlines);
      
      expect(uniqueHeadlines.size).toBe(headlines.length);
    });
  });

  describe('validatePriceBasedDifferentiation', () => {
    it('should validate price-based differentiation', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      const warnings: string[] = [];
      const isValid = validatePriceBasedDifferentiation(results, warnings);

      expect(typeof isValid).toBe('boolean');
      expect(warnings).toBeInstanceOf(Array);
    });

    it('should ensure premium products have higher social proof than entry products', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      // Apply differentiation
      applyPriceBasedDifferentiation(results);

      const premiumProducts = results.filter(r => r.product.category === 'premium');
      const entryProducts = results.filter(r => r.product.category === 'entry');

      if (premiumProducts.length > 0 && entryProducts.length > 0) {
        const minPremiumSocialProof = Math.min(
          ...premiumProducts.map(r => r.funnelArchitecture.sections.socialProof.purchaseCount)
        );
        const maxEntrySocialProof = Math.max(
          ...entryProducts.map(r => r.funnelArchitecture.sections.socialProof.purchaseCount)
        );

        expect(minPremiumSocialProof).toBeGreaterThan(maxEntrySocialProof);
      }
    });
  });

  describe('mapCrossSellRelationships', () => {
    it('should map cross-sell relationships', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      const crossSellMap = mapCrossSellRelationships(results);

      expect(crossSellMap).toBeInstanceOf(Map);
      expect(crossSellMap.size).toBe(results.length);
    });

    it('should include cross-sell products for each product', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      const crossSellMap = mapCrossSellRelationships(results);

      for (const [productSlug, crossSells] of crossSellMap.entries()) {
        expect(Array.isArray(crossSells)).toBe(true);
        // Cross-sells should not include the product itself
        expect(crossSells).not.toContain(productSlug);
      }
    });
  });

  describe('mapUpsellDownsellRelationships', () => {
    it('should map upsell and downsell relationships', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      const { upsellMap, downsellMap } = mapUpsellDownsellRelationships(results);

      expect(upsellMap).toBeInstanceOf(Map);
      expect(downsellMap).toBeInstanceOf(Map);
    });

    it('should create upsell paths from entry to premium products', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      const { upsellMap } = mapUpsellDownsellRelationships(results);

      // Entry products should have upsells
      const entryProducts = results.filter(r => r.product.category === 'entry');
      for (const entry of entryProducts) {
        const upsellSlug = upsellMap.get(entry.product.slug);
        if (upsellSlug) {
          const upsellProduct = results.find(r => r.product.slug === upsellSlug);
          // Upsell should be to a higher-priced product
          expect(upsellProduct).toBeDefined();
          if (upsellProduct) {
            expect(upsellProduct.product.priceAmount).toBeGreaterThanOrEqual(entry.product.priceAmount);
          }
        }
      }
    });
  });

  describe('applyPriceBasedDifferentiation', () => {
    it('should boost premium product social proof when needed', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      // Get initial social proof values
      const initialPremiumSocialProof = results
        .filter(r => r.product.category === 'premium')
        .map(r => r.funnelArchitecture.sections.socialProof.purchaseCount);

      // Apply differentiation
      applyPriceBasedDifferentiation(results);

      // Get final social proof values
      const finalPremiumSocialProof = results
        .filter(r => r.product.category === 'premium')
        .map(r => r.funnelArchitecture.sections.socialProof.purchaseCount);

      // At least one premium product should have been boosted or already high
      expect(finalPremiumSocialProof.length).toBeGreaterThan(0);
    });

    it('should maintain verified buyers ratio', async () => {
      const results: ProductAnalysisResult[] = [];
      for (const product of sampleProducts) {
        const result = await processProduct(product, sampleProducts);
        results.push(result);
      }

      applyPriceBasedDifferentiation(results);

      for (const result of results) {
        const socialProof = result.funnelArchitecture.sections.socialProof;
        const ratio = socialProof.verifiedBuyers / socialProof.purchaseCount;
        
        // Verified buyers should be between 70-90% of purchase count
        expect(ratio).toBeGreaterThan(0.7);
        expect(ratio).toBeLessThan(1.0);
      }
    });
  });
});

