/**
 * Angle Generation Engine
 * 
 * Generates multiple unique marketing angles from psychological profiles.
 * Each angle represents a different psychological positioning and messaging
 * approach for marketing a product.
 */

import {
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
  AngleSet,
  AngleGenerationInput,
  AngleType,
  AwarenessStage,
  ConversionImpact,
  AngleGenerationError,
} from '../types';

/**
 * Main function to generate a complete angle set for a product
 */
export function generateAngles(input: AngleGenerationInput): AngleSet {
  const { psychologicalProfile, product } = input;

  try {
    const angles: MarketingAngle[] = [];

    // Generate different angle types
    angles.push(generateTransformationAngle(psychologicalProfile, product));
    angles.push(generateContrarianAngle(psychologicalProfile, product));
    angles.push(generateUrgencyAngle(psychologicalProfile, product));
    angles.push(generateSocialProofAngle(psychologicalProfile, product));
    angles.push(generateAuthorityAngle(psychologicalProfile, product));
    angles.push(generateIdentityAngle(psychologicalProfile, product));

    // Map awareness stages
    angles.forEach(angle => {
      angle.awarenessStage = mapAngleToAwarenessStage(angle);
    });

    // Assign audience segments
    angles.forEach(angle => {
      angle.targetAudienceSegment = assignAudienceSegment(angle, product);
    });

    // Prioritize angles
    const prioritizedAngles = prioritizeAngles(angles);

    // Identify cross-sell opportunities
    const crossSellAngles = identifyCrossSellOpportunities(product, prioritizedAngles);

    return {
      productSlug: product.slug,
      angles: prioritizedAngles,
      recommendedPrimaryAngle: prioritizedAngles[0].angleId,
      crossSellAngles,
    };
  } catch (error) {
    throw new AngleGenerationError(
      `Failed to generate angles for ${product.slug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      product.slug,
      false
    );
  }
}


/**
 * Generates a transformation-focused angle
 */
export function generateTransformationAngle(
  profile: PsychologicalProfile,
  product: ProductInput
): MarketingAngle {
  const transformationDesire = profile.coreDesires.find(d => d.type === 'transformation') || profile.coreDesires[0];
  const primaryFear = profile.coreFears[0];
  const primaryBias = profile.applicableBiases.find(b => b.bias === 'loss_aversion') || profile.applicableBiases[0];

  return {
    angleId: `${product.slug}-transformation`,
    angleName: 'زاوية التحول الجذري',
    angleType: 'transformation',
    awarenessStage: 'problem_aware',
    targetAudienceSegment: '',
    coreMessage: `حوّل جسمك من ${primaryFear.description.split('الخوف من ')[1] || 'الوزن الزائد'} إلى ${transformationDesire.description}`,
    emotionalTriggers: [
      'التحول الجسدي الواضح',
      'النتائج الملموسة',
      'الثقة بالنفس المتجددة',
      'الحياة الجديدة بعد التغيير'
    ],
    adHook: `تخيل نفسك بعد ${product.slug.includes('taware') ? 'أسبوع' : 'شهر'} من الآن... جسم رشيق، ثقة عالية، وحياة جديدة تماماً`,
    adBodyCopy: `${product.nameAr} هو البرنامج الذي سيغير حياتك. لا مزيد من ${profile.explicitPainPoints[0] || 'الحرمان والمعاناة'}. فقط نتائج حقيقية وتحول واضح يراه الجميع. ${profile.applicableBiases[0]?.application || 'انضم لآلاف الأشخاص الذين حققوا التحول'}.`,
    adCTA: 'ابدأ تحولك الآن',
    landingPageHeadline: `${product.nameAr}: التحول الذي طالما حلمت به`,
    landingPageSubheadline: `اكتشف كيف تحول ${product.slug.includes('taware') ? 'مئات' : 'آلاف'} الأشخاص من الوزن الزائد إلى جسم رشيق وصحي في ${product.slug.includes('taware') ? 'أيام' : 'أسابيع'} فقط`,
    estimatedConversionImpact: 'high',
    differentiationScore: 8,
    primaryDesire: transformationDesire.description,
    primaryFear: primaryFear.description,
    primaryBias: primaryBias.bias,
  };
}

/**
 * Generates a contrarian angle that challenges conventional wisdom
 */
export function generateContrarianAngle(
  profile: PsychologicalProfile,
  product: ProductInput
): MarketingAngle {
  const achievementDesire = profile.coreDesires.find(d => d.type === 'achievement') || profile.coreDesires[0];
  const failureFear = profile.coreFears.find(f => f.type === 'failure') || profile.coreFears[0];
  const authorityBias = profile.applicableBiases.find(b => b.bias === 'authority') || profile.applicableBiases[0];

  let contrarianMessage = '';
  let adHook = '';
  
  if (product.slug.includes('takmeem')) {
    contrarianMessage = 'عملية التكميم ليست الحل الوحيد - بل قد تكون الخيار الأخطر';
    adHook = 'توقف! قبل أن تفكر في عملية التكميم... اقرأ هذا';
  } else if (product.slug.includes('solokiya')) {
    contrarianMessage = 'المشكلة ليست في قوة إرادتك - بل في عاداتك السلوكية';
    adHook = 'لماذا تفشل كل الدايتات؟ السبب ليس ما تظنه...';
  } else if (product.slug.includes('maiya')) {
    contrarianMessage = 'السر الذي تتجاهله كل برامج التخسيس - وهو أمامك طوال الوقت';
    adHook = 'العنصر الذي يتجاهله 99% من برامج التخسيس';
  } else {
    contrarianMessage = 'كل ما تعرفه عن إنقاص الوزن خاطئ - وهذا هو السبب';
    adHook = 'لماذا فشلت كل محاولاتك السابقة؟ الحقيقة الصادمة...';
  }

  return {
    angleId: `${product.slug}-contrarian`,
    angleName: 'زاوية تحدي المعتقدات السائدة',
    angleType: 'contrarian',
    awarenessStage: 'solution_aware',
    targetAudienceSegment: '',
    coreMessage: contrarianMessage,
    emotionalTriggers: [
      'الفضول والاكتشاف',
      'التحرر من المعتقدات الخاطئة',
      'الشعور بالتميز والذكاء',
      'الأمل في حل مختلف'
    ],
    adHook,
    adBodyCopy: `${contrarianMessage}. ${product.nameAr} يكشف لك الحقيقة التي لا يخبرك بها أحد. ${profile.beliefGaps[0]?.bridgeStrategy || 'نهج علمي مختلف تماماً عن كل ما جربته'}. ${authorityBias.application}`,
    adCTA: 'اكتشف الحقيقة الآن',
    landingPageHeadline: `${contrarianMessage}`,
    landingPageSubheadline: `${product.nameAr} يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة`,
    estimatedConversionImpact: 'high',
    differentiationScore: 9,
    primaryDesire: achievementDesire.description,
    primaryFear: failureFear.description,
    primaryBias: authorityBias.bias,
  };
}


/**
 * Generates an urgency-focused angle
 */
export function generateUrgencyAngle(
  profile: PsychologicalProfile,
  product: ProductInput
): MarketingAngle {
  const timeLossFear = profile.coreFears.find(f => f.type === 'time_loss') || profile.coreFears[0];
  const achievementDesire = profile.coreDesires.find(d => d.type === 'achievement') || profile.coreDesires[0];
  const scarcityBias = profile.applicableBiases.find(b => b.bias === 'scarcity') || profile.applicableBiases[0];

  const isEmergencyProduct = product.slug.includes('taware');
  const timeframe = isEmergencyProduct ? 'أيام قليلة' : 'أسابيع قليلة';

  return {
    angleId: `${product.slug}-urgency`,
    angleName: 'زاوية الإلحاح والفرصة المحدودة',
    angleType: 'urgency',
    awarenessStage: 'product_aware',
    targetAudienceSegment: '',
    coreMessage: `الوقت ينفد - حقق هدفك في ${timeframe} أو استمر في المعاناة لشهور`,
    emotionalTriggers: [
      'الخوف من ضياع الفرصة',
      'الرغبة في النتائج السريعة',
      'الضغط الإيجابي للتصرف',
      'الندم على التأخير'
    ],
    adHook: `عندك مناسبة قريبة؟ ${isEmergencyProduct ? 'أسبوع واحد' : 'شهر واحد'} يكفي لتغيير كل شيء`,
    adBodyCopy: `لا تضيع المزيد من الوقت في برامج لا تعطي نتائج. ${product.nameAr} مصمم خصيصاً لمن يريد نتائج سريعة وحقيقية. ${scarcityBias.application}. كل يوم تأخير هو يوم آخر من ${profile.explicitPainPoints[0] || 'المعاناة'}.`,
    adCTA: 'احجز مكانك الآن',
    landingPageHeadline: `${timeframe} فقط تفصلك عن الجسم الذي تحلم به`,
    landingPageSubheadline: `${product.nameAr} - البرنامج المكثف الذي يعطيك نتائج واضحة في وقت قياسي. ${isEmergencyProduct ? 'مثالي للمناسبات الطارئة' : 'نتائج سريعة ومستدامة'}`,
    estimatedConversionImpact: 'high',
    differentiationScore: 7,
    primaryDesire: achievementDesire.description,
    primaryFear: timeLossFear.description,
    primaryBias: scarcityBias.bias,
  };
}

/**
 * Generates a social proof angle
 */
export function generateSocialProofAngle(
  profile: PsychologicalProfile,
  product: ProductInput
): MarketingAngle {
  const belongingDesire = profile.coreDesires.find(d => d.type === 'belonging') || profile.coreDesires[0];
  const judgmentFear = profile.coreFears.find(f => f.type === 'judgment') || profile.coreFears[0];
  const socialProofBias = profile.applicableBiases.find(b => b.bias === 'social_proof') || profile.applicableBiases[0];

  const userCount = product.category === 'premium' ? 'آلاف' : 'مئات';

  return {
    angleId: `${product.slug}-social-proof`,
    angleName: 'زاوية الإثبات الاجتماعي',
    angleType: 'social_proof',
    awarenessStage: 'solution_aware',
    targetAudienceSegment: '',
    coreMessage: `${userCount} الأشخاص حققوا نتائج مذهلة - والآن دورك`,
    emotionalTriggers: [
      'الانتماء للمجموعة الناجحة',
      'الثقة من خلال الآخرين',
      'الخوف من التخلف عن الركب',
      'التحفيز من قصص النجاح'
    ],
    adHook: `"خسرت 15 كيلو في شهرين بدون حرمان" - قصة حقيقية من ${userCount} القصص`,
    adBodyCopy: `${userCount} شخص جربوا ${product.nameAr} وحققوا نتائج لم يتخيلوها. ${socialProofBias.application}. شاهد التقييمات، اقرأ القصص، واكتشف لماذا يختار الجميع هذا البرنامج.`,
    adCTA: 'انضم للناجحين',
    landingPageHeadline: `${userCount} قصة نجاح حقيقية - وقصتك القادمة`,
    landingPageSubheadline: `اكتشف لماذا يثق ${userCount} الأشخاص في ${product.nameAr} لتحقيق أهدافهم في إنقاص الوزن`,
    estimatedConversionImpact: 'medium',
    differentiationScore: 6,
    primaryDesire: belongingDesire.description,
    primaryFear: judgmentFear.description,
    primaryBias: socialProofBias.bias,
  };
}


/**
 * Generates an authority-based angle
 */
export function generateAuthorityAngle(
  profile: PsychologicalProfile,
  product: ProductInput
): MarketingAngle {
  const securityDesire = profile.coreDesires.find(d => d.type === 'security') || profile.coreDesires[0];
  const healthRiskFear = profile.coreFears.find(f => f.type === 'health_risk') || profile.coreFears[0];
  const authorityBias = profile.applicableBiases.find(b => b.bias === 'authority') || profile.applicableBiases[0];

  return {
    angleId: `${product.slug}-authority`,
    angleName: 'زاوية السلطة والخبرة',
    angleType: 'authority',
    awarenessStage: 'solution_aware',
    targetAudienceSegment: '',
    coreMessage: 'برنامج مبني على أسس علمية مثبتة - ليس مجرد وعود تسويقية',
    emotionalTriggers: [
      'الثقة في الخبرة العلمية',
      'الأمان من المخاطر',
      'الاطمئنان للنتائج',
      'الشعور بالقرار الذكي'
    ],
    adHook: 'ما الفرق بين برنامج عشوائي وبرنامج مبني على أسس علمية؟ النتائج.',
    adBodyCopy: `${product.nameAr} ليس مجرد دايت عشوائي. ${authorityBias.application}. كل خطوة مدروسة، كل نصيحة مبنية على أبحاث، وكل نتيجة مضمونة بالعلم. هذا هو الفرق بين التجربة والخطأ وبين النجاح المضمون.`,
    adCTA: 'اطلع على الأسس العلمية',
    landingPageHeadline: `${product.nameAr}: العلم وراء التحول`,
    landingPageSubheadline: 'برنامج مبني على أحدث الأبحاث العلمية في التغذية وعلم النفس السلوكي - نتائج مثبتة وآمنة',
    estimatedConversionImpact: 'medium',
    differentiationScore: 7,
    primaryDesire: securityDesire.description,
    primaryFear: healthRiskFear.description,
    primaryBias: authorityBias.bias,
  };
}

/**
 * Generates an identity-focused angle
 */
export function generateIdentityAngle(
  profile: PsychologicalProfile,
  product: ProductInput
): MarketingAngle {
  const statusDesire = profile.coreDesires.find(d => d.type === 'status') || profile.coreDesires[0];
  const judgmentFear = profile.coreFears.find(f => f.type === 'judgment') || profile.coreFears[0];
  const commitmentBias = profile.applicableBiases.find(b => b.bias === 'commitment') || profile.applicableBiases[0];

  return {
    angleId: `${product.slug}-identity`,
    angleName: 'زاوية الهوية والانتماء',
    angleType: 'identity',
    awarenessStage: 'problem_aware',
    targetAudienceSegment: '',
    coreMessage: 'لست مجرد شخص يريد إنقاص وزن - أنت شخص يستحق حياة أفضل',
    emotionalTriggers: [
      'إعادة تعريف الذات',
      'الانتماء لمجموعة متميزة',
      'الفخر بالاختيار الصحيح',
      'التحول الداخلي والخارجي'
    ],
    adHook: 'هذا ليس مجرد برنامج تخسيس - هذا قرار بتغيير حياتك للأبدا',
    adBodyCopy: `${product.nameAr} ليس للجميع. هو لمن قرر أن يأخذ حياته بجدية، لمن يستحق الأفضل، ولمن يريد تحولاً حقيقياً وليس حلاً مؤقتاً. ${commitmentBias.application}. هل أنت مستعد للانضمام؟`,
    adCTA: 'نعم، أنا مستعد',
    landingPageHeadline: 'انضم لمجتمع من اختاروا التغيير الحقيقي',
    landingPageSubheadline: `${product.nameAr} - أكثر من برنامج، هو أسلوب حياة جديد لمن يستحق الأفضل`,
    estimatedConversionImpact: 'medium',
    differentiationScore: 8,
    primaryDesire: statusDesire.description,
    primaryFear: judgmentFear.description,
    primaryBias: commitmentBias.bias,
  };
}


/**
 * Maps an angle to its appropriate awareness stage
 */
export function mapAngleToAwarenessStage(angle: MarketingAngle): AwarenessStage {
  // Contrarian and authority angles work best for solution-aware
  if (angle.angleType === 'contrarian' || angle.angleType === 'authority') {
    return 'solution_aware';
  }

  // Social proof works for solution-aware (comparing options)
  if (angle.angleType === 'social_proof') {
    return 'solution_aware';
  }

  // Urgency works best for product-aware (ready to buy)
  if (angle.angleType === 'urgency') {
    return 'product_aware';
  }

  // Transformation and identity work for problem-aware
  if (angle.angleType === 'transformation' || angle.angleType === 'identity') {
    return 'problem_aware';
  }

  return 'problem_aware';
}

/**
 * Assigns audience segment to an angle
 */
export function assignAudienceSegment(angle: MarketingAngle, product: ProductInput): string {
  const segments: string[] = [];

  // Based on angle type
  if (angle.angleType === 'transformation') {
    segments.push('الباحثون عن تغيير جذري في حياتهم');
  } else if (angle.angleType === 'contrarian') {
    segments.push('المتشككون الذين جربوا كل شيء ولم ينجح معهم');
  } else if (angle.angleType === 'urgency') {
    segments.push('من لديهم مناسبة قريبة أو حدث مهم');
  } else if (angle.angleType === 'social_proof') {
    segments.push('المترددون الذين يحتاجون لرؤية نتائج الآخرين');
  } else if (angle.angleType === 'authority') {
    segments.push('الحذرون الذين يبحثون عن حلول علمية مثبتة');
  } else if (angle.angleType === 'identity') {
    segments.push('الطموحون الذين يريدون تحولاً شاملاً في أسلوب حياتهم');
  }

  // Based on product type
  if (product.slug.includes('takmeem')) {
    segments.push('من يفكرون في عملية التكميم ويبحثون عن بديل آمن');
  } else if (product.slug.includes('solokiya')) {
    segments.push('من يعانون من الأكل العاطفي والعادات السيئة');
  } else if (product.slug.includes('maiya')) {
    segments.push('من يبحثون عن حلول طبيعية وبسيطة');
  } else if (product.slug.includes('taware')) {
    segments.push('من يحتاجون نتائج سريعة لمناسبة طارئة');
  }

  // Based on price category
  if (product.category === 'premium') {
    segments.push('المستعدون للاستثمار في صحتهم وجودة حياتهم');
  } else {
    segments.push('المبتدئون الذين يريدون تجربة بتكلفة معقولة');
  }

  return segments.join(' | ');
}

/**
 * Prioritizes angles based on conversion impact and differentiation
 */
export function prioritizeAngles(angles: MarketingAngle[]): MarketingAngle[] {
  return angles.sort((a, b) => {
    // First sort by conversion impact
    const impactOrder: Record<ConversionImpact, number> = {
      high: 3,
      medium: 2,
      low: 1,
    };

    const impactDiff = impactOrder[b.estimatedConversionImpact] - impactOrder[a.estimatedConversionImpact];
    if (impactDiff !== 0) return impactDiff;

    // Then by differentiation score
    return b.differentiationScore - a.differentiationScore;
  });
}

/**
 * Identifies cross-sell opportunities between products
 */
export function identifyCrossSellOpportunities(
  product: ProductInput,
  angles: MarketingAngle[]
): Array<{ targetProductSlug: string; angleId: string }> {
  const crossSells: Array<{ targetProductSlug: string; angleId: string }> = [];

  // Entry products can cross-sell to premium products
  if (product.category === 'entry') {
    // Find transformation or achievement angles for upsell
    const upsellAngle = angles.find(a => a.angleType === 'transformation' || a.angleType === 'urgency');
    
    if (product.slug.includes('taware')) {
      // Emergency diet can cross-sell to behavioral or water diet
      if (upsellAngle) {
        crossSells.push({
          targetProductSlug: 'al-hemya-al-solokiya',
          angleId: upsellAngle.angleId,
        });
      }
    } else if (product.slug.includes('qurunful')) {
      // Clove booklet can cross-sell to any main diet program
      if (upsellAngle) {
        crossSells.push({
          targetProductSlug: 'takmeem-bila-takmeem',
          angleId: upsellAngle.angleId,
        });
      }
    }
  }

  // Premium products can cross-sell complementary products
  if (product.category === 'premium') {
    const complementaryAngle = angles.find(a => a.angleType === 'social_proof' || a.angleType === 'authority');
    
    if (product.slug.includes('takmeem')) {
      // Sleeve alternative can cross-sell behavioral diet
      if (complementaryAngle) {
        crossSells.push({
          targetProductSlug: 'al-hemya-al-solokiya',
          angleId: complementaryAngle.angleId,
        });
      }
    }
  }

  return crossSells;
}
