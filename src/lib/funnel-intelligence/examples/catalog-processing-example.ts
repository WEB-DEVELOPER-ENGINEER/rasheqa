/**
 * Example: Product Catalog Processing
 * 
 * This example demonstrates how to use the Product Catalog Processor
 * to analyze multiple products and generate complete funnel intelligence.
 */

import { processCatalog, ProductInput } from '../index';

// Example product catalog (from seed.ts)
const productCatalog: ProductInput[] = [
  {
    slug: 'takmeem-bila-takmeem',
    nameAr: 'تكميم بلا تكميم',
    shortDescAr: 'برنامج غذائي ذكي يساعدك تنزل وزن بدون عمليات',
    longDescAr: 'برنامج غذائي ذكي يساعدك تنزل وزن بدون عمليات أو ألم، تحكم في الشهية ونزول صحي وآمن يناسب أسلوب حياتك.',
    taglineAr: 'غير جسمك… وغير حياتك، بدون عملية 💪🔥',
    priceAmount: 1000,
    compareAtPrice: 1400,
    benefitsListAr: [
      'نزول وزن تدريجي وصحي (5-8 كيلو شهريًا)',
      'بدون جراحة ولا تدخل طبي ولا مخاطر',
      'يساعد على تقليل الشهية والجوع بشكل طبيعي',
    ],
    whoItsForAr: 'مثالي للي جرّبوا دايتات كثيرة وما نجحت',
    category: 'premium',
  },
  {
    slug: 'al-hemya-al-solokiya',
    nameAr: 'الحمية السلوكية',
    shortDescAr: 'طريقة ذكية لتعديل عادات الأكل بدون حرمان',
    longDescAr: 'طريقة ذكية لتعديل عادات الأكل بدون حرمان، تساعدك تتحكم في شهيتك وتنزل وزن بشكل صحي ومستمر.',
    taglineAr: 'غير تفكيرك بالأكل… ويتغير جسمك تلقائيًا 💪🔥',
    priceAmount: 1000,
    compareAtPrice: 1500,
    benefitsListAr: [
      'تغيّر عاداتك الغذائية مو بس وزنك',
      'بدون حرمان أو دايت قاسي أو قوائم ممنوعات',
      'تحكم أفضل في الشهية والأكل العاطفي',
    ],
    whoItsForAr: 'مثالي للي تعبوا من الرجيمات القاسية',
    category: 'premium',
  },
  {
    slug: 'hemyet-al-taware',
    nameAr: 'حمية الطوارئ',
    shortDescAr: 'نظام غذائي سريع يساعدك تنزل وزن بوقت قصير',
    longDescAr: 'نظام غذائي سريع يساعدك تنزل وزن بوقت قصير، يقلل الانتفاخ، ويعيد ضبط عادات الأكل بنتائج واضحة وآمنة.',
    taglineAr: 'لما الوقت يضغطك… الحل يكون ذكي وسريع 🔥💪',
    priceAmount: 400,
    compareAtPrice: 700,
    benefitsListAr: [
      'نزول ملحوظ بوقت قصير (3-5 كيلو أسبوع)',
      'تقليل الانتفاخ والوزن المائي بسرعة',
      'سهلة التطبيق وتناسب نمط الحياة',
    ],
    whoItsForAr: 'مثالي للي عندهم مناسبة قريبة',
    category: 'entry',
  },
];

/**
 * Main example function
 */
async function runCatalogProcessingExample() {
  console.log('🚀 Starting Product Catalog Processing Example\n');

  try {
    // Process the entire catalog
    const result = await processCatalog(productCatalog);

    console.log('\n📊 Processing Results:');
    console.log(`  - Products processed: ${result.products.length}`);
    console.log(`  - Errors: ${result.validationReport.errors.length}`);
    console.log(`  - Warnings: ${result.validationReport.warnings.length}`);

    // Display validation results
    console.log('\n✅ Validation Report:');
    console.log(`  - Unique Profiles: ${result.validationReport.uniqueProfiles ? '✓' : '✗'}`);
    console.log(`  - Unique Angle Sets: ${result.validationReport.uniqueAngleSets ? '✓' : '✗'}`);
    console.log(`  - Unique Funnel Architectures: ${result.validationReport.uniqueFunnelArchitectures ? '✓' : '✗'}`);
    console.log(`  - Price Differentiation: ${result.validationReport.priceDifferentiation ? '✓' : '✗'}`);

    // Display warnings if any
    if (result.validationReport.warnings.length > 0) {
      console.log('\n⚠️  Warnings:');
      result.validationReport.warnings.forEach(warning => {
        console.log(`  - ${warning}`);
      });
    }

    // Display cross-sell relationships
    console.log('\n🔗 Cross-Sell Relationships:');
    for (const [productSlug, crossSells] of result.crossSellMap.entries()) {
      console.log(`  ${productSlug}:`);
      crossSells.forEach(cs => console.log(`    → ${cs}`));
    }

    // Display upsell/downsell paths
    console.log('\n📈 Upsell Paths:');
    for (const [productSlug, upsellSlug] of result.upsellMap.entries()) {
      console.log(`  ${productSlug} → ${upsellSlug}`);
    }

    console.log('\n📉 Downsell Paths:');
    for (const [productSlug, downsellSlug] of result.downsellMap.entries()) {
      console.log(`  ${productSlug} → ${downsellSlug}`);
    }

    // Display sample product analysis
    console.log('\n📦 Sample Product Analysis:');
    const sampleProduct = result.products[0];
    console.log(`\nProduct: ${sampleProduct.product.nameAr}`);
    console.log(`  Psychological Profile:`);
    console.log(`    - Core Desires: ${sampleProduct.psychologicalProfile.coreDesires.length}`);
    console.log(`    - Core Fears: ${sampleProduct.psychologicalProfile.coreFears.length}`);
    console.log(`    - Objections: ${sampleProduct.psychologicalProfile.objections.length}`);
    console.log(`  Angle Set:`);
    console.log(`    - Total Angles: ${sampleProduct.angleSet.angles.length}`);
    console.log(`    - Recommended: ${sampleProduct.angleSet.recommendedPrimaryAngle}`);
    console.log(`  Funnel Architecture:`);
    console.log(`    - Type: ${sampleProduct.funnelArchitecture.funnelType}`);
    console.log(`    - Sections: ${sampleProduct.funnelArchitecture.sectionOrder.length}`);
    console.log(`    - Conversion Mechanisms: ${sampleProduct.funnelArchitecture.conversionMechanisms.length}`);
    console.log(`    - Trust Elements: ${sampleProduct.funnelArchitecture.trustElements.length}`);

    console.log('\n✅ Catalog processing complete!');

    return result;
  } catch (error) {
    console.error('\n❌ Error processing catalog:', error);
    throw error;
  }
}

// Run the example if this file is executed directly
if (require.main === module) {
  runCatalogProcessingExample()
    .then(() => {
      console.log('\n👋 Example completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Example failed:', error);
      process.exit(1);
    });
}

export { runCatalogProcessingExample };

