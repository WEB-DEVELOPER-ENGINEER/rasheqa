/**
 * Product Catalog Processor
 * 
 * Orchestrates the analysis of multiple products in a catalog.
 * Ensures uniqueness across psychological profiles, angle sets, and funnel architectures.
 * Implements price-based differentiation and cross-product relationship mapping.
 */

import {
  ProductInput,
  PsychologicalProfile,
  AngleSet,
  FunnelArchitecture,
  InvalidProductDataError,
} from '../types';
import { analyzeProduct } from './psychological-analysis';
import { generateAngles } from './angle-generation';
import { designFunnel } from './funnel-architecture';

/**
 * Result of processing a single product
 */
export interface ProductAnalysisResult {
  product: ProductInput;
  psychologicalProfile: PsychologicalProfile;
  angleSet: AngleSet;
  funnelArchitecture: FunnelArchitecture;
}

/**
 * Result of processing the entire catalog
 */
export interface CatalogProcessingResult {
  products: ProductAnalysisResult[];
  crossSellMap: Map<string, string[]>; // productSlug -> array of cross-sell product slugs
  upsellMap: Map<string, string>; // productSlug -> upsell product slug
  downsellMap: Map<string, string>; // productSlug -> downsell product slug
  validationReport: {
    uniqueProfiles: boolean;
    uniqueAngleSets: boolean;
    uniqueFunnelArchitectures: boolean;
    priceDifferentiation: boolean;
    errors: string[];
    warnings: string[];
  };
}

/**
 * Main orchestrator for processing the entire product catalog
 * 
 * This function:
 * 1. Validates all products
 * 2. Analyzes each product individually
 * 3. Validates uniqueness across products
 * 4. Maps cross-product relationships
 * 5. Applies price-based differentiation
 */
export async function processCatalog(products: ProductInput[]): Promise<CatalogProcessingResult> {
  console.log(`\n🔄 Processing catalog with ${products.length} products...`);

  // Validate input
  if (!products || products.length === 0) {
    throw new InvalidProductDataError('Product catalog is empty');
  }

  const results: ProductAnalysisResult[] = [];
  const errors: string[] = [];
  const warnings: string[] = [];

  // Process each product
  for (const product of products) {
    try {
      console.log(`\n📦 Processing product: ${product.nameAr} (${product.slug})`);
      
      const result = await processProduct(product, products);
      results.push(result);
      
      console.log(`✅ Completed: ${product.nameAr}`);
    } catch (error) {
      const errorMessage = `Failed to process ${product.slug}: ${error instanceof Error ? error.message : 'Unknown error'}`;
      console.error(`❌ ${errorMessage}`);
      errors.push(errorMessage);
    }
  }

  // Validate uniqueness
  console.log('\n🔍 Validating uniqueness across products...');
  const uniqueProfiles = validateUniquePsychologicalProfiles(results, warnings);
  const uniqueAngleSets = validateUniqueAngleSets(results, warnings);
  const uniqueFunnelArchitectures = validateUniqueFunnelArchitectures(results, warnings);

  // Validate price-based differentiation
  console.log('\n💰 Validating price-based differentiation...');
  const priceDifferentiation = validatePriceBasedDifferentiation(results, warnings);

  // Map cross-product relationships
  console.log('\n🔗 Mapping cross-product relationships...');
  const crossSellMap = mapCrossSellRelationships(results);
  const { upsellMap, downsellMap } = mapUpsellDownsellRelationships(results);

  console.log('\n✅ Catalog processing complete!');

  return {
    products: results,
    crossSellMap,
    upsellMap,
    downsellMap,
    validationReport: {
      uniqueProfiles,
      uniqueAngleSets,
      uniqueFunnelArchitectures,
      priceDifferentiation,
      errors,
      warnings,
    },
  };
}

/**
 * Processes a single product through the entire pipeline
 */
export async function processProduct(
  product: ProductInput,
  allProducts: ProductInput[]
): Promise<ProductAnalysisResult> {
  // Step 1: Psychological Analysis
  console.log('  🧠 Running psychological analysis...');
  const psychologicalProfile = analyzeProduct(product);

  // Step 2: Angle Generation
  console.log('  🎯 Generating marketing angles...');
  const angleSet = generateAngles({
    psychologicalProfile,
    product,
  });

  // Step 3: Funnel Architecture Design
  console.log('  🏗️  Designing funnel architecture...');
  const primaryAngle = angleSet.angles.find(a => a.angleId === angleSet.recommendedPrimaryAngle) || angleSet.angles[0];
  const alternativeAngles = angleSet.angles.filter(a => a.angleId !== angleSet.recommendedPrimaryAngle);

  const funnelArchitecture = designFunnel({
    product,
    psychologicalProfile,
    primaryAngle,
    alternativeAngles,
    allProducts,
  });

  return {
    product,
    psychologicalProfile,
    angleSet,
    funnelArchitecture,
  };
}

/**
 * Validates that psychological profiles are unique across products
 * 
 * Uniqueness is measured by:
 * - Different core desires
 * - Different core fears
 * - Different pain points
 * - Different objections
 */
export function validateUniquePsychologicalProfiles(
  results: ProductAnalysisResult[],
  warnings: string[]
): boolean {
  if (results.length < 2) return true;

  let allUnique = true;

  for (let i = 0; i < results.length; i++) {
    for (let j = i + 1; j < results.length; j++) {
      const profile1 = results[i].psychologicalProfile;
      const profile2 = results[j].psychologicalProfile;

      const similarity = calculateProfileSimilarity(profile1, profile2);

      if (similarity > 0.7) {
        // More than 70% similar
        allUnique = false;
        warnings.push(
          `Psychological profiles for ${results[i].product.slug} and ${results[j].product.slug} are ${(similarity * 100).toFixed(0)}% similar`
        );
      }
    }
  }

  if (allUnique) {
    console.log('  ✅ All psychological profiles are unique');
  } else {
    console.log('  ⚠️  Some psychological profiles are too similar');
  }

  return allUnique;
}

/**
 * Calculates similarity between two psychological profiles (0-1)
 */
function calculateProfileSimilarity(profile1: PsychologicalProfile, profile2: PsychologicalProfile): number {
  let totalScore = 0;
  let maxScore = 0;

  // Compare core desires
  const desire1Types = new Set(profile1.coreDesires.map(d => d.type));
  const desire2Types = new Set(profile2.coreDesires.map(d => d.type));
  const desireOverlap = [...desire1Types].filter(t => desire2Types.has(t)).length;
  const desireUnion = new Set([...desire1Types, ...desire2Types]).size;
  totalScore += desireOverlap;
  maxScore += desireUnion;

  // Compare core fears
  const fear1Types = new Set(profile1.coreFears.map(f => f.type));
  const fear2Types = new Set(profile2.coreFears.map(f => f.type));
  const fearOverlap = [...fear1Types].filter(t => fear2Types.has(t)).length;
  const fearUnion = new Set([...fear1Types, ...fear2Types]).size;
  totalScore += fearOverlap;
  maxScore += fearUnion;

  // Compare explicit pain points (text similarity)
  const painOverlap = profile1.explicitPainPoints.filter(p1 =>
    profile2.explicitPainPoints.some(p2 => p1 === p2)
  ).length;
  const painUnion = new Set([...profile1.explicitPainPoints, ...profile2.explicitPainPoints]).size;
  totalScore += painOverlap;
  maxScore += painUnion;

  // Compare biases
  const bias1Types = new Set(profile1.applicableBiases.map(b => b.bias));
  const bias2Types = new Set(profile2.applicableBiases.map(b => b.bias));
  const biasOverlap = [...bias1Types].filter(t => bias2Types.has(t)).length;
  const biasUnion = new Set([...bias1Types, ...bias2Types]).size;
  totalScore += biasOverlap;
  maxScore += biasUnion;

  return maxScore > 0 ? totalScore / maxScore : 0;
}

/**
 * Validates that angle sets are unique across products
 * 
 * Uniqueness is measured by:
 * - Different angle types
 * - Different core messages
 * - Different target audiences
 */
export function validateUniqueAngleSets(
  results: ProductAnalysisResult[],
  warnings: string[]
): boolean {
  if (results.length < 2) return true;

  let allUnique = true;

  for (let i = 0; i < results.length; i++) {
    for (let j = i + 1; j < results.length; j++) {
      const angleSet1 = results[i].angleSet;
      const angleSet2 = results[j].angleSet;

      const similarity = calculateAngleSetSimilarity(angleSet1, angleSet2);

      if (similarity > 0.6) {
        // More than 60% similar
        allUnique = false;
        warnings.push(
          `Angle sets for ${results[i].product.slug} and ${results[j].product.slug} are ${(similarity * 100).toFixed(0)}% similar`
        );
      }
    }
  }

  if (allUnique) {
    console.log('  ✅ All angle sets are unique');
  } else {
    console.log('  ⚠️  Some angle sets are too similar');
  }

  return allUnique;
}

/**
 * Calculates similarity between two angle sets (0-1)
 */
function calculateAngleSetSimilarity(angleSet1: AngleSet, angleSet2: AngleSet): number {
  // Compare angle types
  const types1 = new Set(angleSet1.angles.map(a => a.angleType));
  const types2 = new Set(angleSet2.angles.map(a => a.angleType));
  const typeOverlap = [...types1].filter(t => types2.has(t)).length;
  const typeUnion = new Set([...types1, ...types2]).size;

  // Compare awareness stages
  const stages1 = new Set(angleSet1.angles.map(a => a.awarenessStage));
  const stages2 = new Set(angleSet2.angles.map(a => a.awarenessStage));
  const stageOverlap = [...stages1].filter(s => stages2.has(s)).length;
  const stageUnion = new Set([...stages1, ...stages2]).size;

  // Compare core messages (check for exact duplicates)
  const messages1 = new Set(angleSet1.angles.map(a => a.coreMessage));
  const messages2 = new Set(angleSet2.angles.map(a => a.coreMessage));
  const messageOverlap = [...messages1].filter(m => messages2.has(m)).length;
  const messageUnion = new Set([...messages1, ...messages2]).size;

  // Weighted average
  const typeSimilarity = typeUnion > 0 ? typeOverlap / typeUnion : 0;
  const stageSimilarity = stageUnion > 0 ? stageOverlap / stageUnion : 0;
  const messageSimilarity = messageUnion > 0 ? messageOverlap / messageUnion : 0;

  return (typeSimilarity * 0.3 + stageSimilarity * 0.2 + messageSimilarity * 0.5);
}

/**
 * Validates that funnel architectures are unique across products
 * 
 * Uniqueness is measured by:
 * - Different funnel types
 * - Different section content
 * - Different conversion mechanisms
 */
export function validateUniqueFunnelArchitectures(
  results: ProductAnalysisResult[],
  warnings: string[]
): boolean {
  if (results.length < 2) return true;

  let allUnique = true;

  for (let i = 0; i < results.length; i++) {
    for (let j = i + 1; j < results.length; j++) {
      const funnel1 = results[i].funnelArchitecture;
      const funnel2 = results[j].funnelArchitecture;

      const similarity = calculateFunnelSimilarity(funnel1, funnel2);

      if (similarity > 0.7) {
        // More than 70% similar
        allUnique = false;
        warnings.push(
          `Funnel architectures for ${results[i].product.slug} and ${results[j].product.slug} are ${(similarity * 100).toFixed(0)}% similar`
        );
      }
    }
  }

  if (allUnique) {
    console.log('  ✅ All funnel architectures are unique');
  } else {
    console.log('  ⚠️  Some funnel architectures are too similar');
  }

  return allUnique;
}

/**
 * Calculates similarity between two funnel architectures (0-1)
 */
function calculateFunnelSimilarity(funnel1: FunnelArchitecture, funnel2: FunnelArchitecture): number {
  let totalScore = 0;
  let maxScore = 0;

  // Compare funnel types
  if (funnel1.funnelType === funnel2.funnelType) {
    totalScore += 1;
  }
  maxScore += 1;

  // Compare hero headlines (check if they're different)
  if (funnel1.sections.hero.headline !== funnel2.sections.hero.headline) {
    totalScore += 0; // Different is good
  } else {
    totalScore += 1; // Same is bad
  }
  maxScore += 1;

  // Compare benefits count
  const benefits1Count = funnel1.sections.benefits.benefitsList.length;
  const benefits2Count = funnel2.sections.benefits.benefitsList.length;
  if (benefits1Count === benefits2Count) {
    totalScore += 0.5;
  }
  maxScore += 1;

  // Compare social proof numbers
  const social1 = funnel1.sections.socialProof.purchaseCount;
  const social2 = funnel2.sections.socialProof.purchaseCount;
  if (social1 === social2) {
    totalScore += 1; // Same numbers is bad
  }
  maxScore += 1;

  // Compare conversion mechanisms count
  const mech1Count = funnel1.conversionMechanisms.length;
  const mech2Count = funnel2.conversionMechanisms.length;
  if (mech1Count === mech2Count) {
    totalScore += 0.5;
  }
  maxScore += 1;

  return maxScore > 0 ? totalScore / maxScore : 0;
}

/**
 * Validates price-based funnel differentiation
 * 
 * Premium products should have:
 * - Higher social proof numbers
 * - More comprehensive content
 * - More trust elements
 */
export function validatePriceBasedDifferentiation(
  results: ProductAnalysisResult[],
  warnings: string[]
): boolean {
  const premiumProducts = results.filter(r => r.product.category === 'premium');
  const entryProducts = results.filter(r => r.product.category === 'entry');

  if (premiumProducts.length === 0 || entryProducts.length === 0) {
    console.log('  ⏭️  Skipping price differentiation (only one category present)');
    return true;
  }

  let allValid = true;

  // Check that premium products have higher social proof
  for (const premium of premiumProducts) {
    const premiumSocialProof = premium.funnelArchitecture.sections.socialProof.purchaseCount;

    for (const entry of entryProducts) {
      const entrySocialProof = entry.funnelArchitecture.sections.socialProof.purchaseCount;

      if (premiumSocialProof <= entrySocialProof) {
        allValid = false;
        warnings.push(
          `Premium product ${premium.product.slug} has lower or equal social proof (${premiumSocialProof}) than entry product ${entry.product.slug} (${entrySocialProof})`
        );
      }
    }
  }

  if (allValid) {
    console.log('  ✅ Price-based differentiation is valid');
  } else {
    console.log('  ⚠️  Price-based differentiation needs adjustment');
  }

  return allValid;
}

/**
 * Maps cross-sell relationships between products
 * 
 * Cross-sell products are complementary products that can be offered together.
 */
export function mapCrossSellRelationships(results: ProductAnalysisResult[]): Map<string, string[]> {
  const crossSellMap = new Map<string, string[]>();

  for (const result of results) {
    const productSlug = result.product.slug;
    const crossSells: string[] = [];

    // Get cross-sell angles from angle set
    for (const crossSellAngle of result.angleSet.crossSellAngles) {
      if (!crossSells.includes(crossSellAngle.targetProductSlug)) {
        crossSells.push(crossSellAngle.targetProductSlug);
      }
    }

    // Add products from upsell/downsell flow
    if (result.funnelArchitecture.postPurchaseFlow.upsellProductSlug) {
      const upsellSlug = result.funnelArchitecture.postPurchaseFlow.upsellProductSlug;
      if (!crossSells.includes(upsellSlug)) {
        crossSells.push(upsellSlug);
      }
    }

    if (result.funnelArchitecture.postPurchaseFlow.downsellProductSlug) {
      const downsellSlug = result.funnelArchitecture.postPurchaseFlow.downsellProductSlug;
      if (!crossSells.includes(downsellSlug)) {
        crossSells.push(downsellSlug);
      }
    }

    crossSellMap.set(productSlug, crossSells);
  }

  console.log(`  ✅ Mapped cross-sell relationships for ${crossSellMap.size} products`);

  return crossSellMap;
}

/**
 * Maps upsell and downsell relationships between products
 * 
 * Upsell: Entry → Premium (higher price, more value)
 * Downsell: Premium → Entry (lower price, alternative)
 */
export function mapUpsellDownsellRelationships(
  results: ProductAnalysisResult[]
): { upsellMap: Map<string, string>; downsellMap: Map<string, string> } {
  const upsellMap = new Map<string, string>();
  const downsellMap = new Map<string, string>();

  for (const result of results) {
    const productSlug = result.product.slug;
    const postPurchaseFlow = result.funnelArchitecture.postPurchaseFlow;

    if (postPurchaseFlow.upsellProductSlug) {
      upsellMap.set(productSlug, postPurchaseFlow.upsellProductSlug);
    }

    if (postPurchaseFlow.downsellProductSlug) {
      downsellMap.set(productSlug, postPurchaseFlow.downsellProductSlug);
    }
  }

  console.log(`  ✅ Mapped ${upsellMap.size} upsell and ${downsellMap.size} downsell relationships`);

  return { upsellMap, downsellMap };
}

/**
 * Applies price-based differentiation logic to funnel architectures
 * 
 * This function adjusts social proof numbers and other elements based on
 * product price category to ensure premium products appear more valuable.
 */
export function applyPriceBasedDifferentiation(results: ProductAnalysisResult[]): void {
  console.log('\n💰 Applying price-based differentiation...');

  const premiumProducts = results.filter(r => r.product.category === 'premium');
  const entryProducts = results.filter(r => r.product.category === 'entry');

  if (premiumProducts.length === 0 || entryProducts.length === 0) {
    console.log('  ⏭️  Skipping (only one category present)');
    return;
  }

  // Find the highest entry product social proof
  const maxEntrySocialProof = Math.max(
    ...entryProducts.map(r => r.funnelArchitecture.sections.socialProof.purchaseCount)
  );

  // Ensure all premium products have higher social proof
  for (const premium of premiumProducts) {
    const currentSocialProof = premium.funnelArchitecture.sections.socialProof.purchaseCount;

    if (currentSocialProof <= maxEntrySocialProof) {
      // Boost premium social proof to be at least 50% higher than max entry
      const newSocialProof = Math.ceil(maxEntrySocialProof * 1.5);
      premium.funnelArchitecture.sections.socialProof.purchaseCount = newSocialProof;
      premium.funnelArchitecture.sections.socialProof.verifiedBuyers = Math.ceil(newSocialProof * 0.85);

      console.log(`  ✅ Boosted ${premium.product.slug} social proof: ${currentSocialProof} → ${newSocialProof}`);
    }
  }

  console.log('  ✅ Price-based differentiation applied');
}

