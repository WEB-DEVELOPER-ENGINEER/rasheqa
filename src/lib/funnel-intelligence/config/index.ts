/**
 * Configuration for the Advanced Funnel Intelligence System
 */

export const FUNNEL_INTELLIGENCE_CONFIG = {
  // Property-based testing configuration
  testing: {
    minIterations: 100,
    enableShrinking: true,
    randomSeed: undefined, // Set to a number for reproducible tests
  },

  // Performance targets
  performance: {
    maxProcessingTimePerProduct: 10000, // 10 seconds
    maxTotalProcessingTime: 30000, // 30 seconds
    maxMemoryUsageMB: 500,
  },

  // Analysis configuration
  analysis: {
    minAnglesPerProduct: 5,
    maxAnglesPerProduct: 10,
    minDesireCategories: 1,
    minFearCategories: 1,
    minBiases: 1,
  },

  // Copy generation configuration
  copy: {
    minHeadlineLength: 10,
    minBodyCopyLength: 50,
    minAdHookLength: 20,
    minObjectionHandlingLength: 30,
    minTestimonialQuoteLength: 20,
    maxHeroImages: 5,
  },

  // Arabic language validation
  arabic: {
    unicodeRangeStart: 0x0600,
    unicodeRangeEnd: 0x06ff,
  },

  // Social proof defaults
  socialProof: {
    entryProductPurchaseCount: 150,
    entryProductVerifiedBuyers: 120,
    premiumProductPurchaseCount: 300,
    premiumProductVerifiedBuyers: 250,
  },

  // Styling defaults
  styling: {
    primaryColor: '#10b981', // Green
    secondaryColor: '#3b82f6', // Blue
    fontFamily: 'Cairo, sans-serif',
  },
};

export type FunnelIntelligenceConfig = typeof FUNNEL_INTELLIGENCE_CONFIG;
