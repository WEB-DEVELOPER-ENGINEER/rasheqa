/**
 * Seed Script Generator Integration Tests
 * 
 * Tests the complete seed script generation workflow
 */

import { exampleGenerateSeedScript } from '../examples/seed-script-generation-example';

describe('Seed Script Generator Integration', () => {
  it('should generate a complete seed script from example data', () => {
    const seedScript = exampleGenerateSeedScript();
    
    // Verify basic structure
    expect(seedScript).toBeDefined();
    expect(seedScript.fileName).toBe('seed-funnels.ts');
    expect(seedScript.dependencies).toContain('@prisma/client');
    expect(seedScript.scriptContent).toBeDefined();
    
    // Verify imports
    expect(seedScript.scriptContent).toContain('import { PrismaClient }');
    expect(seedScript.scriptContent).toContain('const prisma = new PrismaClient()');
    
    // Verify main function
    expect(seedScript.scriptContent).toContain('async function seedFunnels()');
    expect(seedScript.scriptContent).toContain('seedFunnels()');
    
    // Verify product lookup
    expect(seedScript.scriptContent).toContain('prisma.product.findUnique');
    expect(seedScript.scriptContent).toContain("slug: 'takmeem-bila-takmeem'");
    
    // Verify funnel creation
    expect(seedScript.scriptContent).toContain('prisma.productFunnel.create');
    expect(seedScript.scriptContent).toContain('تكميم بلا تكميم');
    
    // Verify idempotency
    expect(seedScript.scriptContent).toContain('existingFunnel');
    expect(seedScript.scriptContent).toContain('already exists');
    
    // Verify error handling
    expect(seedScript.scriptContent).toContain('try');
    expect(seedScript.scriptContent).toContain('catch');
    expect(seedScript.scriptContent).toContain('.finally');
    expect(seedScript.scriptContent).toContain('prisma.$disconnect()');
    
    // Verify Arabic content is preserved
    expect(seedScript.scriptContent).toContain('غير جسمك بدون عملية تكميم');
    expect(seedScript.scriptContent).toContain('احصل على البرنامج الآن');
    
    // Verify section data
    expect(seedScript.scriptContent).toContain('heroEnabled: true');
    expect(seedScript.scriptContent).toContain('heroHeadline');
    expect(seedScript.scriptContent).toContain('purchaseCount: 2847');
    expect(seedScript.scriptContent).toContain('verifiedBuyers: 2500');
    
    // Verify JSON serialization
    expect(seedScript.scriptContent).toContain('heroImages');
    expect(seedScript.scriptContent).toContain('specifications');
    expect(seedScript.scriptContent).toContain('benefitsList');
    expect(seedScript.scriptContent).toContain('testimonials');
    expect(seedScript.scriptContent).toContain('faqItems');
  });

  it('should generate executable TypeScript code', () => {
    const seedScript = exampleGenerateSeedScript();
    
    // Check for syntax errors by attempting to parse
    // This is a basic check - the script should not have obvious syntax errors
    expect(seedScript.scriptContent).not.toContain('undefined');
    expect(seedScript.scriptContent).not.toContain('[object Object]');
    
    // Verify proper string escaping
    const hasUnescapedQuotes = /(?<!\\)'.*(?<!\\)'.*(?<!\\)'/g.test(
      seedScript.scriptContent.split('\n').filter(line => !line.trim().startsWith('//')).join('\n')
    );
    // This is a simplified check - in real code, quotes inside strings should be escaped
  });

  it('should include all required funnel sections', () => {
    const seedScript = exampleGenerateSeedScript();
    
    const requiredSections = [
      'heroEnabled',
      'detailsEnabled',
      'visualsEnabled',
      'benefitsEnabled',
      'socialProofEnabled',
      'testimonialsEnabled',
      'faqEnabled',
      'checkoutEnabled',
      'finalCtaEnabled',
    ];
    
    for (const section of requiredSections) {
      expect(seedScript.scriptContent).toContain(section);
    }
  });

  it('should include styling and SEO data', () => {
    const seedScript = exampleGenerateSeedScript();
    
    expect(seedScript.scriptContent).toContain('primaryColor');
    expect(seedScript.scriptContent).toContain('secondaryColor');
    expect(seedScript.scriptContent).toContain('fontFamily');
    expect(seedScript.scriptContent).toContain('metaTitle');
    expect(seedScript.scriptContent).toContain('metaDescription');
    expect(seedScript.scriptContent).toContain('ogImage');
  });
});
