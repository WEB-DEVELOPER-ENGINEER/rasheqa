/**
 * Main Pipeline Orchestrator
 * 
 * Coordinates all engines to process the complete product catalog:
 * 1. Load product data from seed.ts
 * 2. Execute psychological analysis for all products
 * 3. Execute angle generation for all products
 * 4. Execute funnel design for all products
 * 5. Execute seed script generation
 * 
 * This script demonstrates the complete end-to-end flow of the
 * Advanced Funnel Intelligence System.
 */

import { ProductInput } from '../types';
import { analyzeProduct } from '../engines/psychological-analysis';
import { generateAngles } from '../engines/angle-generation';
import { designFunnel } from '../engines/funnel-architecture';
import { generateSeedScript } from '../engines/seed-script-generator';
import { processCatalog } from '../engines/catalog-processor';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Product data from seed.ts
 * This is the source of truth for all 5 products
 */
const PRODUCTS: ProductInput[] = [
  {
    slug: 'takmeem-bila-takmeem',
    nameAr: 'تكميم بلا تكميم',
    shortDescAr: 'برنامج غذائي ذكي يساعدك تنزل وزن بدون عمليات أو ألم، تحكم في الشهية ونزول صحي وآمن يناسب أسلوب حياتك.',
    longDescAr: `🔥 حل ذكي وآمن للي يبغون ينزلون وزنهم ويغيّرون أسلوب حياتهم بدون عمليات، بدون ألم، وبدون مخاطر.

البرنامج مصمم عشان يساعدك تسيطر على شهيتك، تقلل كميات الأكل، وتلتزم بالدايت بسهولة ومن غير حرمان.

✨ ليش تختار تكميم بلا تكميم؟

• نظام غذائي مدروس علميًا يخليك تحس بالشبع بسرعة
• يرفع معدل الحرق ويساعدك تستمر على نمط صحي
• يناسب حياتك اليومية بدون تعقيد أو حرمان
• بديل آمن 100% لعملية التكميم بدون مخاطر جراحية
• نتائج ملموسة من الأسبوع الأول`,
    taglineAr: 'غير جسمك… وغير حياتك، بدون عملية 💪🔥',
    priceAmount: 1000,
    compareAtPrice: 1400,
    benefitsListAr: [
      'نزول وزن تدريجي وصحي (5-8 كيلو شهريًا)',
      'بدون جراحة ولا تدخل طبي ولا مخاطر',
      'يساعد على تقليل الشهية والجوع بشكل طبيعي',
      'مناسب للرجال والنساء من جميع الأعمار',
      'سهل التطبيق مع نمط الحياة اليومي',
      'خطة غذائية مفصلة لمدة 30 يوم',
      'نصائح عملية للاستمرارية والنجاح',
      'دعم فني عبر واتساب طوال فترة البرنامج',
    ],
    whoItsForAr: 'مثالي للي جرّبوا دايتات كثيرة وما نجحت، أو اللي متخوفين من عملية التكميم ويبحثون عن بديل آمن وفعال',
    category: 'premium',
    coverImageUrl: '/images/products/takmeem-bila-takmeem.jpeg',
    previewImages: [],
    averageRating: 4.9,
    reviewCount: 2847,
  },
  {
    slug: 'al-hemya-al-solokiya',
    nameAr: 'الحمية السلوكية',
    shortDescAr: 'طريقة ذكية لتعديل عادات الأكل بدون حرمان، تساعدك تتحكم في شهيتك وتنزل وزن بشكل صحي ومستمر.',
    longDescAr: `🧠 مو دايت حرمان ولا حساب سعرات طول اليوم… هي طريقة ذكية تغيّر علاقتك مع الأكل من الأساس!

الحمية السلوكية تركّز على تعديل عاداتك اليومية، توقيت أكلك، طريقة اختيارك للأكل، وكيف تسمع لجسمك وقت الجوع والشبع.

✨ ليش الحمية السلوكية مختلفة؟

• تخليك تأكل بوعي وتشبع أسرع
• توقف الأكل العاطفي والعادات السيئة
• بدون حرمان أو قوائم ممنوعات
• تغيير حقيقي يدوم مدى الحياة
• نتائج تظهر من الأسبوع الأول`,
    taglineAr: 'غير تفكيرك بالأكل… ويتغير جسمك تلقائيًا 💪🔥',
    priceAmount: 1000,
    compareAtPrice: 1500,
    benefitsListAr: [
      'تغيّر عاداتك الغذائية مو بس وزنك',
      'بدون حرمان أو دايت قاسي أو قوائم ممنوعات',
      'تحكم أفضل في الشهية والأكل العاطفي',
      'نتائج تدوم على المدى الطويل',
      'تناسب أسلوب حياتك اليومي بسهولة',
      'تقنيات الأكل الواعي المثبتة علميًا',
      'خطة عملية لمدة 8 أسابيع',
      'استراتيجيات التعامل مع المواقف الصعبة',
    ],
    whoItsForAr: 'مثالي للي تعبوا من الرجيمات القاسية ويبغون حل واقعي يستمر معهم، وللي يعانون من الأكل العاطفي',
    category: 'premium',
    coverImageUrl: '/images/products/al-hemya-al-solokiya.jpeg',
    previewImages: [],
    averageRating: 4.8,
    reviewCount: 3156,
  },
  {
    slug: 'al-hemya-al-maiya',
    nameAr: 'الحمية المائية',
    shortDescAr: 'اكتشف الحمية المائية السهلة والفعّالة لإنقاص الوزن بسرعة وتحسين صحتك. خطط يومية، نصائح مبتكرة، ونتائج ملموسة بدون حرمان.',
    longDescAr: `💧 تجربة مختلفة تعطي جسمك فرصة يرتاح، يتنظف، ويرجع توازنه من جديد!

الحمية المائية تعتمد على شرب كميات مدروسة من الماء مع تنظيم بسيط للأكل، تساعدك تقلل الانتفاخ، تحس بخفة واضحة، وتدعم نزول الوزن بطريقة هادئة وآمنة.

✨ فوائد الحمية المائية:

• تقلل الانتفاخ واحتباس السوائل بسرعة
• تحسّن الهضم والنشاط اليومي
• تساعد على نزول وزن تدريجي وصحي
• تنظف الجسم من السموم بشكل طبيعي
• سهلة التطبيق ومناسبة للحياة اليومية`,
    taglineAr: 'اشرب صح… وجسمك يرد عليك 💧✨',
    priceAmount: 650,
    compareAtPrice: 900,
    benefitsListAr: [
      'تقلل الانتفاخ واحتباس السوائل بسرعة',
      'تساعد على نزول وزن تدريجي (3-5 كيلو أسبوعين)',
      'تحسّن الهضم والنشاط اليومي',
      'سهلة التطبيق ومناسبة للحياة اليومية',
      'تعطيك إحساس بالخفة والانتعاش',
      'تنظف الجسم من السموم طبيعيًا',
      'تحسن صحة البشرة والشعر',
      'جدول مفصل لشرب الماء حسب وزنك',
    ],
    whoItsForAr: 'مثالي للي يبغون بداية خفيفة، أو يبغون يصفّون الجسم من السموم، أو يعانون من الانتفاخ واحتباس السوائل',
    category: 'premium',
    coverImageUrl: '/images/products/al-hemya-al-maiya.jpeg',
    previewImages: [],
    averageRating: 4.8,
    reviewCount: 1923,
  },
  {
    slug: 'hemyet-al-taware',
    nameAr: 'حمية الطوارئ',
    shortDescAr: 'نظام غذائي سريع يساعدك تنزل وزن بوقت قصير، يقلل الانتفاخ، ويعيد ضبط عادات الأكل بنتائج واضحة وآمنة.',
    longDescAr: `⚡ حل سريع وفعّال للي يبغون نتيجة واضحة بزمن قصير!

سواء عندك مناسبة قريبة، سفر، أو تبغى دفعة قوية لبداية مشوار النزول في الوزن - حمية الطوارئ هي الحل المثالي.

✨ ليش حمية الطوارئ؟

• نتائج سريعة وملموسة من أول أسبوع
• تتخلص من الانتفاخ والاحتباس بسرعة
• تقلل الشهية وتعيد ترتيب عادات الأكل
• بدون حرمان قاسي أو تعب
• خطة واضحة وسهلة التطبيق`,
    taglineAr: 'لما الوقت يضغطك… الحل يكون ذكي وسريع 🔥💪',
    priceAmount: 400,
    compareAtPrice: 700,
    benefitsListAr: [
      'نزول ملحوظ بوقت قصير (3-5 كيلو أسبوع)',
      'تقليل الانتفاخ والوزن المائي بسرعة',
      'تحكم أفضل في الشهية والرغبات',
      'سهلة التطبيق وتناسب نمط الحياة',
      'مثالية للبداية أو إعادة الضبط',
      'خطة غذائية مفصلة 7-14 يوم',
      'قوائم طعام جاهزة وسهلة',
      'خطة انتقالية للحفاظ على النتائج',
    ],
    whoItsForAr: 'مثالي للي عندهم مناسبة قريبة، سفر، أو يبغون دفعة قوية لبداية مشوار النزول في الوزن، أو لإعادة ضبط الجسم',
    category: 'entry',
    coverImageUrl: '/images/products/hemyet-al-taware.jpeg',
    previewImages: [],
    averageRating: 4.8,
    reviewCount: 1567,
  },
  {
    slug: 'kutayeb-al-qurunful',
    nameAr: 'كتيب القرنفل للتنحيف',
    shortDescAr: 'اكتشف وصفات طبيعية وحيل فعّالة لحرق الدهون وتحسين الهضم والوصول لجسم رشيق بطريقة سهلة وآمنة.',
    longDescAr: `🌿 كتيب القرنفل للتنحيف – دليلك النهائي لتخسيس صحي وفعال!

اكتشف أسرار طبيعية تساعدك تحرق الدهون بسرعة، تحسن الهضم، وتنظف جسمك من السموم. وصفات سهلة، خطوات عملية، ونصائح يومية تخليك توصل لجسم رشيق بدون تعب أو حرمان.

✨ ليش كتيب القرنفل؟

• وصفات طبيعية 100% باستخدام القرنفل
• تقنيات فعّالة لحرق الدهون العنيدة
• تحسين الهضم وإزالة السموم
• طريقة آمنة وسهلة للوصول لجسم رشيق
• بدون حرمان أو إرهاق أو مواد كيميائية`,
    taglineAr: 'أسرار طبيعية لجسم رشيق 🌿✨',
    priceAmount: 500,
    compareAtPrice: 800,
    benefitsListAr: [
      '15+ وصفة طبيعية باستخدام القرنفل',
      'تقنيات فعّالة لحرق الدهون العنيدة',
      'تحسين الهضم وإزالة السموم طبيعيًا',
      'طريقة آمنة وسهلة للوصول لجسم رشيق',
      'بدون حرمان أو إرهاق أو مواد كيميائية',
      'مشروب القرنفل السحري لحرق الدهون',
      'خلطات طبيعية مع مكونات متوفرة',
      'جدول يومي سهل التطبيق',
    ],
    whoItsForAr: 'مثالي للي يبحثون عن حلول طبيعية وعشبية لخسارة الوزن، وللي يفضلون الطرق التقليدية الآمنة',
    category: 'entry',
    coverImageUrl: '/images/products/kutayeb-al-qurunful.jpeg',
    previewImages: [],
    averageRating: 4.9,
    reviewCount: 1834,
  },
];

/**
 * Main execution function
 */
async function main() {
  console.log('🚀 Advanced Funnel Intelligence System - Main Pipeline');
  console.log('=' .repeat(70));
  console.log('');

  const startTime = Date.now();

  try {
    // Step 1: Load product data
    console.log('📦 Step 1: Loading product data...');
    console.log(`   Loaded ${PRODUCTS.length} products from seed data`);
    PRODUCTS.forEach((p, i) => {
      console.log(`   ${i + 1}. ${p.nameAr} (${p.slug})`);
    });
    console.log('');

    // Step 2: Process entire catalog using catalog processor
    console.log('🔄 Step 2: Processing product catalog...');
    console.log('   This will execute:');
    console.log('   - Psychological analysis for all products');
    console.log('   - Angle generation for all products');
    console.log('   - Funnel design for all products');
    console.log('');

    const catalogResult = await processCatalog(PRODUCTS);

    console.log('✅ Catalog processing complete!');
    console.log(`   Processed ${catalogResult.products.length} products`);
    console.log('');

    // Step 3: Display summary of results
    console.log('📊 Step 3: Processing Summary');
    console.log('-'.repeat(70));
    
    for (const result of catalogResult.products) {
      console.log(`\n📦 ${result.product.nameAr}`);
      console.log(`   Slug: ${result.product.slug}`);
      console.log(`   Category: ${result.product.category}`);
      console.log(`   Price: ${result.product.priceAmount} SAR`);
      
      // Psychological profile summary
      console.log(`\n   🧠 Psychological Profile:`);
      console.log(`      Desires: ${result.psychologicalProfile.coreDesires.length}`);
      console.log(`      Fears: ${result.psychologicalProfile.coreFears.length}`);
      console.log(`      Pain Points: ${result.psychologicalProfile.explicitPainPoints.length} explicit, ${result.psychologicalProfile.latentPainPoints.length} latent`);
      console.log(`      Objections: ${result.psychologicalProfile.objections.length}`);
      console.log(`      Biases: ${result.psychologicalProfile.applicableBiases.length}`);
      
      // Angle set summary
      console.log(`\n   🎯 Marketing Angles:`);
      console.log(`      Total angles: ${result.angleSet.angles.length}`);
      console.log(`      Primary angle: ${result.angleSet.angles[0].angleName}`);
      console.log(`      Angle types: ${result.angleSet.angles.map(a => a.angleType).join(', ')}`);
      console.log(`      Cross-sell opportunities: ${result.angleSet.crossSellAngles.length}`);
      
      // Funnel architecture summary
      console.log(`\n   🏗️  Funnel Architecture:`);
      console.log(`      Funnel type: ${result.funnelArchitecture.funnelType}`);
      console.log(`      Entry platform: ${result.funnelArchitecture.entryPoint.adPlatform}`);
      console.log(`      Sections: ${result.funnelArchitecture.sectionOrder.length}`);
      console.log(`      Conversion mechanisms: ${result.funnelArchitecture.conversionMechanisms.length}`);
      console.log(`      Trust elements: ${result.funnelArchitecture.trustElements.length}`);
      console.log(`      Objection handling: ${result.funnelArchitecture.objectionHandling.length}`);
      
      if (result.funnelArchitecture.postPurchaseFlow.upsellProductSlug) {
        console.log(`      Upsell: ${result.funnelArchitecture.postPurchaseFlow.upsellProductSlug}`);
      }
      if (result.funnelArchitecture.postPurchaseFlow.downsellProductSlug) {
        console.log(`      Downsell: ${result.funnelArchitecture.postPurchaseFlow.downsellProductSlug}`);
      }
    }

    console.log('\n');
    console.log('-'.repeat(70));

    // Step 4: Generate seed script
    console.log('\n📝 Step 4: Generating seed script...');
    
    const seedScript = generateSeedScript({
      funnelArchitectures: catalogResult.products.map(r => r.funnelArchitecture),
      products: PRODUCTS,
    });

    console.log(`   Script file: ${seedScript.fileName}`);
    console.log(`   Dependencies: ${seedScript.dependencies.join(', ')}`);
    console.log(`   Script size: ${(seedScript.scriptContent.length / 1024).toFixed(2)} KB`);
    console.log('');

    // Step 5: Save seed script to file
    console.log('💾 Step 5: Saving seed script...');
    
    const outputDir = path.join(process.cwd(), 'scripts');
    const outputPath = path.join(outputDir, seedScript.fileName);
    
    // Ensure output directory exists
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    fs.writeFileSync(outputPath, seedScript.scriptContent, 'utf-8');
    console.log(`   ✅ Saved to: ${outputPath}`);
    console.log('');

    // Step 6: Display cross-sell and upsell relationships
    console.log('🔗 Step 6: Product Relationships');
    console.log('-'.repeat(70));
    
    for (const result of catalogResult.products) {
      if (result.angleSet.crossSellAngles.length > 0 || 
          result.funnelArchitecture.postPurchaseFlow.upsellProductSlug ||
          result.funnelArchitecture.postPurchaseFlow.downsellProductSlug) {
        
        console.log(`\n${result.product.nameAr}:`);
        
        if (result.funnelArchitecture.postPurchaseFlow.upsellProductSlug) {
          const upsellProduct = PRODUCTS.find(p => p.slug === result.funnelArchitecture.postPurchaseFlow.upsellProductSlug);
          console.log(`   ⬆️  Upsell to: ${upsellProduct?.nameAr || result.funnelArchitecture.postPurchaseFlow.upsellProductSlug}`);
        }
        
        if (result.funnelArchitecture.postPurchaseFlow.downsellProductSlug) {
          const downsellProduct = PRODUCTS.find(p => p.slug === result.funnelArchitecture.postPurchaseFlow.downsellProductSlug);
          console.log(`   ⬇️  Downsell to: ${downsellProduct?.nameAr || result.funnelArchitecture.postPurchaseFlow.downsellProductSlug}`);
        }
        
        if (result.angleSet.crossSellAngles.length > 0) {
          console.log(`   🔀 Cross-sell opportunities:`);
          for (const crossSell of result.angleSet.crossSellAngles) {
            const crossSellProduct = PRODUCTS.find(p => p.slug === crossSell.targetProductSlug);
            console.log(`      - ${crossSellProduct?.nameAr || crossSell.targetProductSlug}`);
          }
        }
      }
    }

    console.log('\n');
    console.log('-'.repeat(70));

    // Final summary
    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);

    console.log('\n🎉 Pipeline Execution Complete!');
    console.log('=' .repeat(70));
    console.log(`   Total products processed: ${PRODUCTS.length}`);
    console.log(`   Total funnels generated: ${catalogResult.products.length}`);
    console.log(`   Total execution time: ${duration}s`);
    console.log(`   Output file: scripts/${seedScript.fileName}`);
    console.log('');
    console.log('✅ Next steps:');
    console.log('   1. Review the generated seed script');
    console.log('   2. Run: npx ts-node scripts/seed-funnels.ts');
    console.log('   3. Verify funnels in database');
    console.log('');

  } catch (error) {
    console.error('\n❌ Pipeline execution failed!');
    console.error('Error:', error);
    
    if (error instanceof Error) {
      console.error('Message:', error.message);
      console.error('Stack:', error.stack);
    }
    
    process.exit(1);
  }
}

// Execute if run directly
if (require.main === module) {
  main();
}

export { main, PRODUCTS };
