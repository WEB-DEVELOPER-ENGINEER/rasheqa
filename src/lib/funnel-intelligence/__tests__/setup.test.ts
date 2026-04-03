/**
 * Setup verification tests
 * 
 * These tests verify that the project structure and testing framework
 * are properly configured.
 */

import * as fc from 'fast-check';
import {
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
  FunnelArchitecture,
} from '../types';
import {
  productInputArb,
  psychologicalProfileArb,
  marketingAngleArb,
  containsArabic,
  containsPlaceholder,
  meetsMinLength,
} from './test-utils';

describe('Funnel Intelligence System - Setup', () => {
  describe('Type Definitions', () => {
    it('should import ProductInput type', () => {
      const product: ProductInput = {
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
      
      expect(product.slug).toBe('test-product');
      expect(product.category).toBe('entry');
    });

    it('should import PsychologicalProfile type', () => {
      const profile: PsychologicalProfile = {
        productSlug: 'test-product',
        coreDesires: [],
        coreFears: [],
        explicitPainPoints: [],
        latentPainPoints: [],
        applicableBiases: [],
        objections: [],
        beliefGaps: [],
      };
      
      expect(profile.productSlug).toBe('test-product');
    });

    it('should import MarketingAngle type', () => {
      const angle: MarketingAngle = {
        angleId: 'test-angle-1',
        angleName: 'زاوية تسويقية',
        angleType: 'transformation',
        awarenessStage: 'problem_aware',
        targetAudienceSegment: 'الجمهور المستهدف',
        coreMessage: 'الرسالة الأساسية',
        emotionalTriggers: ['محفز 1'],
        adHook: 'عنوان الإعلان الجذاب',
        adBodyCopy: 'نص الإعلان الكامل',
        adCTA: 'اشتري الآن',
        landingPageHeadline: 'عنوان الصفحة',
        landingPageSubheadline: 'عنوان فرعي',
        estimatedConversionImpact: 'high',
        differentiationScore: 8,
        primaryDesire: 'التحول',
        primaryFear: 'الفشل',
        primaryBias: 'الندرة',
      };
      
      expect(angle.angleType).toBe('transformation');
    });
  });

  describe('Property-Based Testing Setup', () => {
    it('should generate random ProductInput instances', () => {
      fc.assert(
        fc.property(productInputArb, (product) => {
          expect(product.slug).toBeDefined();
          expect(product.nameAr).toBeDefined();
          expect(product.priceAmount).toBeGreaterThan(0);
          expect(['premium', 'entry']).toContain(product.category);
          return true;
        }),
        { numRuns: 10 }
      );
    });

    it('should generate random PsychologicalProfile instances', () => {
      fc.assert(
        fc.property(psychologicalProfileArb, (profile) => {
          expect(profile.productSlug).toBeDefined();
          expect(profile.coreDesires.length).toBeGreaterThan(0);
          expect(profile.coreFears.length).toBeGreaterThan(0);
          expect(profile.applicableBiases.length).toBeGreaterThan(0);
          return true;
        }),
        { numRuns: 10 }
      );
    });

    it('should generate random MarketingAngle instances', () => {
      fc.assert(
        fc.property(marketingAngleArb, (angle) => {
          expect(angle.angleId).toBeDefined();
          expect(angle.angleType).toBeDefined();
          expect(angle.awarenessStage).toBeDefined();
          expect(angle.emotionalTriggers.length).toBeGreaterThan(0);
          expect(angle.differentiationScore).toBeGreaterThanOrEqual(1);
          expect(angle.differentiationScore).toBeLessThanOrEqual(10);
          return true;
        }),
        { numRuns: 10 }
      );
    });
  });

  describe('Test Utilities', () => {
    it('should detect Arabic characters', () => {
      expect(containsArabic('مرحبا')).toBe(true);
      expect(containsArabic('Hello')).toBe(false);
      expect(containsArabic('Hello مرحبا')).toBe(true);
    });

    it('should detect placeholder patterns', () => {
      expect(containsPlaceholder('{{placeholder}}')).toBe(true);
      expect(containsPlaceholder('[placeholder]')).toBe(true);
      expect(containsPlaceholder('<placeholder>')).toBe(true);
      expect(containsPlaceholder('normal text')).toBe(false);
    });

    it('should check minimum length', () => {
      expect(meetsMinLength('short', 5)).toBe(true);
      expect(meetsMinLength('hi', 5)).toBe(false);
      expect(meetsMinLength('exactly five', 12)).toBe(true);
    });
  });

  describe('Configuration', () => {
    it('should load configuration', async () => {
      const { FUNNEL_INTELLIGENCE_CONFIG } = await import('../config');
      
      expect(FUNNEL_INTELLIGENCE_CONFIG.testing.minIterations).toBe(100);
      expect(FUNNEL_INTELLIGENCE_CONFIG.analysis.minAnglesPerProduct).toBe(5);
      expect(FUNNEL_INTELLIGENCE_CONFIG.copy.minHeadlineLength).toBe(10);
    });
  });
});
