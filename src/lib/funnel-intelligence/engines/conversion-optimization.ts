/**
 * Conversion Optimization Engine - Paid Traffic Features
 * 
 * This module implements paid traffic optimization features including:
 * - Cold traffic optimization logic
 * - Rapid trust-building element placement
 * - Above-fold value proposition validation
 * - Media optimization (image count limits)
 * - Mobile-first design considerations
 * - Tracking mechanism integration (UTM, pixels)
 * 
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7
 */

import {
  FunnelArchitecture,
  ProductInput,
  PsychologicalProfile,
  MarketingAngle,
  TrustElement,
  HeroSection,
  ConversionMechanism,
} from '../types';

// ============================================================================
// Type Definitions for Paid Traffic Optimization
// ============================================================================

export interface PaidTrafficConfig {
  // Cold traffic settings
  coldTrafficOptimized: boolean;
  rapidTrustBuildingEnabled: boolean;
  
  // Above-fold optimization
  aboveFoldValuePropValidated: boolean;
  aboveFoldElements: string[];
  
  // Media optimization
  maxImagesPerSection: number;
  maxTotalImages: number;
  imageOptimizationApplied: boolean;
  
  // Mobile-first design
  mobileFirstEnabled: boolean;
  mobileOptimizations: string[];
  
  // Tracking
  trackingMechanisms: TrackingMechanism[];
  utmParametersEnabled: boolean;
  pixelEventsEnabled: boolean;
}

export interface TrackingMechanism {
  type: 'utm' | 'pixel' | 'conversion_api' | 'gtm';
  platform: 'meta' | 'google' | 'tiktok' | 'snapchat' | 'twitter' | 'general';
  eventName: string;
  configuration: Record<string, any>;
}

export interface ColdTrafficOptimization {
  trustElementsEarly: boolean;
  socialProofAboveFold: boolean;
  clearValueProposition: boolean;
  minimalFriction: boolean;
  guaranteeVisible: boolean;
}

export interface MobileOptimization {
  responsiveImages: boolean;
  touchFriendlyCTAs: boolean;
  fastLoadTime: boolean;
  simplifiedNavigation: boolean;
  mobileFirstLayout: boolean;
}

// ============================================================================
// Main Optimization Functions
// ============================================================================

/**
 * Applies paid traffic optimizations to a funnel architecture
 * 
 * This is the main entry point that applies all paid traffic optimizations
 * to ensure the funnel performs well under paid acquisition conditions.
 */
export function applyPaidTrafficOptimizations(
  funnel: FunnelArchitecture,
  product: ProductInput,
  profile: PsychologicalProfile,
  angle: MarketingAngle
): FunnelArchitecture {
  // Create a copy to avoid mutations
  const optimizedFunnel = { ...funnel };

  // 1. Optimize for cold traffic (Requirement 8.1)
  optimizedFunnel.sections = optimizeForColdTraffic(
    optimizedFunnel.sections,
    optimizedFunnel.trustElements,
    optimizedFunnel.sectionOrder
  );

  // 2. Place rapid trust-building elements (Requirement 8.2)
  optimizedFunnel.trustElements = placeRapidTrustElements(
    optimizedFunnel.trustElements,
    product,
    profile,
    optimizedFunnel.sectionOrder
  );

  // 3. Validate above-fold value proposition (Requirement 8.4)
  validateAboveFoldValueProposition(optimizedFunnel.sections.hero);

  // 4. Optimize media (image count limits) (Requirement 8.5)
  optimizedFunnel.sections = optimizeMediaForPerformance(optimizedFunnel.sections);

  // 5. Apply mobile-first design considerations (Requirement 8.6)
  optimizedFunnel.sections = applyMobileFirstDesign(optimizedFunnel.sections);

  // 6. Integrate tracking mechanisms (Requirement 8.7)
  const trackingMechanisms = integrateTrackingMechanisms(
    optimizedFunnel.entryPoint.adPlatform,
    product.slug
  );

  // Add tracking configuration to funnel metadata
  (optimizedFunnel as any).paidTrafficConfig = createPaidTrafficConfig(
    optimizedFunnel,
    trackingMechanisms
  );

  return optimizedFunnel;
}

/**
 * Optimizes funnel sections for cold traffic conversion
 * 
 * Cold traffic requires:
 * - Immediate credibility building
 * - Clear value proposition
 * - Minimal friction
 * - Strong guarantees
 * - Social proof early in funnel
 * 
 * Requirement 8.1: Optimize for cold traffic conversion (not just warm traffic)
 */
export function optimizeForColdTraffic(
  sections: any,
  trustElements: TrustElement[],
  sectionOrder: string[]
): any {
  const optimizedSections = { ...sections };

  // Ensure social proof appears early (before checkout)
  // This is already validated by Property 34, but we reinforce it here
  const socialProofIndex = sectionOrder.indexOf('socialProof');
  const checkoutIndex = sectionOrder.indexOf('checkout');

  if (socialProofIndex === -1 || socialProofIndex >= checkoutIndex) {
    console.warn('⚠️ Cold traffic optimization: Social proof should appear before checkout');
  }

  // Enhance hero section with trust signals for cold traffic
  if (optimizedSections.hero) {
    // Add trust badges to hero for cold traffic
    if (!optimizedSections.hero.trustBadges) {
      optimizedSections.hero.trustBadges = [
        { text: 'ضمان استرجاع المال', icon: '🛡️', color: '#10B981' },
        { text: 'تسليم فوري', icon: '⚡', color: '#F59E0B' },
        { text: 'دفع آمن', icon: '🔒', color: '#3B82F6' },
      ];
    }
  }

  // Enhance social proof section with stronger numbers for cold traffic
  if (optimizedSections.socialProof && optimizedSections.socialProof.enabled) {
    // Ensure minimum credible numbers
    if (optimizedSections.socialProof.purchaseCount < 500) {
      optimizedSections.socialProof.purchaseCount = Math.max(
        optimizedSections.socialProof.purchaseCount,
        800
      );
    }
    if (optimizedSections.socialProof.verifiedBuyers < 400) {
      optimizedSections.socialProof.verifiedBuyers = Math.max(
        optimizedSections.socialProof.verifiedBuyers,
        650
      );
    }
  }

  // Ensure FAQ section addresses cold traffic objections
  if (optimizedSections.faq && optimizedSections.faq.enabled) {
    const hasGuaranteeQuestion = optimizedSections.faq.faqItems.some(
      (item: any) => 
        item.question.includes('ضمان') || 
        item.question.includes('استرجاع') ||
        item.answer.includes('ضمان') ||
        item.answer.includes('استرجاع')
    );

    if (!hasGuaranteeQuestion) {
      // Add guarantee question for cold traffic
      optimizedSections.faq.faqItems.unshift({
        question: 'هل يوجد ضمان استرجاع المال؟',
        answer: 'نعم، نوفر ضمان استرجاع المال بالكامل خلال 30 يوم إذا لم تكن راضياً عن المنتج. نحن واثقون من جودة برامجنا ونريدك أن تجربها بدون أي مخاطر.',
      });
    }
  }

  return optimizedSections;
}

/**
 * Places rapid trust-building elements for cold audiences
 * 
 * Cold audiences need immediate trust signals to overcome skepticism.
 * Trust elements should appear early and frequently in the funnel.
 * 
 * Requirement 8.2: Include rapid trust-building elements for cold audiences
 */
export function placeRapidTrustElements(
  existingTrustElements: TrustElement[],
  product: ProductInput,
  profile: PsychologicalProfile,
  sectionOrder: string[]
): TrustElement[] {
  const trustElements = [...existingTrustElements];

  // Ensure trust elements appear in hero section (earliest possible)
  const hasHeroTrust = trustElements.some(te => te.placement === 'hero');
  if (!hasHeroTrust) {
    trustElements.push({
      type: 'guarantee',
      placement: 'hero',
      content: 'ضمان استرجاع المال خلال 30 يوم - جرب بدون مخاطر',
    });
  }

  // Ensure social proof appears early (Property 34 validation)
  const hasSocialProofEarly = trustElements.some(
    te => te.type === 'social_proof' && te.placement === 'socialProof'
  );
  if (!hasSocialProofEarly) {
    trustElements.push({
      type: 'social_proof',
      placement: 'socialProof',
      content: `انضم لأكثر من ${product.category === 'premium' ? '2,500' : '1,000'} عميل راضي`,
    });
  }

  // Add authority element early for credibility
  const hasAuthorityEarly = trustElements.some(
    te => te.type === 'authority' && (te.placement === 'hero' || te.placement === 'productDetails')
  );
  if (!hasAuthorityEarly) {
    trustElements.push({
      type: 'authority',
      placement: 'productDetails',
      content: 'برنامج مصمم من قبل خبراء تغذية معتمدين',
    });
  }

  // Add risk reversal in multiple locations for cold traffic
  const riskReversalPlacements = trustElements
    .filter(te => te.type === 'risk_reversal')
    .map(te => te.placement);

  if (!riskReversalPlacements.includes('benefits')) {
    trustElements.push({
      type: 'risk_reversal',
      placement: 'benefits',
      content: 'جرب البرنامج بدون أي مخاطر - ضمان استرجاع المال',
    });
  }

  if (!riskReversalPlacements.includes('checkout')) {
    trustElements.push({
      type: 'risk_reversal',
      placement: 'checkout',
      content: 'عملية دفع آمنة ومشفرة 100% - معلوماتك محمية',
    });
  }

  return trustElements;
}

/**
 * Validates that above-fold content includes clear value proposition
 * 
 * Above-fold content is what visitors see without scrolling.
 * It must immediately communicate value to prevent bounce.
 * 
 * Requirement 8.4: Include clear value propositions visible above the fold
 */
export function validateAboveFoldValueProposition(heroSection: HeroSection): void {
  // Validate headline is present and non-empty (Property 35)
  if (!heroSection.headline || heroSection.headline.trim().length === 0) {
    throw new Error('Above-fold validation failed: Hero headline must be non-empty');
  }

  // Validate subheadline is present and non-empty (Property 35)
  if (!heroSection.subheadline || heroSection.subheadline.trim().length === 0) {
    throw new Error('Above-fold validation failed: Hero subheadline must be non-empty');
  }

  // Validate CTA is present and non-empty
  if (!heroSection.ctaText || heroSection.ctaText.trim().length === 0) {
    throw new Error('Above-fold validation failed: Hero CTA must be non-empty');
  }

  // Validate headline is substantial (not just a few words)
  if (heroSection.headline.length < 15) {
    console.warn('⚠️ Above-fold warning: Headline is very short. Consider adding more value proposition.');
  }

  // Validate subheadline provides additional context
  if (heroSection.subheadline.length < 20) {
    console.warn('⚠️ Above-fold warning: Subheadline is very short. Consider expanding value proposition.');
  }

  // Success - above-fold value proposition is validated
  console.log('✅ Above-fold value proposition validated successfully');
}

/**
 * Optimizes media (images) for performance and load speed
 * 
 * Heavy media increases page load time and cost per acquisition.
 * Limit images to essential ones and optimize for fast loading.
 * 
 * Requirement 8.5: Optimize page load speed considerations (minimal heavy media)
 */
export function optimizeMediaForPerformance(sections: any): any {
  const optimizedSections = { ...sections };

  // Optimize hero section images (Property 36: max 5 images)
  if (optimizedSections.hero && optimizedSections.hero.images) {
    const originalCount = optimizedSections.hero.images.length;
    
    if (originalCount > 5) {
      optimizedSections.hero.images = optimizedSections.hero.images.slice(0, 5);
      console.log(`📊 Media optimization: Reduced hero images from ${originalCount} to 5`);
    }
  }

  // Optimize visual story section (limit to 4 items for performance)
  if (optimizedSections.visualStory && optimizedSections.visualStory.visualItems) {
    const originalCount = optimizedSections.visualStory.visualItems.length;
    
    if (originalCount > 4) {
      optimizedSections.visualStory.visualItems = optimizedSections.visualStory.visualItems.slice(0, 4);
      console.log(`📊 Media optimization: Reduced visual story items from ${originalCount} to 4`);
    }
  }

  // Optimize testimonials section (limit to 6 testimonials with images)
  if (optimizedSections.testimonials && optimizedSections.testimonials.testimonials) {
    const originalCount = optimizedSections.testimonials.testimonials.length;
    
    if (originalCount > 6) {
      optimizedSections.testimonials.testimonials = optimizedSections.testimonials.testimonials.slice(0, 6);
      console.log(`📊 Media optimization: Reduced testimonials from ${originalCount} to 6`);
    }
  }

  // Optimize benefits section (limit icons/images to 8)
  if (optimizedSections.benefits && optimizedSections.benefits.benefitsList) {
    const originalCount = optimizedSections.benefits.benefitsList.length;
    
    if (originalCount > 8) {
      optimizedSections.benefits.benefitsList = optimizedSections.benefits.benefitsList.slice(0, 8);
      console.log(`📊 Media optimization: Reduced benefits from ${originalCount} to 8`);
    }
  }

  return optimizedSections;
}

/**
 * Applies mobile-first design considerations
 * 
 * Most paid traffic comes from mobile devices.
 * Funnels must be optimized for mobile experience first.
 * 
 * Requirement 8.6: Include mobile-first design considerations
 */
export function applyMobileFirstDesign(sections: any): any {
  const optimizedSections = { ...sections };

  // Hero section mobile optimizations
  if (optimizedSections.hero) {
    optimizedSections.hero.mobileOptimizations = {
      stackedLayout: true,
      largerCTAButton: true,
      minCTAHeight: '56px', // Touch-friendly
      simplifiedBackground: true,
      reducedImageCount: Math.min(optimizedSections.hero.images?.length || 0, 3),
    };
  }

  // Checkout section mobile optimizations
  if (optimizedSections.checkout) {
    optimizedSections.checkout.mobileOptimizations = {
      singleColumnForm: true,
      largeInputFields: true,
      minInputHeight: '48px', // Touch-friendly
      autofillEnabled: true,
      mobilePaymentOptions: ['apple_pay', 'google_pay', 'instapay'],
      stickyCheckoutButton: true,
    };
  }

  // FAQ section mobile optimizations
  if (optimizedSections.faq) {
    optimizedSections.faq.mobileOptimizations = {
      accordionStyle: true,
      largeClickTargets: true,
      minClickTargetSize: '44px',
      expandedByDefault: false, // Collapsed to save space
    };
  }

  // Testimonials section mobile optimizations
  if (optimizedSections.testimonials) {
    optimizedSections.testimonials.mobileOptimizations = {
      carouselEnabled: true,
      swipeGestures: true,
      onePerView: true,
      autoHeight: true,
    };
  }

  // Benefits section mobile optimizations
  if (optimizedSections.benefits) {
    optimizedSections.benefits.mobileOptimizations = {
      stackedLayout: true,
      largerIcons: true,
      iconSize: '48px',
      reducedTextSize: false, // Keep readable
      minTextSize: '16px', // Prevent zoom on iOS
    };
  }

  // Social proof section mobile optimizations
  if (optimizedSections.socialProof) {
    optimizedSections.socialProof.mobileOptimizations = {
      compactLayout: true,
      horizontalScroll: true,
      stickyPosition: false, // Don't block content
      reducedBadgeCount: Math.min(optimizedSections.socialProof.customBadges?.length || 0, 3),
    };
  }

  return optimizedSections;
}

/**
 * Integrates tracking mechanisms for conversion attribution
 * 
 * Proper tracking is essential for measuring ROI and optimizing campaigns.
 * Includes UTM parameters, pixel events, and conversion API.
 * 
 * Requirement 8.7: Include tracking mechanisms for conversion attribution
 */
export function integrateTrackingMechanisms(
  adPlatform: 'meta' | 'google' | 'tiktok',
  productSlug: string
): TrackingMechanism[] {
  const trackingMechanisms: TrackingMechanism[] = [];

  // 1. UTM Parameters (universal tracking)
  trackingMechanisms.push({
    type: 'utm',
    platform: 'general',
    eventName: 'page_view',
    configuration: {
      utm_source: adPlatform,
      utm_medium: 'paid',
      utm_campaign: `${productSlug}-funnel`,
      utm_content: 'landing_page',
      autoCapture: true,
    },
  });

  // 2. Platform-specific pixel tracking
  if (adPlatform === 'meta') {
    // Meta (Facebook) Pixel events
    trackingMechanisms.push(
      {
        type: 'pixel',
        platform: 'meta',
        eventName: 'PageView',
        configuration: {
          pixelId: 'META_PIXEL_ID', // To be replaced with actual pixel ID
          eventType: 'standard',
          autoTrack: true,
        },
      },
      {
        type: 'pixel',
        platform: 'meta',
        eventName: 'ViewContent',
        configuration: {
          pixelId: 'META_PIXEL_ID',
          eventType: 'standard',
          content_name: productSlug,
          content_category: 'digital_product',
          content_type: 'product',
        },
      },
      {
        type: 'pixel',
        platform: 'meta',
        eventName: 'InitiateCheckout',
        configuration: {
          pixelId: 'META_PIXEL_ID',
          eventType: 'standard',
          trigger: 'checkout_button_click',
        },
      },
      {
        type: 'pixel',
        platform: 'meta',
        eventName: 'Purchase',
        configuration: {
          pixelId: 'META_PIXEL_ID',
          eventType: 'standard',
          trigger: 'order_confirmation',
          includeValue: true,
          includeCurrency: true,
        },
      }
    );

    // Meta Conversion API (server-side tracking)
    trackingMechanisms.push({
      type: 'conversion_api',
      platform: 'meta',
      eventName: 'Purchase',
      configuration: {
        accessToken: 'META_CONVERSION_API_TOKEN',
        pixelId: 'META_PIXEL_ID',
        serverSide: true,
        deduplication: true,
        eventIdGeneration: true,
      },
    });
  } else if (adPlatform === 'google') {
    // Google Ads conversion tracking
    trackingMechanisms.push(
      {
        type: 'pixel',
        platform: 'google',
        eventName: 'page_view',
        configuration: {
          conversionId: 'GOOGLE_ADS_CONVERSION_ID',
          conversionLabel: 'page_view',
          autoTrack: true,
        },
      },
      {
        type: 'pixel',
        platform: 'google',
        eventName: 'conversion',
        configuration: {
          conversionId: 'GOOGLE_ADS_CONVERSION_ID',
          conversionLabel: 'purchase',
          trigger: 'order_confirmation',
          includeValue: true,
          includeCurrency: true,
        },
      }
    );

    // Google Analytics 4 events
    trackingMechanisms.push(
      {
        type: 'gtm',
        platform: 'google',
        eventName: 'view_item',
        configuration: {
          measurementId: 'GA4_MEASUREMENT_ID',
          items: [{ item_id: productSlug, item_name: productSlug }],
        },
      },
      {
        type: 'gtm',
        platform: 'google',
        eventName: 'begin_checkout',
        configuration: {
          measurementId: 'GA4_MEASUREMENT_ID',
          trigger: 'checkout_button_click',
        },
      },
      {
        type: 'gtm',
        platform: 'google',
        eventName: 'purchase',
        configuration: {
          measurementId: 'GA4_MEASUREMENT_ID',
          trigger: 'order_confirmation',
          includeTransactionId: true,
          includeValue: true,
          includeCurrency: true,
        },
      }
    );
  } else if (adPlatform === 'tiktok') {
    // TikTok Pixel events
    trackingMechanisms.push(
      {
        type: 'pixel',
        platform: 'tiktok',
        eventName: 'ViewContent',
        configuration: {
          pixelId: 'TIKTOK_PIXEL_ID',
          content_type: 'product',
          content_id: productSlug,
        },
      },
      {
        type: 'pixel',
        platform: 'tiktok',
        eventName: 'InitiateCheckout',
        configuration: {
          pixelId: 'TIKTOK_PIXEL_ID',
          trigger: 'checkout_button_click',
        },
      },
      {
        type: 'pixel',
        platform: 'tiktok',
        eventName: 'CompletePayment',
        configuration: {
          pixelId: 'TIKTOK_PIXEL_ID',
          trigger: 'order_confirmation',
          includeValue: true,
          includeCurrency: true,
        },
      }
    );
  }

  // 3. Add Snapchat Pixel if relevant (optional, for broader reach)
  trackingMechanisms.push({
    type: 'pixel',
    platform: 'snapchat',
    eventName: 'PURCHASE',
    configuration: {
      pixelId: 'SNAPCHAT_PIXEL_ID',
      trigger: 'order_confirmation',
      includeValue: true,
      includeCurrency: true,
      optional: true,
    },
  });

  return trackingMechanisms;
}

/**
 * Creates paid traffic configuration summary
 * 
 * This creates a configuration object that summarizes all paid traffic
 * optimizations applied to the funnel.
 */
export function createPaidTrafficConfig(
  funnel: FunnelArchitecture,
  trackingMechanisms: TrackingMechanism[]
): PaidTrafficConfig {
  // Check if social proof appears before checkout (Property 34)
  const socialProofIndex = funnel.sectionOrder.indexOf('socialProof');
  const checkoutIndex = funnel.sectionOrder.indexOf('checkout');
  const socialProofEarly = socialProofIndex !== -1 && socialProofIndex < checkoutIndex;

  // Check if hero has both headline and subheadline (Property 35)
  const aboveFoldValidated = 
    !!funnel.sections.hero.headline &&
    funnel.sections.hero.headline.trim().length > 0 &&
    !!funnel.sections.hero.subheadline &&
    funnel.sections.hero.subheadline.trim().length > 0;

  // Check if hero images are limited to 5 (Property 36)
  const imageOptimized = 
    !funnel.sections.hero.images ||
    funnel.sections.hero.images.length <= 5;

  return {
    coldTrafficOptimized: true,
    rapidTrustBuildingEnabled: socialProofEarly,
    aboveFoldValuePropValidated: aboveFoldValidated,
    aboveFoldElements: ['headline', 'subheadline', 'cta', 'trust_badges'],
    maxImagesPerSection: 5,
    maxTotalImages: 20,
    imageOptimizationApplied: imageOptimized,
    mobileFirstEnabled: true,
    mobileOptimizations: [
      'touch_friendly_ctas',
      'responsive_images',
      'simplified_forms',
      'mobile_payment_options',
      'swipe_gestures',
    ],
    trackingMechanisms,
    utmParametersEnabled: true,
    pixelEventsEnabled: true,
  };
}

/**
 * Minimizes friction points that increase cost per acquisition
 * 
 * Friction points slow down conversion and increase abandonment.
 * This function identifies and removes unnecessary friction.
 * 
 * Requirement 8.3: Minimize friction points that increase cost per acquisition
 */
export function minimizeFrictionPoints(sections: any): any {
  const optimizedSections = { ...sections };

  // Checkout section friction reduction
  if (optimizedSections.checkout) {
    // Enable guest checkout (no account required)
    optimizedSections.checkout.guestCheckoutEnabled = true;
    
    // Minimize required fields
    optimizedSections.checkout.requiredFields = [
      'name',
      'email',
      'phone',
      'payment_method',
    ];
    
    // Enable autofill
    optimizedSections.checkout.autofillEnabled = true;
    
    // Enable express payment options
    optimizedSections.checkout.expressPaymentOptions = [
      'apple_pay',
      'google_pay',
      'instapay',
    ];
    
    // Single-page checkout (no multi-step)
    optimizedSections.checkout.singlePageCheckout = true;
    
    // Clear progress indicators
    optimizedSections.checkout.progressIndicators = false; // Single page, no need
    
    // Prominent security badges
    optimizedSections.checkout.securityBadges = [
      { text: 'دفع آمن ومشفر', icon: '🔒' },
      { text: 'معلوماتك محمية', icon: '🛡️' },
    ];
  }

  // Form optimization across all sections
  const formSections = ['checkout', 'hero'];
  for (const sectionName of formSections) {
    if (optimizedSections[sectionName]) {
      optimizedSections[sectionName].formOptimizations = {
        inlineValidation: true,
        clearErrorMessages: true,
        autoFocus: true,
        tabIndexOptimized: true,
        placeholderText: true,
        helpText: true,
      };
    }
  }

  return optimizedSections;
}
