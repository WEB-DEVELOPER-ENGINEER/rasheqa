/**
 * Seed Script Generator
 * 
 * Transforms funnel architectures into executable database seed scripts.
 */

import {
  SeedGenerationInput,
  SeedScript,
  FunnelArchitecture,
  SeedScriptGenerationError,
  SchemaValidationError,
  ProductInput,
} from '../types';

/**
 * Main entry point for seed script generation
 */
export function generateSeedScript(input: SeedGenerationInput): SeedScript {
  try {
    // Validate input
    validateSeedGenerationInput(input);

    // Generate script components
    const imports = generateImports();
    const idempotencyChecks = generateIdempotencyChecks();
    const funnelCreationCode = input.funnelArchitectures
      .map(funnel => generateFunnelCreationCode(funnel, input.products))
      .join('\n\n');

    // Combine all parts
    const scriptContent = `${imports}

${idempotencyChecks}

async function seedFunnels() {
  console.log('🎨 Starting funnel seed...');

${funnelCreationCode}

  console.log('\\n🎉 Funnel seed completed!');
}

seedFunnels()
  .catch((e) => {
    console.error('❌ Funnel seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
`;

    // Format the script
    const formattedScript = formatScript(scriptContent);

    return {
      scriptContent: formattedScript,
      fileName: 'seed-funnels.ts',
      dependencies: ['@prisma/client'],
    };
  } catch (error) {
    if (error instanceof SeedScriptGenerationError || error instanceof SchemaValidationError) {
      throw error;
    }
    throw new SeedScriptGenerationError(
      `Failed to generate seed script: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Validate seed generation input
 */
function validateSeedGenerationInput(input: SeedGenerationInput): void {
  if (!input.funnelArchitectures || input.funnelArchitectures.length === 0) {
    throw new SeedScriptGenerationError('No funnel architectures provided');
  }

  if (!input.products || input.products.length === 0) {
    throw new SeedScriptGenerationError('No products provided');
  }

  // Validate each funnel has required fields
  for (const funnel of input.funnelArchitectures) {
    validateFunnelArchitecture(funnel);
  }
}

/**
 * Validate funnel architecture has all required fields
 */
function validateFunnelArchitecture(funnel: FunnelArchitecture): void {
  const missingFields: string[] = [];

  if (!funnel.productSlug) missingFields.push('productSlug');
  if (!funnel.funnelSlug) missingFields.push('funnelSlug');
  if (!funnel.sections) missingFields.push('sections');

  if (missingFields.length > 0) {
    throw new SchemaValidationError(
      `Funnel architecture missing required fields: ${missingFields.join(', ')}`,
      missingFields
    );
  }

  // Validate all required sections exist
  const requiredSections = ['hero', 'productDetails', 'benefits', 'socialProof', 'testimonials', 'faq', 'checkout', 'finalCTA'];
  const missingSections = requiredSections.filter(section => !funnel.sections[section as keyof typeof funnel.sections]);

  if (missingSections.length > 0) {
    throw new SchemaValidationError(
      `Funnel missing required sections: ${missingSections.join(', ')}`,
      missingSections
    );
  }
}

/**
 * Transform a funnel architecture into Prisma create input
 */
export function transformFunnelToSeedData(funnel: FunnelArchitecture): any {
  return {
    slug: funnel.funnelSlug,
    isActive: true,

    // Hero Section
    heroEnabled: funnel.sections.hero.enabled,
    heroHeadline: funnel.sections.hero.headline,
    heroSubheadline: funnel.sections.hero.subheadline,
    heroCtaText: funnel.sections.hero.ctaText,
    heroImages: funnel.sections.hero.images,
    heroBgType: funnel.sections.hero.bgType,
    heroBgValue: funnel.sections.hero.bgValue,

    // Checkout Section
    checkoutEnabled: funnel.sections.checkout.enabled,
    checkoutHeadline: funnel.sections.checkout.headline,
    checkoutSubheadline: funnel.sections.checkout.subheadline,
    promoCodesEnabled: funnel.sections.checkout.promoCodesEnabled,

    // Product Details Section
    detailsEnabled: funnel.sections.productDetails.enabled,
    detailsHeadline: funnel.sections.productDetails.headline,
    detailsContent: funnel.sections.productDetails.content,
    specifications: funnel.sections.productDetails.specifications,

    // Visual Storytelling Section
    visualsEnabled: funnel.sections.visualStory.enabled,
    visualsHeadline: funnel.sections.visualStory.headline,
    visualItems: funnel.sections.visualStory.visualItems,

    // Benefits Section
    benefitsEnabled: funnel.sections.benefits.enabled,
    benefitsHeadline: funnel.sections.benefits.headline,
    benefitsList: funnel.sections.benefits.benefitsList,

    // Social Proof Section
    socialProofEnabled: funnel.sections.socialProof.enabled,
    purchaseCount: funnel.sections.socialProof.purchaseCount,
    verifiedBuyers: funnel.sections.socialProof.verifiedBuyers,
    showStarRating: funnel.sections.socialProof.showStarRating,
    customBadges: funnel.sections.socialProof.customBadges,

    // Testimonials Section
    testimonialsEnabled: funnel.sections.testimonials.enabled,
    testimonialsHeadline: funnel.sections.testimonials.headline,
    testimonials: funnel.sections.testimonials.testimonials,

    // FAQ Section
    faqEnabled: funnel.sections.faq.enabled,
    faqHeadline: funnel.sections.faq.headline,
    faqItems: funnel.sections.faq.faqItems,

    // Final CTA Section
    finalCtaEnabled: funnel.sections.finalCTA.enabled,
    finalCtaHeadline: funnel.sections.finalCTA.headline,
    finalCtaSubheadline: funnel.sections.finalCTA.subheadline,
    finalCtaButtonText: funnel.sections.finalCTA.buttonText,

    // Section Order
    sectionOrder: funnel.sectionOrder,

    // Styling
    primaryColor: funnel.styling.primaryColor,
    secondaryColor: funnel.styling.secondaryColor,
    fontFamily: funnel.styling.fontFamily,

    // SEO
    metaTitle: funnel.seo.metaTitle,
    metaDescription: funnel.seo.metaDescription,
    ogImage: funnel.seo.ogImage,
  };
}

/**
 * Generate import statements for the seed script
 */
export function generateImports(): string {
  return `import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();`;
}

/**
 * Generate funnel creation code for a single funnel
 */
export function generateFunnelCreationCode(funnel: FunnelArchitecture, products: ProductInput[]): string {
  // Find the product for this funnel
  const product = products.find(p => p.slug === funnel.productSlug);
  if (!product) {
    throw new SeedScriptGenerationError(`Product not found for funnel: ${funnel.productSlug}`);
  }

  const seedData = transformFunnelToSeedData(funnel);

  // Generate the code
  return `  // Funnel for ${product.nameAr} (${funnel.productSlug})
  try {
    const product_${sanitizeVariableName(funnel.productSlug)} = await prisma.product.findUnique({
      where: { slug: '${funnel.productSlug}' },
    });

    if (!product_${sanitizeVariableName(funnel.productSlug)}) {
      console.log('⚠️  Product not found: ${funnel.productSlug}');
    } else {
      const existingFunnel_${sanitizeVariableName(funnel.funnelSlug)} = await prisma.productFunnel.findUnique({
        where: { slug: '${funnel.funnelSlug}' },
      });

      if (existingFunnel_${sanitizeVariableName(funnel.funnelSlug)}) {
        console.log('⏭️  Funnel already exists, skipping: ${product.nameAr}');
      } else {
        const funnel = await prisma.productFunnel.create({
          data: {
            productId: product_${sanitizeVariableName(funnel.productSlug)}.id,
            ${generateDataFields(seedData)}
          },
        });
        console.log('✅ Funnel created: ${product.nameAr}');
      }
    }
  } catch (error) {
    console.error('⚠️  Error with funnel: ${product.nameAr}', error);
  }`;
}

/**
 * Generate data fields for Prisma create
 */
function generateDataFields(data: any, indent: number = 3): string {
  const indentStr = '  '.repeat(indent);
  const fields: string[] = [];

  for (const [key, value] of Object.entries(data)) {
    if (value === null || value === undefined) {
      continue;
    }

    if (typeof value === 'string') {
      // Escape special characters in strings
      const escapedValue = value
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\n/g, '\\n')
        .replace(/\r/g, '\\r')
        .replace(/\t/g, '\\t');
      fields.push(`${key}: '${escapedValue}'`);
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      fields.push(`${key}: ${value}`);
    } else if (Array.isArray(value) || typeof value === 'object') {
      // Serialize as JSON
      const jsonStr = JSON.stringify(value, null, 2)
        .split('\n')
        .map((line, idx) => idx === 0 ? line : indentStr + line)
        .join('\n');
      fields.push(`${key}: ${jsonStr}`);
    }
  }

  return fields.map(field => `${indentStr}${field}`).join(',\n');
}

/**
 * Sanitize variable names for TypeScript
 */
function sanitizeVariableName(name: string): string {
  return name.replace(/[^a-zA-Z0-9_]/g, '_');
}

/**
 * Generate idempotency checks
 */
export function generateIdempotencyChecks(): string {
  return `// This script is idempotent - it can be run multiple times safely
// Existing funnels will be skipped, only new ones will be created`;
}

/**
 * Format the generated script for readability
 */
export function formatScript(code: string): string {
  // Basic formatting - ensure consistent line endings and spacing
  let formatted = code
    .replace(/\r\n/g, '\n') // Normalize line endings
    .replace(/\n{3,}/g, '\n\n') // Remove excessive blank lines
    .trim();

  // Ensure script ends with newline
  if (!formatted.endsWith('\n')) {
    formatted += '\n';
  }

  return formatted;
}
