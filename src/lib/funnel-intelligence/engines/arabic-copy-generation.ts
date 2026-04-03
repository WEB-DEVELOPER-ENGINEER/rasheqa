/**
 * Arabic Copy Generation System
 * 
 * Generates natural, fluent Arabic copy for funnel sections with
 * psychological triggers, value propositions, and conversion optimization.
 */

import {
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
  AngleType,
  CoreDesire,
  CoreFear,
  Objection,
} from '../types';

// ============================================================================
// Type Definitions
// ============================================================================

export interface HeadlineCopyInput {
  product: ProductInput;
  angle: MarketingAngle;
  psychologicalTrigger: string;
}

export interface SubheadlineCopyInput {
  product: ProductInput;
  angle: MarketingAngle;
  valueProposition: string;
}

export interface BodyCopyInput {
  product: ProductInput;
  profile: PsychologicalProfile;
  angle: MarketingAngle;
  minLength?: number;
}

export interface CTACopyInput {
  funnelStage: 'hero' | 'checkout' | 'final' | 'ad';
  angle: MarketingAngle;
  urgencyLevel: 'high' | 'medium' | 'low';
}

export interface AdHookInput {
  angleType: AngleType;
  product: ProductInput;
  primaryDesire: CoreDesire;
  primaryFear: CoreFear;
}

export interface ObjectionCopyInput {
  objection: Objection;
  product: ProductInput;
}

export interface SocialProofCopyInput {
  product: ProductInput;
  testimonialType: 'transformation' | 'satisfaction' | 'speed' | 'ease';
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Checks if text contains placeholder patterns
 */
export function containsPlaceholders(text: string): boolean {
  const placeholderPatterns = [
    /\{\{/,
    /\}\}/,
    /\[.*?\]/,
    /<.*?>/,
    /\$\{/,
  ];
  
  return placeholderPatterns.some(pattern => pattern.test(text));
}

/**
 * Validates Arabic language compliance (Unicode range U+0600 to U+06FF)
 * Requirements: 7.7
 */
export function validateArabicContent(text: string): boolean {
  const arabicRegex = /[\u0600-\u06FF]/;
  return arabicRegex.test(text);
}

/**
 * Counts Arabic characters in text
 */
export function countArabicCharacters(text: string): number {
  const arabicMatches = text.match(/[\u0600-\u06FF]/g);
  return arabicMatches ? arabicMatches.length : 0;
}

// ============================================================================
// Headline Generation Functions
// ============================================================================

/**
 * Generates a headline with psychological triggers
 * Requirements: 7.1 - No placeholders, specific content
 */
export function generateHeadline(input: HeadlineCopyInput): string {
  const { product, angle, psychologicalTrigger } = input;
  
  let headline = '';
  
  switch (angle.angleType) {
    case 'transformation':
      headline = generateTransformationHeadline(product, angle, psychologicalTrigger);
      break;
    case 'contrarian':
      headline = generateContrarianHeadline(product, angle, psychologicalTrigger);
      break;
    case 'urgency':
      headline = generateUrgencyHeadline(product, angle, psychologicalTrigger);
      break;
    case 'social_proof':
      headline = generateSocialProofHeadline(product, angle, psychologicalTrigger);
      break;
    case 'authority':
      headline = generateAuthorityHeadline(product, angle, psychologicalTrigger);
      break;
    case 'identity':
      headline = generateIdentityHeadline(product, angle, psychologicalTrigger);
      break;
    default:
      headline = angle.landingPageHeadline;
  }
  
  if (containsPlaceholders(headline)) {
    throw new Error(`Headline contains placeholders: ${headline}`);
  }
  
  if (!validateArabicContent(headline)) {
    throw new Error(`Headline must contain Arabic characters: ${headline}`);
  }
  
  return headline;
}

function generateTransformationHeadline(product: ProductInput, angle: MarketingAngle, trigger: string): string {
  const timeframe = product.slug.includes('taware') ? 'أيام' : product.slug.includes('qurunful') ? 'أسابيع' : 'أسابيع قليلة';
  return `حوّل جسمك في ${timeframe} - ${product.nameAr} يحقق لك ${trigger}`;
}

function generateContrarianHeadline(product: ProductInput, angle: MarketingAngle, trigger: string): string {
  if (product.slug.includes('takmeem')) {
    return `لماذا عملية التكميم ليست الحل الأمثل؟ ${product.nameAr} يقدم البديل الآمن`;
  } else if (product.slug.includes('solokiya')) {
    return `المشكلة ليست في قوة إرادتك - ${product.nameAr} يكشف السبب الحقيقي`;
  } else if (product.slug.includes('maiya')) {
    return `العنصر الذي تتجاهله كل برامج التخسيس - ${product.nameAr} يكشف السر`;
  }
  return `${product.nameAr}: الحقيقة التي لا يخبرك بها أحد عن ${trigger}`;
}

function generateUrgencyHeadline(product: ProductInput, angle: MarketingAngle, trigger: string): string {
  const timeframe = product.slug.includes('taware') ? 'أسبوع واحد' : 'شهر واحد';
  return `${timeframe} فقط لتحقيق ${trigger} - ${product.nameAr} للنتائج السريعة`;
}

function generateSocialProofHeadline(product: ProductInput, angle: MarketingAngle, trigger: string): string {
  const count = product.category === 'premium' ? 'آلاف' : 'مئات';
  return `${count} شخص حققوا ${trigger} مع ${product.nameAr} - والآن دورك`;
}

function generateAuthorityHeadline(product: ProductInput, angle: MarketingAngle, trigger: string): string {
  return `${product.nameAr}: البرنامج العلمي المثبت لتحقيق ${trigger}`;
}

function generateIdentityHeadline(product: ProductInput, angle: MarketingAngle, trigger: string): string {
  return `انضم لمجتمع ${product.nameAr} - حيث ${trigger} يصبح أسلوب حياة`;
}

// ============================================================================
// Subheadline Generation Functions
// ============================================================================

/**
 * Generates a subheadline with value propositions
 * Requirements: 7.1 - No placeholders, specific content
 */
export function generateSubheadline(input: SubheadlineCopyInput): string {
  const { product, angle, valueProposition } = input;
  
  const timeframe = product.slug.includes('taware') ? 'أيام قليلة' : 
                    product.slug.includes('qurunful') ? 'أسابيع' : 'شهر واحد';
  
  const userCount = product.category === 'premium' ? 'آلاف' : 'مئات';
  
  let subheadline = '';
  
  switch (angle.angleType) {
    case 'transformation':
      subheadline = `اكتشف كيف حقق ${userCount} الأشخاص ${valueProposition} في ${timeframe} فقط - بدون حرمان أو معاناة`;
      break;
    case 'contrarian':
      subheadline = `${product.nameAr} يكشف الحقيقة التي تخفيها صناعة التخسيس - ${valueProposition} بطريقة مختلفة تماماً`;
      break;
    case 'urgency':
      subheadline = `${valueProposition} في ${timeframe} - البرنامج المكثف الذي يعطيك نتائج واضحة وسريعة`;
      break;
    case 'social_proof':
      subheadline = `انضم إلى ${userCount} شخص حققوا ${valueProposition} - شاهد قصص النجاح الحقيقية`;
      break;
    case 'authority':
      subheadline = `برنامج علمي مثبت يساعدك على ${valueProposition} - مبني على أحدث الأبحاث في التغذية`;
      break;
    case 'identity':
      subheadline = `${product.nameAr} - أكثر من مجرد برنامج، هو أسلوب حياة جديد لتحقيق ${valueProposition}`;
      break;
    default:
      subheadline = angle.landingPageSubheadline;
  }
  
  if (containsPlaceholders(subheadline)) {
    throw new Error(`Subheadline contains placeholders: ${subheadline}`);
  }
  
  if (!validateArabicContent(subheadline)) {
    throw new Error(`Subheadline must contain Arabic characters: ${subheadline}`);
  }
  
  return subheadline;
}

// ============================================================================
// Body Copy Generation Functions
// ============================================================================

/**
 * Generates body copy with benefits and features
 * Requirements: 7.2 - Minimum 50 characters, specific content
 */
export function generateBodyCopy(input: BodyCopyInput): string {
  const { product, profile, angle, minLength = 50 } = input;
  
  const sections: string[] = [];
  
  sections.push(generateOpeningHook(product, angle));
  sections.push(generateProblemAgitation(profile));
  sections.push(generateSolutionPresentation(product, profile));
  sections.push(generateBenefitsList(product));
  sections.push(generateSocialProofElement(product));
  sections.push(generateClosingStatement(angle));
  
  const bodyCopy = sections.join('\n\n');
  
  if (bodyCopy.length < minLength) {
    throw new Error(`Body copy too short: ${bodyCopy.length} < ${minLength}`);
  }
  
  if (containsPlaceholders(bodyCopy)) {
    throw new Error(`Body copy contains placeholders`);
  }
  
  if (!validateArabicContent(bodyCopy)) {
    throw new Error(`Body copy must contain Arabic characters`);
  }
  
  return bodyCopy;
}

function generateOpeningHook(product: ProductInput, angle: MarketingAngle): string {
  if (angle.angleType === 'contrarian') {
    return `هل تعلم أن معظم برامج التخسيس تفشل ليس بسبب قوة إرادتك، بل بسبب أنها مبنية على أسس خاطئة؟ ${product.nameAr} يقدم نهجاً مختلفاً تماماً - نهجاً يعمل مع جسمك وليس ضده.`;
  } else if (angle.angleType === 'urgency') {
    return `الوقت ينفد، والمناسبة تقترب. لكن لا داعي للقلق - ${product.nameAr} مصمم خصيصاً لمن يحتاج نتائج سريعة وحقيقية.`;
  }
  return `تخيل أن تستيقظ كل صباح وتشعر بالثقة في جسمك، بالطاقة في حياتك، وبالفخر بما حققته. ${product.nameAr} يحول هذا الحلم إلى واقع.`;
}

function generateProblemAgitation(profile: PsychologicalProfile): string {
  const painPoints = profile.explicitPainPoints.slice(0, 2);
  const fear = profile.coreFears[0];
  
  return `نعلم أنك تعاني من ${painPoints.join(' و')}. نعلم أيضاً ${fear.description}. لكن ماذا لو أخبرتك أن هناك طريقة أفضل؟`;
}

function generateSolutionPresentation(product: ProductInput, profile: PsychologicalProfile): string {
  const desire = profile.coreDesires[0];
  return `${product.nameAr} ليس مجرد برنامج تخسيس آخر. إنه نظام متكامل يساعدك على ${desire.description} - بطريقة صحية، آمنة، ومستدامة.`;
}

function generateBenefitsList(product: ProductInput): string {
  const benefits = product.benefitsListAr.slice(0, 4);
  const benefitsText = benefits.map((b, i) => `${i + 1}. ${b}`).join('\n');
  return `مع ${product.nameAr}، ستحصل على:\n${benefitsText}`;
}

function generateSocialProofElement(product: ProductInput): string {
  const count = product.category === 'premium' ? 'آلاف' : 'مئات';
  return `انضم إلى ${count} الأشخاص الذين غيروا حياتهم بالفعل. النتائج حقيقية، والشهادات موثقة، والنجاح مضمون.`;
}

function generateClosingStatement(angle: MarketingAngle): string {
  if (angle.angleType === 'urgency') {
    return `لا تضيع المزيد من الوقت. كل يوم تأخير هو يوم آخر من المعاناة. ابدأ الآن وشاهد الفرق.`;
  }
  return `القرار بيدك الآن. إما أن تستمر في نفس الدائرة، أو تأخذ خطوة حقيقية نحو التغيير. نحن هنا لمساعدتك.`;
}

// ============================================================================
// CTA Generation Functions
// ============================================================================

/**
 * Generates CTA text optimized for funnel stages
 * Requirements: 7.3 - Specific CTA text, no placeholders
 */
export function generateCTAText(input: CTACopyInput): string {
  const { funnelStage, angle, urgencyLevel } = input;
  
  let ctaText = '';
  
  if (funnelStage === 'hero') {
    ctaText = generateHeroCTA(angle, urgencyLevel);
  } else if (funnelStage === 'checkout') {
    ctaText = generateCheckoutCTA(urgencyLevel);
  } else if (funnelStage === 'final') {
    ctaText = generateFinalCTA(angle, urgencyLevel);
  } else if (funnelStage === 'ad') {
    ctaText = generateAdCTA(angle);
  }
  
  if (containsPlaceholders(ctaText)) {
    throw new Error(`CTA text contains placeholders: ${ctaText}`);
  }
  
  if (!validateArabicContent(ctaText)) {
    throw new Error(`CTA text must contain Arabic characters: ${ctaText}`);
  }
  
  if (ctaText.length === 0) {
    throw new Error(`CTA text cannot be empty`);
  }
  
  return ctaText;
}

function generateHeroCTA(angle: MarketingAngle, urgencyLevel: string): string {
  if (urgencyLevel === 'high') {
    return 'احجز مكانك الآن - العرض محدود';
  } else if (angle.angleType === 'transformation') {
    return 'ابدأ تحولك اليوم';
  } else if (angle.angleType === 'contrarian') {
    return 'اكتشف الحقيقة الآن';
  } else if (angle.angleType === 'social_proof') {
    return 'انضم للناجحين';
  }
  return 'احصل على البرنامج الآن';
}

function generateCheckoutCTA(urgencyLevel: string): string {
  if (urgencyLevel === 'high') {
    return 'أكمل الطلب الآن - لا تفوت الفرصة';
  }
  return 'أكمل عملية الشراء';
}

function generateFinalCTA(angle: MarketingAngle, urgencyLevel: string): string {
  if (urgencyLevel === 'high') {
    return 'هذه فرصتك الأخيرة - اطلب الآن';
  } else if (angle.angleType === 'identity') {
    return 'نعم، أريد الانضمام';
  }
  return 'ابدأ رحلتك الآن';
}

function generateAdCTA(angle: MarketingAngle): string {
  if (angle.angleType === 'contrarian') {
    return 'اكتشف المزيد';
  } else if (angle.angleType === 'urgency') {
    return 'احجز الآن';
  }
  return 'تعرف على التفاصيل';
}

// ============================================================================
// Ad Hook Generation Functions
// ============================================================================

/**
 * Generates ad hooks for each angle type
 * Requirements: 7.4 - Specific ad hooks, minimum 20 characters
 */
export function generateAdHook(input: AdHookInput): string {
  const { angleType, product, primaryDesire, primaryFear } = input;
  
  let adHook = '';
  
  switch (angleType) {
    case 'transformation':
      adHook = generateTransformationAdHook(product, primaryDesire);
      break;
    case 'contrarian':
      adHook = generateContrarianAdHook(product);
      break;
    case 'urgency':
      adHook = generateUrgencyAdHook(product);
      break;
    case 'social_proof':
      adHook = generateSocialProofAdHook(product);
      break;
    case 'authority':
      adHook = generateAuthorityAdHook(product);
      break;
    case 'identity':
      adHook = generateIdentityAdHook(product, primaryDesire);
      break;
  }
  
  if (adHook.length < 20) {
    throw new Error(`Ad hook too short: ${adHook.length} < 20`);
  }
  
  if (containsPlaceholders(adHook)) {
    throw new Error(`Ad hook contains placeholders: ${adHook}`);
  }
  
  if (!validateArabicContent(adHook)) {
    throw new Error(`Ad hook must contain Arabic characters: ${adHook}`);
  }
  
  return adHook;
}

function generateTransformationAdHook(product: ProductInput, desire: CoreDesire): string {
  const timeframe = product.slug.includes('taware') ? 'أسبوع' : 'شهر';
  return `تخيل نفسك بعد ${timeframe} من الآن... جسم رشيق، ثقة عالية، وحياة جديدة تماماً مع ${product.nameAr}`;
}

function generateContrarianAdHook(product: ProductInput): string {
  if (product.slug.includes('takmeem')) {
    return `توقف! قبل أن تفكر في عملية التكميم... اقرأ هذا عن ${product.nameAr}`;
  } else if (product.slug.includes('solokiya')) {
    return `لماذا تفشل كل الدايتات؟ السبب ليس ما تظنه... ${product.nameAr} يكشف الحقيقة`;
  } else if (product.slug.includes('maiya')) {
    return `العنصر الذي يتجاهله 99% من برامج التخسيس - ${product.nameAr} يكشف السر`;
  }
  return `كل ما تعرفه عن إنقاص الوزن خاطئ - ${product.nameAr} يكشف الحقيقة الصادمة`;
}

function generateUrgencyAdHook(product: ProductInput): string {
  const timeframe = product.slug.includes('taware') ? 'أسبوع واحد' : 'شهر واحد';
  return `عندك مناسبة قريبة؟ ${timeframe} يكفي لتغيير كل شيء مع ${product.nameAr}`;
}

function generateSocialProofAdHook(product: ProductInput): string {
  const count = product.category === 'premium' ? 'آلاف' : 'مئات';
  return `"خسرت 15 كيلو في شهرين بدون حرمان" - قصة حقيقية من ${count} القصص مع ${product.nameAr}`;
}

function generateAuthorityAdHook(product: ProductInput): string {
  return `ما الفرق بين برنامج عشوائي وبرنامج مبني على أسس علمية؟ النتائج. اكتشف ${product.nameAr}`;
}

function generateIdentityAdHook(product: ProductInput, desire: CoreDesire): string {
  return `هذا ليس مجرد برنامج تخسيس - ${product.nameAr} هو قرار بتغيير حياتك للأبد`;
}

// ============================================================================
// Objection Handling Copy Generation
// ============================================================================

/**
 * Generates objection handling copy
 * Requirements: 7.5 - Specific objection handling, minimum 30 characters
 */
export function generateObjectionHandlingCopy(input: ObjectionCopyInput): string {
  const { objection, product } = input;
  
  let handlingCopy = '';
  
  // Generate based on objection content
  if (objection.objection.includes('جوع') || objection.objection.includes('حرمان')) {
    handlingCopy = `${product.nameAr} مصمم بعناية لضمان الشبع التام. ستأكل وجبات متنوعة ولذيذة، مع الشعور بالرضا والطاقة طوال اليوم. لا حرمان، لا جوع - فقط نتائج حقيقية.`;
  } else if (objection.objection.includes('نتائج') || objection.objection.includes('مضمونة')) {
    handlingCopy = `نحن واثقون جداً من فعالية ${product.nameAr} لدرجة أننا نقدم ضمان استرجاع المال بالكامل. إذا لم تحقق نتائج ملموسة، سنعيد لك أموالك بدون أي أسئلة.`;
  } else if (objection.objection.includes('التزام') || objection.objection.includes('جدول')) {
    handlingCopy = `${product.nameAr} مصمم ليتناسب مع حياتك المزدحمة. لا يتطلب ساعات في المطبخ أو الصالة الرياضية. فقط خطوات بسيطة وواضحة يمكنك تطبيقها في أي وقت.`;
  } else if (objection.objection.includes('استعادة') || objection.objection.includes('الوزن')) {
    handlingCopy = `على عكس الحلول المؤقتة، ${product.nameAr} يبني عادات صحية مستدامة. ستتعلم كيف تحافظ على وزنك المثالي مدى الحياة، وليس فقط لأسابيع قليلة.`;
  } else if (objection.objection.includes('سعر') || objection.objection.includes('يستحق')) {
    handlingCopy = `فكر في تكلفة البدائل: عمليات جراحية بآلاف الجنيهات، اشتراكات صالات رياضية لا تستخدمها، أخصائيين بمئات الجنيهات شهرياً. ${product.nameAr} يقدم قيمة أكبر بكثير بسعر معقول.`;
  } else {
    handlingCopy = objection.neutralizationStrategy;
  }
  
  if (handlingCopy.length < 30) {
    throw new Error(`Objection handling copy too short: ${handlingCopy.length} < 30`);
  }
  
  if (containsPlaceholders(handlingCopy)) {
    throw new Error(`Objection handling copy contains placeholders`);
  }
  
  if (!validateArabicContent(handlingCopy)) {
    throw new Error(`Objection handling copy must contain Arabic characters`);
  }
  
  return handlingCopy;
}

// ============================================================================
// Social Proof Copy Generation
// ============================================================================

/**
 * Generates social proof copy (testimonial themes)
 * Requirements: 7.6 - Specific social proof copy, minimum 20 characters per quote
 */
export function generateSocialProofCopy(input: SocialProofCopyInput): string {
  const { product, testimonialType } = input;
  
  let testimonialQuote = '';
  
  switch (testimonialType) {
    case 'transformation':
      testimonialQuote = generateTransformationTestimonial(product);
      break;
    case 'satisfaction':
      testimonialQuote = generateSatisfactionTestimonial(product);
      break;
    case 'speed':
      testimonialQuote = generateSpeedTestimonial(product);
      break;
    case 'ease':
      testimonialQuote = generateEaseTestimonial(product);
      break;
  }
  
  if (testimonialQuote.length < 20) {
    throw new Error(`Testimonial quote too short: ${testimonialQuote.length} < 20`);
  }
  
  if (containsPlaceholders(testimonialQuote)) {
    throw new Error(`Testimonial quote contains placeholders`);
  }
  
  if (!validateArabicContent(testimonialQuote)) {
    throw new Error(`Testimonial quote must contain Arabic characters`);
  }
  
  return testimonialQuote;
}

function generateTransformationTestimonial(product: ProductInput): string {
  const weightLoss = product.slug.includes('taware') ? '5 كيلو في أسبوع' : '15 كيلو في شهرين';
  return `خسرت ${weightLoss} مع ${product.nameAr} وأشعر بثقة لم أشعر بها منذ سنوات. حياتي تغيرت تماماً والكل يلاحظ الفرق!`;
}

function generateSatisfactionTestimonial(product: ProductInput): string {
  return `${product.nameAr} أفضل استثمار عملته في صحتي. النتائج حقيقية، البرنامج سهل، والدعم ممتاز. أنصح به بشدة لكل من يريد تغييراً حقيقياً.`;
}

function generateSpeedTestimonial(product: ProductInput): string {
  const timeframe = product.slug.includes('taware') ? 'أيام' : 'أسابيع';
  return `ما توقعت أشوف نتائج بهذه السرعة! في ${timeframe} قليلة فقط، الفرق واضح جداً. ${product.nameAr} فعلاً يعمل!`;
}

function generateEaseTestimonial(product: ProductInput): string {
  return `كنت خايفة يكون صعب والتزم فيه، بس ${product.nameAr} سهل جداً ويناسب حياتي المزدحمة. ما حسيت بحرمان أبداً والنتائج رائعة!`;
}

/**
 * Generates multiple testimonial themes for a product
 */
export function generateTestimonialSet(product: ProductInput): Array<{ type: string; quote: string; name: string; rating: number }> {
  return [
    {
      type: 'transformation',
      quote: generateSocialProofCopy({ product, testimonialType: 'transformation' }),
      name: 'سارة م.',
      rating: 5,
    },
    {
      type: 'satisfaction',
      quote: generateSocialProofCopy({ product, testimonialType: 'satisfaction' }),
      name: 'أحمد ك.',
      rating: 5,
    },
    {
      type: 'speed',
      quote: generateSocialProofCopy({ product, testimonialType: 'speed' }),
      name: 'نور ع.',
      rating: 5,
    },
    {
      type: 'ease',
      quote: generateSocialProofCopy({ product, testimonialType: 'ease' }),
      name: 'ليلى ح.',
      rating: 5,
    },
  ];
}
