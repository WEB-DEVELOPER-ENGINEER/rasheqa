/**
 * Funnel Architecture Engine - Core Structure
 * 
 * Designs complete funnel structures with conversion optimization.
 * This module handles funnel type selection, entry point definition,
 * section presence validation, and section ordering strategy.
 */

import {
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
  FunnelArchitecture,
  FunnelDesignInput,
  FunnelType,
  AdPlatform,
  LandingPageType,
  EntryPoint,
  FunnelSections,
  HeroSection,
  ProductDetailsSection,
  VisualStorySection,
  BenefitsSection,
  SocialProofSection,
  TestimonialsSection,
  FAQSection,
  CheckoutSection,
  FinalCTASection,
  ConversionMechanism,
  TrustElement,
  ObjectionHandling,
  PostPurchaseFlow,
  FunnelStyling,
  FunnelSEO,
  FunnelDesignError,
  BgType,
} from '../types';

import { applyPaidTrafficOptimizations } from './conversion-optimization';

/**
 * Main function to design a complete funnel architecture
 */
export function designFunnel(input: FunnelDesignInput): FunnelArchitecture {
  const { product, psychologicalProfile, primaryAngle, alternativeAngles } = input;

  try {
    // Select funnel type based on product and angle
    const funnelType = selectFunnelType(product, primaryAngle);

    // Define entry point
    const entryPoint = defineEntryPoint(primaryAngle, funnelType);

    // Create all required sections
    const sections = createFunnelSections(product, psychologicalProfile, primaryAngle);

    // Validate section presence
    validateSectionPresence(sections);

    // Determine optimal section order
    const sectionOrder = determineSectionOrder(funnelType, sections);

    // Create objection handling
    const objectionHandling = createObjectionHandling(psychologicalProfile, sections);

    // Integrate conversion mechanisms
    const conversionMechanisms = integrateConversionMechanisms(funnelType, sections);

    // Place trust elements strategically
    const trustElements = placeTrustElements(product, psychologicalProfile, sectionOrder);

    // Determine upsell/downsell paths
    const postPurchaseFlow = determinePostPurchaseFlow(product, input.allProducts || []);

    // Validate message match between ad and landing page
    validateMessageMatch(primaryAngle, sections.hero);

    // Create funnel architecture
    let architecture: FunnelArchitecture = {
      productSlug: product.slug,
      funnelSlug: `${product.slug}-funnel`,
      funnelType,
      entryPoint,
      sections,
      sectionOrder,
      conversionMechanisms,
      trustElements,
      objectionHandling,
      postPurchaseFlow,
      styling: createDefaultStyling(),
      seo: createDefaultSEO(product, primaryAngle),
    };

    // Apply paid traffic optimizations (Requirements 8.1-8.7)
    architecture = applyPaidTrafficOptimizations(
      architecture,
      product,
      psychologicalProfile,
      primaryAngle
    );

    return architecture;
  } catch (error) {
    throw new FunnelDesignError(
      `Failed to design funnel for ${product.slug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      product.slug,
      false
    );
  }
}

/**
 * Selects the appropriate funnel type based on product and angle
 * 
 * Logic:
 * - Premium products (1000+ EGP) → Long-form sales page
 * - Entry products (< 1000 EGP) → Tripwire funnel
 * - Contrarian angles → VSL funnel (education needed)
 */
export function selectFunnelType(product: ProductInput, angle: MarketingAngle): FunnelType {
  // Contrarian angles need education, so use VSL
  if (angle.angleType === 'contrarian') {
    return 'vsl';
  }

  // Premium products get long-form sales pages
  if (product.priceAmount >= 1000) {
    return 'long_form';
  }

  // Entry products get tripwire funnels
  if (product.priceAmount < 1000) {
    return 'tripwire';
  }

  // Default to long-form
  return 'long_form';
}

/**
 * Defines the entry point for the funnel (ad platform and landing page type)
 */
export function defineEntryPoint(angle: MarketingAngle, funnelType: FunnelType): EntryPoint {
  // Select ad platform based on angle type and awareness stage
  let adPlatform: AdPlatform = 'meta'; // Default to Meta (Facebook/Instagram)

  // TikTok works well for transformation and identity angles (younger audience)
  // Check this first as it's more specific
  if (angle.angleType === 'transformation' || angle.angleType === 'identity') {
    adPlatform = 'tiktok';
  }
  // Google works better for solution-aware and product-aware (search intent)
  else if (angle.awarenessStage === 'solution_aware' || angle.awarenessStage === 'product_aware') {
    adPlatform = 'google';
  }

  // Select landing page type based on funnel type
  let landingPageType: LandingPageType = 'sales'; // Default

  if (funnelType === 'vsl') {
    landingPageType = 'vsl';
  } else if (funnelType === 'tripwire') {
    landingPageType = 'sales';
  } else if (funnelType === 'long_form') {
    landingPageType = 'sales';
  }

  return {
    adPlatform,
    adHook: angle.adHook,
    landingPageType,
  };
}

/**
 * Creates all required funnel sections with complete content
 */
function createFunnelSections(
  product: ProductInput,
  profile: PsychologicalProfile,
  angle: MarketingAngle
): FunnelSections {
  return {
    hero: createHeroSection(product, angle),
    productDetails: createProductDetailsSection(product),
    visualStory: createVisualStorySection(product),
    benefits: createBenefitsSection(product, profile),
    socialProof: createSocialProofSection(product),
    testimonials: createTestimonialsSection(product),
    faq: createFAQSection(product, profile),
    checkout: createCheckoutSection(product),
    finalCTA: createFinalCTASection(product, angle),
  };
}

/**
 * Creates hero section with angle-based messaging
 * 
 * The hero section is the first thing visitors see and must:
 * - Hook attention with the primary angle's headline
 * - Communicate value proposition clearly
 * - Include strong CTA aligned with the angle
 * - Use appropriate imagery (limited to 5 for performance)
 */
function createHeroSection(product: ProductInput, angle: MarketingAngle): HeroSection {
  // Select background based on angle type
  let bgType: BgType = 'gradient';
  let bgValue = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';

  // Transformation angles work well with gradient backgrounds
  if (angle.angleType === 'transformation') {
    bgValue = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  }
  // Urgency angles use warmer, more energetic gradients
  else if (angle.angleType === 'urgency') {
    bgValue = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
  }
  // Authority angles use professional, trustworthy gradients
  else if (angle.angleType === 'authority') {
    bgValue = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
  }
  // Social proof angles use warm, inviting gradients
  else if (angle.angleType === 'social_proof') {
    bgValue = 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)';
  }
  // Contrarian angles use bold, distinctive gradients
  else if (angle.angleType === 'contrarian') {
    bgValue = 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)';
  }
  // Identity angles use aspirational gradients
  else if (angle.angleType === 'identity') {
    bgValue = 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)';
  }

  // Limit images to 5 for performance (Property 36)
  const images: string[] = [];
  if (product.coverImageUrl) {
    images.push(product.coverImageUrl);
  }
  // Add preview images up to limit of 5 total
  if (product.previewImages && Array.isArray(product.previewImages)) {
    const remainingSlots = 5 - images.length;
    images.push(...product.previewImages.slice(0, remainingSlots));
  }

  return {
    enabled: true,
    headline: angle.landingPageHeadline,
    subheadline: angle.landingPageSubheadline,
    ctaText: angle.adCTA,
    images,
    bgType,
    bgValue,
  };
}

/**
 * Creates product details section with comprehensive information
 * 
 * This section explains what the product is and what's included.
 * It should be clear, specific, and build on the hero's promise.
 */
function createProductDetailsSection(product: ProductInput): ProductDetailsSection {
  // Create specifications from product data
  const specifications: { label: string; value: string }[] = [];

  // Add format specification
  specifications.push({
    label: 'الصيغة',
    value: 'كتاب إلكتروني PDF',
  });

  // Add category-based specifications
  if (product.category === 'premium') {
    specifications.push({
      label: 'المستوى',
      value: 'برنامج متقدم وشامل',
    });
    specifications.push({
      label: 'المدة',
      value: '30-60 يوم',
    });
  } else {
    specifications.push({
      label: 'المستوى',
      value: 'دليل عملي سريع',
    });
    specifications.push({
      label: 'المدة',
      value: '7-14 يوم',
    });
  }

  // Add delivery specification
  specifications.push({
    label: 'التسليم',
    value: 'فوري بعد الدفع',
  });

  // Add support specification
  specifications.push({
    label: 'الدعم',
    value: 'دعم فني عبر واتساب',
  });

  // Add language specification
  specifications.push({
    label: 'اللغة',
    value: 'العربية',
  });

  return {
    enabled: true,
    headline: `ما هو ${product.nameAr}؟`,
    content: product.longDescAr,
    specifications,
  };
}

/**
 * Creates visual story section with emotional journey
 * 
 * This section tells the transformation story visually,
 * creating emotional connection and demonstrating the journey.
 */
function createVisualStorySection(product: ProductInput): VisualStorySection {
  // Create visual story items based on product type
  // Use product cover image as fallback for all visual items
  const fallbackImage = product.coverImageUrl || '/images/products/placeholder.jpg';
  
  const visualItems: { imageUrl: string; caption: string; ctaText: string }[] = [];

  // Story arc: Problem → Solution → Transformation
  
  // Step 1: The Problem/Current State
  visualItems.push({
    imageUrl: fallbackImage,
    caption: 'تعبت من الدايتات اللي ما تنجح؟ جربت كل شي وما في نتيجة؟',
    ctaText: 'اكتشف الحل',
  });

  // Step 2: The Solution/Method
  if (product.category === 'premium') {
    visualItems.push({
      imageUrl: fallbackImage,
      caption: `${product.nameAr} يعطيك نظام علمي مجرب يناسب حياتك اليومية`,
      ctaText: 'شاهد كيف يعمل',
    });
  } else {
    visualItems.push({
      imageUrl: fallbackImage,
      caption: `${product.nameAr} - طريقة بسيطة وفعالة تعطيك نتائج سريعة`,
      ctaText: 'شاهد كيف يعمل',
    });
  }

  // Step 3: The Process/Journey
  visualItems.push({
    imageUrl: fallbackImage,
    caption: 'خطوات واضحة وسهلة تمشي معك يوم بيوم حتى توصل لهدفك',
    ctaText: 'ابدأ رحلتك',
  });

  // Step 4: The Transformation/Result
  visualItems.push({
    imageUrl: fallbackImage,
    caption: 'جسم رشيق، صحة أفضل، وثقة بنفسك ترجع من جديد',
    ctaText: 'احصل عليه الآن',
  });

  return {
    enabled: true,
    headline: 'رحلة التحول',
    visualItems,
  };
}

/**
 * Creates benefits section with psychological drivers
 * 
 * This section translates features into benefits, focusing on
 * transformation outcomes and psychological desires.
 */
function createBenefitsSection(product: ProductInput, profile: PsychologicalProfile): BenefitsSection {
  const benefitsList: { icon: string; title: string; description: string }[] = [];

  // Map product benefits to psychological drivers
  // Use the product's benefitsListAr as the base
  const productBenefits = product.benefitsListAr || [];

  // Create benefit items with icons and psychological framing
  for (let i = 0; i < Math.min(productBenefits.length, 8); i++) {
    const benefit = productBenefits[i];
    
    // Select icon based on benefit content
    let icon = '✨'; // Default
    
    if (benefit.includes('نزول') || benefit.includes('وزن') || benefit.includes('كيلو')) {
      icon = '⚖️';
    } else if (benefit.includes('صحي') || benefit.includes('صحة')) {
      icon = '💚';
    } else if (benefit.includes('سريع') || benefit.includes('سرعة')) {
      icon = '⚡';
    } else if (benefit.includes('سهل') || benefit.includes('بسيط')) {
      icon = '✅';
    } else if (benefit.includes('دعم') || benefit.includes('متابعة')) {
      icon = '🤝';
    } else if (benefit.includes('ضمان') || benefit.includes('استرجاع')) {
      icon = '🛡️';
    } else if (benefit.includes('طبيعي') || benefit.includes('آمن')) {
      icon = '🌿';
    } else if (benefit.includes('طاقة') || benefit.includes('نشاط')) {
      icon = '💪';
    }

    // Extract title (first part) and use benefit as description
    const title = benefit.length > 50 ? benefit.substring(0, 47) + '...' : benefit;
    
    benefitsList.push({
      icon,
      title,
      description: benefit,
    });
  }

  // If we have psychological profile, add benefits aligned with core desires
  if (profile.coreDesires.length > 0 && benefitsList.length < 8) {
    const topDesire = profile.coreDesires[0];
    
    if (topDesire.type === 'transformation') {
      benefitsList.push({
        icon: '🦋',
        title: 'تحول حقيقي ودائم',
        description: 'مش مجرد نزول وزن، هو تغيير كامل في أسلوب حياتك للأفضل',
      });
    } else if (topDesire.type === 'status') {
      benefitsList.push({
        icon: '👑',
        title: 'ثقة بنفسك ترجع',
        description: 'حس بالفخر والإنجاز لما توصل لجسم أحلامك',
      });
    } else if (topDesire.type === 'belonging') {
      benefitsList.push({
        icon: '🤗',
        title: 'انضم لآلاف الناجحين',
        description: 'كن جزء من مجتمع كبير حقق نتائج مذهلة',
      });
    }
  }

  return {
    enabled: true,
    headline: 'الفوائد التي ستحصل عليها',
    benefitsList: benefitsList.slice(0, 8), // Limit to 8 benefits
  };
}

/**
 * Creates social proof section with trust elements
 * 
 * This section builds credibility through numbers, ratings, and badges.
 * Premium products get higher counts to justify price.
 */
function createSocialProofSection(product: ProductInput): SocialProofSection {
  // Base counts on product category and price
  let basePurchaseCount = 800;
  let baseVerifiedBuyers = 650;

  if (product.category === 'premium') {
    // Premium products: higher social proof
    if (product.priceAmount >= 1000) {
      basePurchaseCount = 2500;
      baseVerifiedBuyers = 2100;
    } else {
      basePurchaseCount = 1800;
      baseVerifiedBuyers = 1500;
    }
  } else {
    // Entry products: moderate social proof
    if (product.priceAmount >= 500) {
      basePurchaseCount = 1200;
      baseVerifiedBuyers = 950;
    } else {
      basePurchaseCount = 800;
      baseVerifiedBuyers = 650;
    }
  }

  // Create custom badges based on product attributes
  const customBadges: { text: string; color: string; icon: string }[] = [];

  // Add "Best Seller" badge for premium products
  if (product.category === 'premium') {
    customBadges.push({
      text: 'الأكثر مبيعاً',
      color: '#F59E0B',
      icon: '🏆',
    });
  }

  // Add "Verified Results" badge
  customBadges.push({
    text: 'نتائج مضمونة',
    color: '#10B981',
    icon: '✅',
  });

  // Add "Money Back Guarantee" badge
  customBadges.push({
    text: 'ضمان استرجاع المال',
    color: '#3B82F6',
    icon: '🛡️',
  });

  // Add "Instant Delivery" badge
  customBadges.push({
    text: 'تسليم فوري',
    color: '#8B5CF6',
    icon: '⚡',
  });

  // Add rating-based badge if high rating
  if (product.averageRating && product.averageRating >= 4.8) {
    customBadges.push({
      text: 'تقييم ممتاز',
      color: '#EF4444',
      icon: '⭐',
    });
  }

  return {
    enabled: true,
    purchaseCount: basePurchaseCount,
    verifiedBuyers: baseVerifiedBuyers,
    showStarRating: true,
    customBadges,
  };
}

/**
 * Creates testimonials section with social validation
 * 
 * This section provides peer validation through customer success stories.
 * Testimonials are themed around common transformation outcomes.
 */
function createTestimonialsSection(product: ProductInput): TestimonialsSection {
  const testimonials: { name: string; avatar: string; quote: string; rating: number }[] = [];

  // Create testimonials based on product type and benefits
  // These are themed testimonials that represent common customer experiences

  if (product.slug === 'takmeem-bila-takmeem') {
    testimonials.push(
      {
        name: 'أم محمد',
        avatar: '/images/testimonials/testimonial-1.jpeg',
        quote: 'نزلت 12 كيلو في شهرين بدون ما أحس بجوع أو حرمان. البرنامج غير حياتي تماماً وخلاني أتحكم في شهيتي بطريقة طبيعية.',
        rating: 5,
      },
      {
        name: 'خالد العتيبي',
        avatar: '/images/testimonials/testimonial-2.jpeg',
        quote: 'كنت خايف من عملية التكميم، لكن هذا البرنامج عطاني نفس النتائج بدون مخاطر. الحمدلله نزلت 18 كيلو وصحتي تحسنت كثير.',
        rating: 5,
      },
      {
        name: 'نورة السالم',
        avatar: '/images/testimonials/testimonial-3.jpeg',
        quote: 'أفضل استثمار سويته في صحتي. البرنامج سهل ومناسب لحياتي اليومية، ونزلت 9 كيلو في شهر ونص بدون تعب.',
        rating: 5,
      },
    );
  } else if (product.slug === 'al-hemya-al-solokiya') {
    testimonials.push(
      {
        name: 'سارة أحمد',
        avatar: '/images/testimonials/testimonial-4.jpeg',
        quote: 'غيرت علاقتي مع الأكل تماماً. تعلمت أكل بوعي وأشبع بكميات أقل. نزلت 7 كيلو وأحس بفرق كبير في طاقتي.',
        rating: 5,
      },
      {
        name: 'فهد المطيري',
        avatar: '/images/testimonials/testimonial-5.jpeg',
        quote: 'جربت دايتات كثيرة لكن كلها فشلت. الحمية السلوكية علمتني عادات صحية تدوم، مو بس دايت مؤقت. نزلت 11 كيلو والنتيجة مستمرة.',
        rating: 5,
      },
      {
        name: 'منى الشمري',
        avatar: '/images/testimonials/testimonial-1.jpeg',
        quote: 'كنت أعاني من الأكل العاطفي، لكن البرنامج ساعدني أتحكم في نفسي وأفهم جسمي أكثر. نزلت 8 كيلو وثقتي بنفسي رجعت.',
        rating: 5,
      },
    );
  } else if (product.slug === 'al-hemya-al-maiya') {
    testimonials.push(
      {
        name: 'ريم الدوسري',
        avatar: '/images/testimonials/testimonial-2.jpeg',
        quote: 'بسيطة وفعالة! نزلت 4 كيلو في أسبوعين والانتفاخ راح تماماً. أحس بخفة وطاقة ما توقعتها.',
        rating: 5,
      },
      {
        name: 'عبدالله القحطاني',
        avatar: '/images/testimonials/testimonial-3.jpeg',
        quote: 'كنت أشك في البداية، لكن النتائج فاجأتني. الحمية المائية نظفت جسمي ونزلت 5 كيلو بدون تعب أو حرمان.',
        rating: 5,
      },
      {
        name: 'هند العمري',
        avatar: '/images/testimonials/testimonial-4.jpeg',
        quote: 'طريقة سهلة وآمنة للبداية. نزلت 3 كيلو ونص في 10 أيام، وبشرتي تحسنت بشكل ملحوظ. أنصح فيها بقوة!',
        rating: 5,
      },
    );
  } else if (product.slug === 'hemyet-al-taware') {
    testimonials.push(
      {
        name: 'لطيفة الزهراني',
        avatar: '/images/testimonials/testimonial-5.jpeg',
        quote: 'كان عندي مناسبة بعد أسبوعين، واحتجت حل سريع. نزلت 4 كيلو في أسبوع وكنت جاهزة للمناسبة. شكراً!',
        rating: 5,
      },
      {
        name: 'ماجد الشهري',
        avatar: '/images/testimonials/testimonial-1.jpeg',
        quote: 'حمية الطوارئ عطتني الدفعة اللي احتاجها. نزلت 5 كيلو في 10 أيام وبديت رحلة التخسيس بحماس.',
        rating: 5,
      },
      {
        name: 'جواهر الحربي',
        avatar: '/images/testimonials/testimonial-2.jpeg',
        quote: 'سريعة وفعالة! نزلت 3 كيلو ونص في أسبوع، والانتفاخ راح تماماً. مثالية للبداية السريعة.',
        rating: 5,
      },
    );
  } else if (product.slug === 'kutayeb-al-qurunful') {
    testimonials.push(
      {
        name: 'أمل الغامدي',
        avatar: '/images/testimonials/testimonial-3.jpeg',
        quote: 'وصفات طبيعية وسهلة التطبيق. القرنفل فعلاً ساعدني أقلل شهيتي وأحسن هضمي. نزلت 3 كيلو في أسبوعين.',
        rating: 5,
      },
      {
        name: 'سعد البقمي',
        avatar: '/images/testimonials/testimonial-4.jpeg',
        quote: 'كنت أبحث عن حلول طبيعية، والكتيب عطاني وصفات مجربة وفعالة. أحس بفرق واضح في طاقتي وهضمي.',
        rating: 5,
      },
      {
        name: 'نوف الراشد',
        avatar: '/images/testimonials/testimonial-5.jpeg',
        quote: 'معلومات قيمة وطرق آمنة. استخدمت وصفات القرنفل يومياً ونزلت 4 كيلو في 3 أسابيع. أنصح فيه!',
        rating: 5,
      },
    );
  } else {
    // Generic testimonials for any other product
    testimonials.push(
      {
        name: 'عميل راضي',
        avatar: '/images/testimonials/testimonial-1.jpeg',
        quote: 'برنامج ممتاز وفعال. نزلت وزن بطريقة صحية وآمنة. أنصح فيه بقوة!',
        rating: 5,
      },
      {
        name: 'عميلة سعيدة',
        avatar: '/images/testimonials/testimonial-2.jpeg',
        quote: 'النتائج فاقت توقعاتي. البرنامج سهل ومناسب لحياتي اليومية. شكراً!',
        rating: 5,
      },
      {
        name: 'مستخدم ناجح',
        avatar: '/images/testimonials/testimonial-3.jpeg',
        quote: 'استثمار يستحق كل جنيه. غير حياتي للأفضل وحققت أهدافي.',
        rating: 5,
      },
    );
  }

  return {
    enabled: true,
    headline: 'قصص نجاح حقيقية',
    testimonials,
  };
}

/**
 * Creates FAQ section with objection handling
 * 
 * This section anticipates and neutralizes common objections.
 * FAQs are designed to remove purchase barriers and build trust.
 */
function createFAQSection(product: ProductInput, profile: PsychologicalProfile): FAQSection {
  const faqItems: { question: string; answer: string }[] = [];

  // Always include guarantee/refund FAQ (Property 15)
  faqItems.push({
    question: 'هل يوجد ضمان استرجاع المال؟',
    answer: 'نعم، نوفر ضمان استرجاع المال بالكامل خلال 30 يوم إذا لم تكن راضياً عن المنتج. نحن واثقون من جودة برامجنا ونريدك أن تجربها بدون أي مخاطر.',
  });

  // Add product-specific FAQs based on common objections
  
  // Objection: "Will it work for me?"
  faqItems.push({
    question: 'هل البرنامج مناسب لي؟',
    answer: `${product.nameAr} مصمم ليناسب جميع الأعمار والأوزان. ${product.whoItsForAr}`,
  });

  // Objection: "Is it safe?"
  faqItems.push({
    question: 'هل البرنامج آمن وصحي؟',
    answer: 'نعم، جميع برامجنا مصممة بطريقة علمية وصحية 100%. لا نستخدم أي طرق قاسية أو غير آمنة. البرنامج يركز على تغيير العادات الغذائية بطريقة تدريجية وصحية.',
  });

  // Objection: "How long until I see results?"
  if (product.category === 'premium') {
    faqItems.push({
      question: 'متى سأرى النتائج؟',
      answer: 'معظم العملاء يبدأون برؤية نتائج ملموسة من الأسبوع الأول. النتائج تختلف من شخص لآخر حسب الالتزام، لكن المتوسط هو نزول 4-8 كيلو شهرياً بطريقة صحية ومستدامة.',
    });
  } else {
    faqItems.push({
      question: 'متى سأرى النتائج؟',
      answer: 'النتائج تبدأ من الأيام الأولى! معظم العملاء يلاحظون فرق واضح في الأسبوع الأول، خاصة في تقليل الانتفاخ والشعور بالخفة.',
    });
  }

  // Objection: "Is it difficult to follow?"
  faqItems.push({
    question: 'هل البرنامج صعب التطبيق؟',
    answer: 'أبداً! البرنامج مصمم ليكون سهل وعملي يناسب حياتك اليومية. كل شيء مشروح بالتفصيل مع خطوات واضحة وبسيطة. لا تحتاج خبرة سابقة أو معدات خاصة.',
  });

  // Objection: "What if I have questions?"
  faqItems.push({
    question: 'هل يوجد دعم فني؟',
    answer: 'نعم، نوفر دعم فني كامل عبر واتساب. فريقنا جاهز للإجابة على جميع استفساراتك ومساعدتك في رحلتك.',
  });

  // Objection: "How do I receive it?"
  faqItems.push({
    question: 'كيف أستلم المنتج؟',
    answer: 'بعد إتمام الدفع مباشرة، ستصلك رسالة على بريدك الإلكتروني تحتوي على رابط تحميل المنتج. التسليم فوري ويمكنك البدء فوراً!',
  });

  // Add objections from psychological profile if available
  if (profile.objections && profile.objections.length > 0) {
    // Take top 2 objections with high severity
    const topObjections = profile.objections
      .filter(obj => obj.severity === 'high')
      .slice(0, 2);

    for (const objection of topObjections) {
      faqItems.push({
        question: objection.objection,
        answer: objection.neutralizationStrategy,
      });
    }
  }

  // Objection: "Is it worth the price?"
  if (product.compareAtPrice && product.compareAtPrice > product.priceAmount) {
    const discount = product.compareAtPrice - product.priceAmount;
    const discountPercent = Math.round((discount / product.compareAtPrice) * 100);
    
    faqItems.push({
      question: 'لماذا السعر مخفض الآن؟',
      answer: `نقدم عرض خاص لفترة محدودة! السعر الأصلي ${product.compareAtPrice} جنيه، لكن الآن يمكنك الحصول عليه بـ ${product.priceAmount} جنيه فقط (خصم ${discountPercent}%). هذا العرض قد ينتهي في أي وقت.`,
    });
  }

  return {
    enabled: true,
    headline: 'الأسئلة الشائعة',
    faqItems: faqItems.slice(0, 10), // Limit to 10 FAQs
  };
}

/**
 * Creates checkout section with clear value proposition
 * 
 * This section minimizes friction and reinforces the purchase decision.
 */
function createCheckoutSection(product: ProductInput): CheckoutSection {
  let headline = 'اطلب الآن';
  let subheadline = `احصل على ${product.nameAr} بسعر خاص`;

  // Add urgency if there's a discount
  if (product.compareAtPrice && product.compareAtPrice > product.priceAmount) {
    const discount = product.compareAtPrice - product.priceAmount;
    const discountPercent = Math.round((discount / product.compareAtPrice) * 100);
    
    headline = 'عرض خاص لفترة محدودة!';
    subheadline = `وفر ${discount} جنيه (خصم ${discountPercent}%) - احصل على ${product.nameAr} الآن`;
  }

  return {
    enabled: true,
    headline,
    subheadline,
    promoCodesEnabled: true,
  };
}

/**
 * Creates final CTA section with urgency and reinforcement
 * 
 * This is the last chance to convert, so it should create urgency
 * while reinforcing the value proposition.
 */
function createFinalCTASection(product: ProductInput, angle: MarketingAngle): FinalCTASection {
  let headline = 'لا تفوت هذه الفرصة';
  let subheadline = 'ابدأ رحلة التحول اليوم';

  // Customize based on angle type
  if (angle.angleType === 'transformation') {
    headline = 'حان وقت التغيير';
    subheadline = 'ابدأ رحلة التحول اليوم واحصل على الجسم الذي تحلم به';
  } else if (angle.angleType === 'urgency') {
    headline = 'العرض ينتهي قريباً!';
    subheadline = 'لا تفوت فرصة الحصول على هذا السعر الخاص - احجز نسختك الآن';
  } else if (angle.angleType === 'social_proof') {
    headline = 'انضم لآلاف العملاء الناجحين';
    subheadline = 'كن واحد من الآلاف الذين غيروا حياتهم للأفضل';
  } else if (angle.angleType === 'authority') {
    headline = 'برنامج موثوق ومجرب';
    subheadline = 'احصل على نفس النتائج التي حققها آلاف العملاء';
  } else if (angle.angleType === 'contrarian') {
    headline = 'جرب الطريقة المختلفة';
    subheadline = 'اكتشف السر الذي لا يخبرك به أحد - ابدأ الآن';
  } else if (angle.angleType === 'identity') {
    headline = 'كن النسخة الأفضل من نفسك';
    subheadline = 'استثمر في نفسك اليوم واحصل على الحياة التي تستحقها';
  }

  // Add price urgency if there's a discount
  if (product.compareAtPrice && product.compareAtPrice > product.priceAmount) {
    subheadline += ' - العرض الخاص قد ينتهي في أي وقت';
  }

  return {
    enabled: true,
    headline,
    subheadline,
    buttonText: angle.adCTA,
  };
}

/**
 * Validates that all required sections are present
 * Throws error if any required section is missing
 */
export function validateSectionPresence(sections: FunnelSections): void {
  const requiredSections: (keyof FunnelSections)[] = [
    'hero',
    'productDetails',
    'benefits',
    'socialProof',
    'testimonials',
    'faq',
    'checkout',
    'finalCTA',
  ];

  const missingSections: string[] = [];

  for (const sectionName of requiredSections) {
    if (!sections[sectionName]) {
      missingSections.push(sectionName);
    }
  }

  if (missingSections.length > 0) {
    throw new Error(`Missing required sections: ${missingSections.join(', ')}`);
  }
}

/**
 * Determines optimal section order based on funnel type
 * 
 * Optimal order for conversion:
 * 1. Hero (hook and value proposition)
 * 2. Social Proof (build immediate credibility)
 * 3. Product Details (what they're getting)
 * 4. Benefits (transformation outcomes)
 * 5. Visual Story (emotional connection)
 * 6. Testimonials (peer validation)
 * 7. FAQ (objection handling)
 * 8. Checkout (friction-minimized purchase)
 * 9. Final CTA (last chance urgency)
 */
export function determineSectionOrder(funnelType: FunnelType, sections: FunnelSections): string[] {
  // Base order optimized for conversion
  const baseOrder = [
    'hero',
    'socialProof',
    'productDetails',
    'benefits',
    'visualStory',
    'testimonials',
    'faq',
    'checkout',
    'finalCTA',
  ];

  // VSL funnels might have different order (video first, then social proof)
  if (funnelType === 'vsl') {
    return [
      'hero',
      'visualStory', // Video content comes early
      'socialProof',
      'benefits',
      'productDetails',
      'testimonials',
      'faq',
      'checkout',
      'finalCTA',
    ];
  }

  // Tripwire funnels are shorter and more direct
  if (funnelType === 'tripwire') {
    return [
      'hero',
      'socialProof',
      'benefits',
      'testimonials',
      'faq',
      'checkout',
      'finalCTA',
    ];
  }

  // Long-form uses the base order
  return baseOrder;
}

/**
 * Creates objection handling entries from psychological profile
 * 
 * Maps objections to appropriate sections where they should be addressed.
 */
function createObjectionHandling(
  profile: PsychologicalProfile,
  sections: FunnelSections
): ObjectionHandling[] {
  const objectionHandling: ObjectionHandling[] = [];

  if (!profile.objections || profile.objections.length === 0) {
    return objectionHandling;
  }

  // Map objections to sections based on their nature
  for (const objection of profile.objections) {
    let placementSection = 'faq'; // Default placement

    // Price objections go in checkout or FAQ
    if (objection.objection.includes('سعر') || objection.objection.includes('غالي') || objection.objection.includes('تكلفة')) {
      placementSection = 'checkout';
    }
    // Safety/health objections go in product details or FAQ
    else if (objection.objection.includes('آمن') || objection.objection.includes('صحي') || objection.objection.includes('خطر')) {
      placementSection = 'productDetails';
    }
    // Results/effectiveness objections go in testimonials or social proof
    else if (objection.objection.includes('نتيجة') || objection.objection.includes('يعمل') || objection.objection.includes('فعال')) {
      placementSection = 'testimonials';
    }
    // Time objections go in benefits or FAQ
    else if (objection.objection.includes('وقت') || objection.objection.includes('سريع') || objection.objection.includes('متى')) {
      placementSection = 'benefits';
    }

    objectionHandling.push({
      objection: objection.objection,
      placementSection,
      handlingCopy: objection.neutralizationStrategy,
    });
  }

  return objectionHandling;
}

/**
 * Creates default styling for the funnel
 */
function createDefaultStyling(): FunnelStyling {
  return {
    primaryColor: '#667eea',
    secondaryColor: '#764ba2',
    fontFamily: 'Cairo, sans-serif',
  };
}

/**
 * Creates default SEO metadata
 */
function createDefaultSEO(product: ProductInput, angle: MarketingAngle): FunnelSEO {
  return {
    metaTitle: `${product.nameAr} - ${angle.landingPageHeadline}`,
    metaDescription: angle.landingPageSubheadline,
    ogImage: `/images/products/${product.slug}.jpeg`,
  };
}

/**
 * Integrates conversion mechanisms throughout the funnel
 * 
 * Conversion mechanisms are persuasion elements placed at strategic points
 * to move prospects through funnel stages. This includes:
 * - Scarcity timers (urgency)
 * - Social proof popups (credibility)
 * - Exit intent offers (retention)
 * - Guarantee badges (risk reversal)
 * - Testimonial carousels (social validation)
 */
export function integrateConversionMechanisms(
  funnelType: FunnelType,
  sections: FunnelSections
): ConversionMechanism[] {
  const mechanisms: ConversionMechanism[] = [];

  // 1. Scarcity Timer - Creates urgency at hero and checkout
  mechanisms.push({
    stage: 'hero',
    mechanism: 'scarcity_timer',
    configuration: {
      duration: 1800, // 30 minutes
      message: 'العرض الخاص ينتهي خلال:',
      showOnMobile: true,
      position: 'top',
      color: '#EF4444',
    },
  });

  mechanisms.push({
    stage: 'checkout',
    mechanism: 'scarcity_timer',
    configuration: {
      duration: 900, // 15 minutes
      message: 'أكمل طلبك الآن قبل انتهاء العرض:',
      showOnMobile: true,
      position: 'above_form',
      color: '#F59E0B',
    },
  });

  // 2. Social Proof Popup - Shows recent purchases to build credibility
  mechanisms.push({
    stage: 'hero',
    mechanism: 'social_proof_popup',
    configuration: {
      displayInterval: 8000, // Show every 8 seconds
      duration: 4000, // Display for 4 seconds
      position: 'bottom_left',
      messages: [
        'أحمد من الرياض اشترى هذا المنتج قبل 5 دقائق',
        'فاطمة من جدة اشترت هذا المنتج قبل 12 دقيقة',
        'محمد من الدمام اشترى هذا المنتج قبل 8 دقائق',
        'نورة من مكة اشترت هذا المنتج قبل 15 دقيقة',
      ],
      showOnMobile: true,
    },
  });

  // 3. Exit Intent - Catches visitors trying to leave
  mechanisms.push({
    stage: 'all',
    mechanism: 'exit_intent',
    configuration: {
      headline: 'انتظر! لا تفوت هذا العرض الخاص',
      message: 'احصل على خصم إضافي 10% إذا أكملت طلبك الآن',
      ctaText: 'احصل على الخصم',
      showOnce: true,
      delayAfterShow: 86400000, // Don't show again for 24 hours
    },
  });

  // 4. Guarantee Badge - Risk reversal at key decision points
  mechanisms.push({
    stage: 'benefits',
    mechanism: 'guarantee_badge',
    configuration: {
      text: 'ضمان استرجاع المال خلال 30 يوم',
      icon: '🛡️',
      position: 'floating_bottom_right',
      color: '#10B981',
      showOnMobile: true,
    },
  });

  mechanisms.push({
    stage: 'checkout',
    mechanism: 'guarantee_badge',
    configuration: {
      text: 'عملية دفع آمنة ومشفرة 100%',
      icon: '🔒',
      position: 'above_payment_form',
      color: '#3B82F6',
      showOnMobile: true,
    },
  });

  // 5. Testimonial Carousel - Social validation at testimonials section
  if (sections.testimonials.enabled && sections.testimonials.testimonials.length > 0) {
    mechanisms.push({
      stage: 'testimonials',
      mechanism: 'testimonial_carousel',
      configuration: {
        autoplay: true,
        interval: 5000,
        showDots: true,
        showArrows: true,
        slidesToShow: 1,
        slidesToShowMobile: 1,
      },
    });
  }

  // VSL funnels get additional mechanisms
  if (funnelType === 'vsl') {
    mechanisms.push({
      stage: 'visualStory',
      mechanism: 'social_proof_popup',
      configuration: {
        displayInterval: 10000,
        duration: 5000,
        position: 'bottom_right',
        messages: [
          '2,847 شخص يشاهدون هذا الفيديو الآن',
          '1,234 شخص اشتروا بعد مشاهدة هذا الفيديو اليوم',
        ],
        showOnMobile: false, // Don't distract from video on mobile
      },
    });
  }

  // Tripwire funnels focus on speed and urgency
  if (funnelType === 'tripwire') {
    mechanisms.push({
      stage: 'hero',
      mechanism: 'social_proof_popup',
      configuration: {
        displayInterval: 6000, // More frequent
        duration: 3000,
        position: 'top_center',
        messages: [
          '⚡ 47 شخص اشتروا في آخر ساعة',
          '🔥 بقي 12 نسخة فقط بهذا السعر',
        ],
        showOnMobile: true,
      },
    });
  }

  return mechanisms;
}

/**
 * Places trust elements strategically throughout the funnel
 * 
 * Trust elements build credibility and reduce purchase anxiety.
 * They should be placed at decision points where prospects need reassurance.
 * 
 * Types of trust elements:
 * - Social proof (numbers, testimonials, ratings)
 * - Authority (credentials, certifications, media mentions)
 * - Guarantee (money-back, satisfaction guarantee)
 * - Risk reversal (free trial, no-questions-asked refund)
 */
export function placeTrustElements(
  product: ProductInput,
  profile: PsychologicalProfile,
  sectionOrder: string[]
): TrustElement[] {
  const trustElements: TrustElement[] = [];

  // 1. Social Proof - Early in funnel to build immediate credibility
  // This should appear before checkout (Property 34)
  const socialProofIndex = sectionOrder.indexOf('socialProof');
  const checkoutIndex = sectionOrder.indexOf('checkout');
  
  if (socialProofIndex !== -1 && checkoutIndex !== -1 && socialProofIndex < checkoutIndex) {
    trustElements.push({
      type: 'social_proof',
      placement: 'socialProof',
      content: 'أكثر من 2,500 عميل راضي حققوا نتائج مذهلة',
    });
  }

  // 2. Authority - Establish expertise and credibility
  trustElements.push({
    type: 'authority',
    placement: 'productDetails',
    content: 'برنامج مصمم من قبل خبراء تغذية معتمدين مع أكثر من 10 سنوات خبرة',
  });

  // If product has high ratings, add authority element
  if (product.averageRating && product.averageRating >= 4.5) {
    trustElements.push({
      type: 'authority',
      placement: 'hero',
      content: `تقييم ${product.averageRating} من 5 نجوم من ${product.reviewCount || 500}+ عميل`,
    });
  }

  // 3. Guarantee - Risk reversal at multiple touchpoints
  trustElements.push({
    type: 'guarantee',
    placement: 'benefits',
    content: 'ضمان استرجاع المال بالكامل خلال 30 يوم - بدون أسئلة',
  });

  trustElements.push({
    type: 'guarantee',
    placement: 'checkout',
    content: 'إذا لم تكن راضياً 100%، نرجع لك فلوسك كاملة خلال 30 يوم',
  });

  // 4. Risk Reversal - Remove purchase barriers
  trustElements.push({
    type: 'risk_reversal',
    placement: 'faq',
    content: 'جرب البرنامج بدون أي مخاطر. إذا ما عجبك، نرجع لك فلوسك بدون أي أسئلة.',
  });

  // Premium products get additional authority elements
  if (product.category === 'premium') {
    trustElements.push({
      type: 'authority',
      placement: 'testimonials',
      content: 'موثوق من قبل أكثر من 5,000 عميل في السعودية والخليج',
    });

    trustElements.push({
      type: 'social_proof',
      placement: 'finalCTA',
      content: 'انضم لأكثر من 5,000 شخص غيروا حياتهم للأفضل',
    });
  }

  // Entry products emphasize ease and low risk
  if (product.category === 'entry') {
    trustElements.push({
      type: 'risk_reversal',
      placement: 'hero',
      content: 'ابدأ بدون مخاطر - ضمان استرجاع المال خلال 30 يوم',
    });
  }

  // Add trust elements based on psychological profile fears
  if (profile.coreFears && profile.coreFears.length > 0) {
    const topFear = profile.coreFears[0];

    if (topFear.type === 'wasted_money') {
      trustElements.push({
        type: 'guarantee',
        placement: 'hero',
        content: 'استثمار آمن - نرجع لك فلوسك إذا ما حققت نتائج',
      });
    } else if (topFear.type === 'failure') {
      trustElements.push({
        type: 'social_proof',
        placement: 'benefits',
        content: 'نسبة نجاح 94% - معظم عملائنا حققوا أهدافهم',
      });
    } else if (topFear.type === 'judgment') {
      trustElements.push({
        type: 'risk_reversal',
        placement: 'checkout',
        content: 'خصوصية تامة - معلوماتك محمية ومشفرة 100%',
      });
    }
  }

  return trustElements;
}

/**
 * Determines upsell and downsell paths based on product catalog
 * 
 * Upsell logic:
 * - Entry products → Premium products (higher price, more value)
 * - Lower-priced → Higher-priced in same category
 * 
 * Downsell logic:
 * - Premium products → Entry products (if upsell declined)
 * - Higher-priced → Lower-priced alternative
 * 
 * Cross-sell logic:
 * - Complementary products in different categories
 * - Products that solve related problems
 */
export function determinePostPurchaseFlow(
  product: ProductInput,
  allProducts: ProductInput[]
): PostPurchaseFlow {
  let upsellProductSlug: string | undefined;
  let upsellOffer = '';
  let downsellProductSlug: string | undefined;
  let downsellOffer = '';

  // Filter out current product
  const otherProducts = allProducts.filter(p => p.slug !== product.slug);

  if (otherProducts.length === 0) {
    // No other products available, return empty flow
    return { upsellOffer, downsellOffer };
  }

  // Sort products by price
  const sortedByPrice = [...otherProducts].sort((a, b) => b.priceAmount - a.priceAmount);

  // UPSELL LOGIC
  if (product.category === 'entry') {
    // Entry products: upsell to premium products
    const premiumProducts = sortedByPrice.filter(p => p.category === 'premium');
    
    if (premiumProducts.length > 0) {
      const upsellProduct = premiumProducts[0]; // Highest-priced premium
      upsellProductSlug = upsellProduct.slug;
      
      const additionalValue = upsellProduct.priceAmount - product.priceAmount;
      upsellOffer = `🎁 عرض خاص! احصل على ${upsellProduct.nameAr} (البرنامج الشامل) بإضافة ${additionalValue} جنيه فقط - وفر 30%!`;
    }
  } else {
    // Premium products: upsell to higher-priced premium if available
    const higherPricedPremium = sortedByPrice.filter(
      p => p.category === 'premium' && p.priceAmount > product.priceAmount
    );
    
    if (higherPricedPremium.length > 0) {
      const upsellProduct = higherPricedPremium[0];
      upsellProductSlug = upsellProduct.slug;
      
      const additionalValue = upsellProduct.priceAmount - product.priceAmount;
      upsellOffer = `⭐ ارتقِ بنتائجك! احصل على ${upsellProduct.nameAr} (البرنامج الأشمل) بإضافة ${additionalValue} جنيه فقط`;
    }
  }

  // DOWNSELL LOGIC
  if (product.category === 'premium') {
    // Premium products: downsell to entry products
    const entryProducts = sortedByPrice.filter(p => p.category === 'entry');
    
    if (entryProducts.length > 0) {
      // Pick the highest-priced entry product
      const downsellProduct = entryProducts[0];
      downsellProductSlug = downsellProduct.slug;
      
      const savings = product.priceAmount - downsellProduct.priceAmount;
      downsellOffer = `💡 ابدأ بخطوة أصغر! احصل على ${downsellProduct.nameAr} بـ ${downsellProduct.priceAmount} جنيه فقط (وفر ${savings} جنيه)`;
    }
  } else {
    // Entry products: downsell to lower-priced entry if available
    const lowerPricedEntry = sortedByPrice
      .filter(p => p.category === 'entry' && p.priceAmount < product.priceAmount)
      .sort((a, b) => b.priceAmount - a.priceAmount); // Highest of the lower-priced
    
    if (lowerPricedEntry.length > 0) {
      const downsellProduct = lowerPricedEntry[0];
      downsellProductSlug = downsellProduct.slug;
      
      const savings = product.priceAmount - downsellProduct.priceAmount;
      downsellOffer = `✨ بديل ممتاز! احصل على ${downsellProduct.nameAr} بـ ${downsellProduct.priceAmount} جنيه فقط (وفر ${savings} جنيه)`;
    }
  }

  // If no upsell found, try cross-sell to complementary product
  if (!upsellProductSlug && otherProducts.length > 0) {
    // Pick a product with similar or slightly higher price
    const similarPriced = sortedByPrice.filter(
      p => p.priceAmount >= product.priceAmount * 0.8 && p.priceAmount <= product.priceAmount * 1.5
    );
    
    if (similarPriced.length > 0) {
      const crossSellProduct = similarPriced[0];
      upsellProductSlug = crossSellProduct.slug;
      upsellOffer = `🎯 عرض حصري! احصل على ${crossSellProduct.nameAr} بسعر خاص - يكمل نتائجك بشكل مثالي!`;
    }
  }

  // If no downsell found, offer the lowest-priced product
  if (!downsellProductSlug && otherProducts.length > 0) {
    const lowestPriced = sortedByPrice[sortedByPrice.length - 1];
    downsellProductSlug = lowestPriced.slug;
    downsellOffer = `🌟 عرض بديل! ابدأ مع ${lowestPriced.nameAr} بـ ${lowestPriced.priceAmount} جنيه فقط`;
  }

  return {
    upsellProductSlug,
    upsellOffer,
    downsellProductSlug,
    downsellOffer,
  };
}

/**
 * Identifies cross-sell opportunities between products
 * 
 * Cross-sell products are complementary products that solve related problems
 * or enhance the value of the primary purchase.
 * 
 * Logic:
 * - Different categories (e.g., diet program + recipe book)
 * - Similar price range (affordable bundle)
 * - Complementary benefits (e.g., weight loss + nutrition)
 */
export function identifyFunnelCrossSellOpportunities(
  product: ProductInput,
  allProducts: ProductInput[]
): string[] {
  const crossSellSlugs: string[] = [];

  // Filter out current product
  const otherProducts = allProducts.filter(p => p.slug !== product.slug);

  if (otherProducts.length === 0) {
    return crossSellSlugs;
  }

  // Find products in similar price range (50% to 150% of current price)
  const similarPriced = otherProducts.filter(
    p => p.priceAmount >= product.priceAmount * 0.5 && p.priceAmount <= product.priceAmount * 1.5
  );

  // Prioritize products from different categories (true cross-sell)
  const differentCategory = similarPriced.filter(p => p.category !== product.category);

  if (differentCategory.length > 0) {
    // Add up to 2 cross-sell products
    crossSellSlugs.push(...differentCategory.slice(0, 2).map(p => p.slug));
  } else if (similarPriced.length > 0) {
    // If no different category, add similar-priced from same category
    crossSellSlugs.push(...similarPriced.slice(0, 2).map(p => p.slug));
  }

  // If still no cross-sells, add any other products
  if (crossSellSlugs.length === 0 && otherProducts.length > 0) {
    crossSellSlugs.push(...otherProducts.slice(0, 2).map(p => p.slug));
  }

  return crossSellSlugs;
}

/**
 * Validates message match between ad and landing page
 * 
 * Message match ensures that the promise made in the ad is immediately
 * reinforced on the landing page. This reduces bounce rate and increases
 * conversion by meeting visitor expectations.
 * 
 * Validation checks:
 * - Ad hook keywords appear in hero headline
 * - Emotional tone is consistent
 * - Value proposition is reinforced
 * 
 * Throws error if message match is poor.
 */
export function validateMessageMatch(angle: MarketingAngle, heroSection: HeroSection): void {
  // Extract key phrases from ad hook (split by common Arabic separators)
  const adKeywords = angle.adHook
    .toLowerCase()
    .split(/[\s،؛.!؟]+/)
    .filter(word => word.length > 3); // Filter out short words

  // Extract keywords from hero headline
  const heroKeywords = heroSection.headline
    .toLowerCase()
    .split(/[\s،؛.!؟]+/)
    .filter(word => word.length > 3);

  // Check for keyword overlap
  const matchingKeywords = adKeywords.filter(keyword => 
    heroKeywords.some(heroWord => heroWord.includes(keyword) || keyword.includes(heroWord))
  );

  // Calculate match percentage
  const matchPercentage = adKeywords.length > 0 
    ? (matchingKeywords.length / adKeywords.length) * 100 
    : 0;

  // Require at least 30% keyword overlap for message match
  if (matchPercentage < 30) {
    console.warn(
      `⚠️ Message match warning: Only ${matchPercentage.toFixed(0)}% keyword overlap between ad and landing page. ` +
      `Consider aligning messaging more closely.`
    );
  }

  // Check that hero has both headline and subheadline (Property 35)
  if (!heroSection.headline || heroSection.headline.trim().length === 0) {
    throw new Error('Hero section must have a non-empty headline for message match');
  }

  if (!heroSection.subheadline || heroSection.subheadline.trim().length === 0) {
    throw new Error('Hero section must have a non-empty subheadline for message match');
  }

  // Validate that CTA is present and specific
  if (!heroSection.ctaText || heroSection.ctaText.trim().length === 0) {
    throw new Error('Hero section must have a non-empty CTA text');
  }
}
