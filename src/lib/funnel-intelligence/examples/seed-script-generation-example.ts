/**
 * Seed Script Generation Example
 * 
 * Demonstrates how to use the seed script generator to create
 * executable database seed scripts from funnel architectures.
 */

import {
  generateSeedScript,
  SeedGenerationInput,
  FunnelArchitecture,
  ProductInput,
} from '../index';

/**
 * Example: Generate seed script for a single product funnel
 */
export function exampleGenerateSeedScript() {
  // Sample product data
  const product: ProductInput = {
    slug: 'takmeem-bila-takmeem',
    nameAr: 'تكميم بلا تكميم',
    shortDescAr: 'برنامج غذائي ذكي يساعدك تنزل وزن بدون عمليات أو ألم',
    longDescAr: 'حل ذكي وآمن للي يبغون ينزلون وزنهم ويغيّرون أسلوب حياتهم بدون عمليات',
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
  };

  // Sample funnel architecture
  const funnel: FunnelArchitecture = {
    productSlug: 'takmeem-bila-takmeem',
    funnelSlug: 'takmeem-bila-takmeem-funnel',
    funnelType: 'long_form',
    entryPoint: {
      adPlatform: 'meta',
      adHook: 'هل تعبت من الدايتات الفاشلة؟ اكتشف الحل الذكي!',
      landingPageType: 'sales',
    },
    sections: {
      hero: {
        enabled: true,
        headline: 'غير جسمك بدون عملية تكميم',
        subheadline: 'برنامج غذائي ذكي ينزل وزنك 5-8 كيلو شهريًا بدون جراحة أو مخاطر',
        ctaText: 'احصل على البرنامج الآن',
        images: ['/images/products/takmeem-bila-takmeem.jpeg'],
        bgType: 'gradient',
        bgValue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
      productDetails: {
        enabled: true,
        headline: 'ماذا ستحصل عليه؟',
        content: 'برنامج غذائي متكامل لمدة 30 يوم مع خطة تفصيلية ونصائح عملية',
        specifications: [
          { label: 'المدة', value: '30 يوم' },
          { label: 'الصفحات', value: '120 صفحة' },
          { label: 'الحجم', value: '15 MB' },
        ],
      },
      visualStory: {
        enabled: true,
        headline: 'رحلتك نحو الرشاقة',
        visualItems: [
          {
            imageUrl: '/images/story/step1.jpg',
            caption: 'ابدأ بتحليل وضعك الحالي',
            ctaText: 'تعرف على المزيد',
          },
          {
            imageUrl: '/images/story/step2.jpg',
            caption: 'اتبع الخطة الغذائية المخصصة',
            ctaText: 'شاهد النتائج',
          },
        ],
      },
      benefits: {
        enabled: true,
        headline: 'لماذا تختار تكميم بلا تكميم؟',
        benefitsList: [
          {
            icon: 'check-circle',
            title: 'نزول وزن صحي',
            description: 'نزول تدريجي وآمن من 5-8 كيلو شهريًا',
          },
          {
            icon: 'shield',
            title: 'بدون مخاطر',
            description: 'لا جراحة ولا تدخل طبي ولا مضاعفات',
          },
          {
            icon: 'heart',
            title: 'تحكم في الشهية',
            description: 'تقليل الجوع والشهية بشكل طبيعي',
          },
        ],
      },
      socialProof: {
        enabled: true,
        purchaseCount: 2847,
        verifiedBuyers: 2500,
        showStarRating: true,
        customBadges: [
          { text: 'الأكثر مبيعاً', color: '#10b981', icon: 'star' },
          { text: 'نتائج مضمونة', color: '#3b82f6', icon: 'check' },
        ],
      },
      testimonials: {
        enabled: true,
        headline: 'ماذا يقول عملاؤنا؟',
        testimonials: [
          {
            name: 'أحمد محمد',
            avatar: '/images/testimonials/testimonial-1.jpeg',
            quote: 'نزلت 12 كيلو في شهرين بدون حرمان أو تعب. البرنامج غير حياتي!',
            rating: 5,
          },
          {
            name: 'فاطمة علي',
            avatar: '/images/testimonials/testimonial-2.jpeg',
            quote: 'أخيراً لقيت حل يناسبني. سهل وفعال ونتائجه واضحة',
            rating: 5,
          },
        ],
      },
      faq: {
        enabled: true,
        headline: 'الأسئلة الشائعة',
        faqItems: [
          {
            question: 'هل يوجد ضمان استرجاع المال؟',
            answer: 'نعم، نوفر ضمان استرجاع كامل لمدة 30 يوم إذا لم تكن راضياً عن النتائج',
          },
          {
            question: 'كم من الوقت أحتاج لرؤية النتائج؟',
            answer: 'معظم العملاء يرون نتائج واضحة من الأسبوع الأول، مع نزول تدريجي 5-8 كيلو شهريًا',
          },
          {
            question: 'هل البرنامج مناسب لجميع الأعمار؟',
            answer: 'نعم، البرنامج مصمم ليناسب الرجال والنساء من جميع الأعمار',
          },
        ],
      },
      checkout: {
        enabled: true,
        headline: 'احصل على البرنامج الآن',
        subheadline: 'املأ بياناتك وابدأ رحلتك نحو الرشاقة',
        promoCodesEnabled: true,
      },
      finalCTA: {
        enabled: true,
        headline: 'لا تفوت هذه الفرصة',
        subheadline: 'انضم لآلاف العملاء الذين غيروا حياتهم',
        buttonText: 'احصل على البرنامج الآن',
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
      {
        stage: 'checkout',
        mechanism: 'guarantee_badge',
        configuration: { text: 'ضمان 30 يوم' },
      },
    ],
    trustElements: [
      {
        type: 'guarantee',
        placement: 'faq',
        content: 'ضمان استرجاع كامل لمدة 30 يوم',
      },
      {
        type: 'social_proof',
        placement: 'hero',
        content: 'أكثر من 2847 عميل راضي',
      },
    ],
    objectionHandling: [
      {
        objection: 'السعر مرتفع',
        placementSection: 'faq',
        handlingCopy: 'نوفر ضمان استرجاع كامل، وقيمة البرنامج تفوق السعر بكثير',
      },
      {
        objection: 'هل سينجح معي؟',
        placementSection: 'testimonials',
        handlingCopy: 'آلاف العملاء حققوا نتائج مذهلة، وأنت يمكنك أيضاً',
      },
    ],
    postPurchaseFlow: {
      upsellProductSlug: 'al-hemya-al-solokiya',
      upsellOffer: 'احصل على الحمية السلوكية بخصم 50% لتحسين نتائجك',
      downsellProductSlug: 'hemyet-al-taware',
      downsellOffer: 'جرب حمية الطوارئ بسعر مخفض كبداية سريعة',
    },
    styling: {
      primaryColor: '#10b981',
      secondaryColor: '#3b82f6',
      fontFamily: 'Cairo, sans-serif',
    },
    seo: {
      metaTitle: 'تكميم بلا تكميم - برنامج تخسيس بدون عمليات | رشيقة',
      metaDescription: 'برنامج غذائي ذكي لإنقاص الوزن بدون عمليات جراحية. نزول صحي وآمن 5-8 كيلو شهريًا. بديل آمن لعملية التكميم.',
      ogImage: '/images/og/takmeem-bila-takmeem.jpg',
    },
  };

  // Generate seed script
  const input: SeedGenerationInput = {
    funnelArchitectures: [funnel],
    products: [product],
  };

  const seedScript = generateSeedScript(input);

  console.log('Generated Seed Script:');
  console.log('=====================');
  console.log(`File: ${seedScript.fileName}`);
  console.log(`Dependencies: ${seedScript.dependencies.join(', ')}`);
  console.log('\nScript Content Preview:');
  console.log(seedScript.scriptContent.substring(0, 500) + '...');

  return seedScript;
}

// Run example if executed directly
if (require.main === module) {
  exampleGenerateSeedScript();
}
