/**
 * Psychological Analysis Engine
 * 
 * Analyzes product data to extract psychological drivers, pain points,
 * objections, and emotional triggers that inform marketing angles and
 * funnel design.
 */

import {
  ProductInput,
  PsychologicalProfile,
  CoreDesire,
  CoreFear,
  ApplicableBias,
  Objection,
  BeliefGap,
  DesireType,
  FearType,
  BiasType,
  IntensityLevel,
  SeverityLevel,
  InvalidProductDataError,
  PsychologicalAnalysisError,
} from '../types';

/**
 * Main analysis function that orchestrates all psychological analysis
 */
export function analyzeProduct(product: ProductInput): PsychologicalProfile {
  // Validate input
  validateProductInput(product);

  try {
    // Extract all psychological components
    const coreDesires = extractDesires(product);
    const coreFears = extractFears(product);
    const { explicit, latent } = identifyPainPoints(product);
    const applicableBiases = identifyBiases(product);
    const objections = identifyObjections(product);
    const beliefGaps = identifyBeliefGaps(product);

    return {
      productSlug: product.slug,
      coreDesires,
      coreFears,
      explicitPainPoints: explicit,
      latentPainPoints: latent,
      applicableBiases,
      objections,
      beliefGaps,
    };
  } catch (error) {
    throw new PsychologicalAnalysisError(
      `Failed to analyze product ${product.slug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      product.slug,
      false
    );
  }
}

/**
 * Validates product input data
 */
function validateProductInput(product: ProductInput): void {
  const missingFields: string[] = [];

  if (!product.slug) missingFields.push('slug');
  if (!product.nameAr) missingFields.push('nameAr');
  if (!product.priceAmount || product.priceAmount <= 0) missingFields.push('priceAmount');

  if (missingFields.length > 0) {
    throw new InvalidProductDataError(
      `Missing or invalid required fields: ${missingFields.join(', ')}`,
      product.slug,
      missingFields
    );
  }
}

/**
 * Extracts core desires from product descriptions
 */
export function extractDesires(product: ProductInput): CoreDesire[] {
  const desires: CoreDesire[] = [];
  const combinedText = `${product.nameAr} ${product.shortDescAr} ${product.longDescAr} ${product.taglineAr} ${product.benefitsListAr.join(' ')}`.toLowerCase();

  // Transformation desire - weight loss, body change
  if (
    combinedText.includes('تنزل وزن') ||
    combinedText.includes('نزول') ||
    combinedText.includes('تخسيس') ||
    combinedText.includes('رشيق') ||
    combinedText.includes('غير جسمك') ||
    combinedText.includes('تحول')
  ) {
    desires.push({
      type: 'transformation',
      description: 'تحول جسدي واضح وملموس - من الوزن الزائد إلى جسم رشيق وصحي',
      intensity: 'high',
    });
  }

  // Achievement desire - reaching goals, success
  if (
    combinedText.includes('نتائج') ||
    combinedText.includes('نجاح') ||
    combinedText.includes('هدف') ||
    combinedText.includes('وصول') ||
    combinedText.includes('تحقيق')
  ) {
    desires.push({
      type: 'achievement',
      description: 'تحقيق هدف إنقاص الوزن والنجاح في الوصول للجسم المثالي',
      intensity: 'high',
    });
  }

  // Status desire - looking good, confidence
  if (
    combinedText.includes('ثقة') ||
    combinedText.includes('جمال') ||
    combinedText.includes('مظهر') ||
    combinedText.includes('إطلالة') ||
    combinedText.includes('أناقة')
  ) {
    desires.push({
      type: 'status',
      description: 'تحسين المظهر والثقة بالنفس والحصول على إطلالة جذابة',
      intensity: 'medium',
    });
  }

  // Security desire - health, safety, long-term wellbeing
  if (
    combinedText.includes('صحي') ||
    combinedText.includes('صحة') ||
    combinedText.includes('آمن') ||
    combinedText.includes('بدون مخاطر') ||
    combinedText.includes('طبيعي')
  ) {
    desires.push({
      type: 'security',
      description: 'الحفاظ على الصحة والأمان من خلال طرق طبيعية وآمنة',
      intensity: 'high',
    });
  }

  // Belonging desire - fitting in, social acceptance
  if (
    combinedText.includes('مناسبة') ||
    combinedText.includes('اجتماعي') ||
    combinedText.includes('قبول') ||
    combinedText.includes('مجتمع')
  ) {
    desires.push({
      type: 'belonging',
      description: 'القبول الاجتماعي والشعور بالانتماء من خلال مظهر أفضل',
      intensity: 'medium',
    });
  }

  // Ensure we have at least one desire
  if (desires.length === 0) {
    desires.push({
      type: 'transformation',
      description: 'تحول جسدي وتحسين الصحة العامة',
      intensity: 'medium',
    });
  }

  return desires;
}

/**
 * Extracts core fears from product descriptions
 */
export function extractFears(product: ProductInput): CoreFear[] {
  const fears: CoreFear[] = [];
  const combinedText = `${product.nameAr} ${product.shortDescAr} ${product.longDescAr} ${product.taglineAr} ${product.benefitsListAr.join(' ')}`.toLowerCase();

  // Failure fear - not losing weight, failed attempts
  if (
    combinedText.includes('فشل') ||
    combinedText.includes('جرّبوا') ||
    combinedText.includes('ما نجحت') ||
    combinedText.includes('تعبوا') ||
    combinedText.includes('دايتات كثيرة')
  ) {
    fears.push({
      type: 'failure',
      description: 'الخوف من فشل محاولة أخرى لإنقاص الوزن بعد تجارب سابقة غير ناجحة',
      intensity: 'high',
    });
  }

  // Health risk fear - surgery, side effects, harm
  if (
    combinedText.includes('عملية') ||
    combinedText.includes('جراحة') ||
    combinedText.includes('مخاطر') ||
    combinedText.includes('ألم') ||
    combinedText.includes('تدخل طبي')
  ) {
    fears.push({
      type: 'health_risk',
      description: 'الخوف من المخاطر الصحية والآثار الجانبية للعمليات الجراحية أو الطرق القاسية',
      intensity: 'high',
    });
  }

  // Wasted money fear - expensive solutions that don't work
  if (
    combinedText.includes('سعر') ||
    combinedText.includes('تكلفة') ||
    combinedText.includes('مال') ||
    product.compareAtPrice
  ) {
    fears.push({
      type: 'wasted_money',
      description: 'الخوف من إنفاق المال على حلول لا تعطي نتائج حقيقية',
      intensity: 'medium',
    });
  }

  // Judgment fear - social embarrassment, body image
  if (
    combinedText.includes('حرج') ||
    combinedText.includes('نظرة') ||
    combinedText.includes('مجتمع') ||
    combinedText.includes('ثقة')
  ) {
    fears.push({
      type: 'judgment',
      description: 'الخوف من الحكم الاجتماعي والنظرة السلبية بسبب الوزن الزائد',
      intensity: 'medium',
    });
  }

  // Time loss fear - long processes, no quick results
  if (
    combinedText.includes('سريع') ||
    combinedText.includes('وقت قصير') ||
    combinedText.includes('طوارئ') ||
    combinedText.includes('أسبوع')
  ) {
    fears.push({
      type: 'time_loss',
      description: 'الخوف من إضاعة الوقت في برامج طويلة بدون نتائج واضحة',
      intensity: 'medium',
    });
  }

  // Ensure we have at least one fear
  if (fears.length === 0) {
    fears.push({
      type: 'failure',
      description: 'الخوف من عدم تحقيق النتائج المرجوة',
      intensity: 'medium',
    });
  }

  return fears;
}

/**
 * Identifies explicit and latent pain points
 */
export function identifyPainPoints(product: ProductInput): { explicit: string[]; latent: string[] } {
  const explicit: string[] = [];
  const latent: string[] = [];

  const combinedText = `${product.shortDescAr} ${product.longDescAr} ${product.benefitsListAr.join(' ')}`;

  // Explicit pain points - directly stated problems
  if (combinedText.includes('حرمان')) {
    explicit.push('المعاناة من الحرمان والجوع في الأنظمة الغذائية القاسية');
  }
  if (combinedText.includes('انتفاخ')) {
    explicit.push('الانتفاخ واحتباس السوائل في الجسم');
  }
  if (combinedText.includes('شهية')) {
    explicit.push('صعوبة التحكم في الشهية والرغبة الشديدة في الأكل');
  }
  if (combinedText.includes('عادات')) {
    explicit.push('العادات الغذائية السيئة والأكل العاطفي');
  }
  if (combinedText.includes('طاقة') || combinedText.includes('نشاط')) {
    explicit.push('انخفاض مستوى الطاقة والنشاط اليومي');
  }
  if (combinedText.includes('هضم')) {
    explicit.push('مشاكل الهضم والجهاز الهضمي');
  }

  // Latent pain points - implied but not directly stated
  latent.push('الإحباط من محاولات سابقة فاشلة لإنقاص الوزن');
  latent.push('القلق من عدم القدرة على الالتزام بنظام غذائي');
  latent.push('الخوف من استعادة الوزن بعد فقدانه');
  latent.push('الشعور بالذنب بعد تناول الطعام');
  latent.push('انخفاض الثقة بالنفس بسبب الوزن الزائد');
  latent.push('صعوبة إيجاد ملابس مناسبة ومريحة');
  latent.push('تجنب المناسبات الاجتماعية بسبب الوزن');

  // Product-specific latent pain points
  if (product.slug.includes('takmeem')) {
    latent.push('الخوف من مخاطر عملية التكميم الجراحية');
    latent.push('التكلفة العالية للعمليات الجراحية');
  }
  if (product.slug.includes('solokiya')) {
    latent.push('الشعور بفقدان السيطرة على عادات الأكل');
    latent.push('الأكل بدون وعي أو انتباه');
  }
  if (product.slug.includes('taware')) {
    latent.push('الضغط النفسي قبل المناسبات المهمة');
    latent.push('الحاجة لنتائج سريعة وملموسة');
  }

  return { explicit, latent };
}

/**
 * Identifies applicable decision-making biases
 */
export function identifyBiases(product: ProductInput): ApplicableBias[] {
  const biases: ApplicableBias[] = [];
  const combinedText = `${product.nameAr} ${product.shortDescAr} ${product.longDescAr} ${product.benefitsListAr.join(' ')}`.toLowerCase();

  // Social proof bias
  biases.push({
    bias: 'social_proof',
    application: 'عرض عدد المشترين والتقييمات العالية لإثبات أن الآخرين حققوا نتائج ناجحة',
  });

  // Scarcity bias
  if (product.compareAtPrice && product.compareAtPrice > product.priceAmount) {
    biases.push({
      bias: 'scarcity',
      application: 'التأكيد على العرض المحدود والسعر المخفض لفترة محدودة',
    });
  }

  // Loss aversion bias
  biases.push({
    bias: 'loss_aversion',
    application: 'التركيز على ما سيخسره العميل إذا لم يتصرف الآن (فرصة التغيير، الصحة، الثقة)',
  });

  // Authority bias
  if (combinedText.includes('علمي') || combinedText.includes('مثبت') || combinedText.includes('دراسة')) {
    biases.push({
      bias: 'authority',
      application: 'الاستناد إلى الأدلة العلمية والدراسات لبناء المصداقية',
    });
  }

  // Reciprocity bias
  biases.push({
    bias: 'reciprocity',
    application: 'تقديم قيمة مجانية (نصائح، معلومات) لخلق شعور بالالتزام بالمقابل',
  });

  // Commitment bias
  if (combinedText.includes('خطة') || combinedText.includes('برنامج') || combinedText.includes('جدول')) {
    biases.push({
      bias: 'commitment',
      application: 'تشجيع الالتزام بخطة واضحة ومحددة لزيادة احتمالية المتابعة',
    });
  }

  return biases;
}

/**
 * Identifies objections prospects would have
 */
export function identifyObjections(product: ProductInput): Objection[] {
  const objections: Objection[] = [];

  // Common objections for all diet products
  objections.push({
    objection: 'هل سأشعر بالجوع والحرمان؟',
    severity: 'high',
    neutralizationStrategy: 'البرنامج مصمم بدون حرمان قاسي، مع وجبات مشبعة ومتنوعة',
  });

  objections.push({
    objection: 'هل النتائج مضمونة أم مجرد وعود؟',
    severity: 'high',
    neutralizationStrategy: 'يمكنك عرض شهادات بعض عملائنا السابقين في قسم الشهادات وقصص النجاح',
  });

  objections.push({
    objection: 'هل سأستطيع الالتزام بالبرنامج مع جدولي المزدحم؟',
    severity: 'high',
    neutralizationStrategy: 'إظهار مرونة البرنامج وسهولة تطبيقه في الحياة اليومية',
  });

  objections.push({
    objection: 'هل سأستعيد الوزن بعد انتهاء البرنامج؟',
    severity: 'medium',
    neutralizationStrategy: 'شرح كيف يبني البرنامج عادات صحية مستدامة وليس حلاً مؤقتاً',
  });

  objections.push({
    objection: 'هل السعر يستحق النتائج؟',
    severity: 'medium',
    neutralizationStrategy: 'مقارنة السعر بتكلفة البدائل (عمليات، صالات رياضية، أخصائيين) وإظهار القيمة',
  });

  // Product-specific objections
  if (product.slug.includes('takmeem')) {
    objections.push({
      objection: 'كيف يمكن أن يكون فعالاً مثل عملية التكميم بدون جراحة؟',
      severity: 'high',
      neutralizationStrategy: 'شرح الآلية العلمية للبرنامج وكيف يحاكي نتائج التكميم بطريقة طبيعية',
    });
  }

  if (product.slug.includes('solokiya')) {
    objections.push({
      objection: 'هل تغيير العادات صعب ويحتاج وقت طويل؟',
      severity: 'medium',
      neutralizationStrategy: 'إظهار التقنيات البسيطة والتدريجية التي تسهل تغيير العادات',
    });
  }

  if (product.slug.includes('taware')) {
    objections.push({
      objection: 'هل النزول السريع في الوزن آمن وصحي؟',
      severity: 'high',
      neutralizationStrategy: 'التأكيد على أن البرنامج مصمم بطريقة آمنة ومدروسة طبياً',
    });
  }

  return objections;
}

/**
 * Identifies belief gaps between current and desired state
 */
export function identifyBeliefGaps(product: ProductInput): BeliefGap[] {
  const beliefGaps: BeliefGap[] = [];

  // Common belief gaps
  beliefGaps.push({
    currentBelief: 'إنقاص الوزن يتطلب حرمان شديد وجوع مستمر',
    desiredBelief: 'يمكن إنقاص الوزن بطريقة صحية ومشبعة بدون حرمان قاسي',
    bridgeStrategy: 'عرض أمثلة على وجبات شهية ومشبعة ضمن البرنامج، وشهادات من أشخاص لم يشعروا بالحرمان',
  });

  beliefGaps.push({
    currentBelief: 'جربت كل شيء ولا شيء ينفع معي',
    desiredBelief: 'هذا البرنامج مختلف ومصمم خصيصاً لمن فشلت معهم الطرق الأخرى',
    bridgeStrategy: 'شرح ما يميز هذا البرنامج عن الطرق التقليدية، وعرض قصص نجاح لأشخاص كانوا في نفس الموقف',
  });

  beliefGaps.push({
    currentBelief: 'النتائج تحتاج وقت طويل جداً',
    desiredBelief: 'يمكن رؤية نتائج ملموسة من الأسبوع الأول',
    bridgeStrategy: 'عرض جدول زمني واقعي للنتائج المتوقعة مع صور قبل وبعد',
  });

  // Product-specific belief gaps
  if (product.slug.includes('takmeem')) {
    beliefGaps.push({
      currentBelief: 'الطريقة الوحيدة الفعالة هي عملية التكميم الجراحية',
      desiredBelief: 'يمكن تحقيق نتائج مشابهة بطريقة طبيعية وآمنة بدون جراحة',
      bridgeStrategy: 'مقارنة النتائج والفوائد مع تجنب المخاطر والتكاليف العالية للجراحة',
    });
  }

  if (product.slug.includes('solokiya')) {
    beliefGaps.push({
      currentBelief: 'المشكلة في قوة الإرادة فقط',
      desiredBelief: 'المشكلة في العادات والأنماط السلوكية التي يمكن تغييرها',
      bridgeStrategy: 'شرح علم السلوك وكيف أن تغيير العادات أسهل من الاعتماد على قوة الإرادة فقط',
    });
  }

  if (product.slug.includes('maiya')) {
    beliefGaps.push({
      currentBelief: 'الماء وحده لا يكفي لإنقاص الوزن',
      desiredBelief: 'الماء عنصر أساسي وفعال في عملية حرق الدهون عند استخدامه بالطريقة الصحيحة',
      bridgeStrategy: 'عرض الأدلة العلمية على دور الماء في تسريع الأيض وتقليل الشهية',
    });
  }

  return beliefGaps;
}
