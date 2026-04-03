/**
 * Type definitions for the Advanced Funnel Intelligence System
 * 
 * This module contains all TypeScript interfaces and types used across
 * the psychological analysis, angle generation, funnel architecture,
 * and seed script generation engines.
 */

// ============================================================================
// Product Input Types
// ============================================================================

export interface ProductInput {
  slug: string;
  nameAr: string;
  shortDescAr: string;
  longDescAr: string;
  taglineAr: string;
  priceAmount: number;
  compareAtPrice?: number;
  benefitsListAr: string[];
  whoItsForAr: string;
  category: 'premium' | 'entry';
  coverImageUrl?: string;
  previewImages?: string[];
  averageRating?: number;
  reviewCount?: number;
}

// ============================================================================
// Psychological Analysis Types
// ============================================================================

export type DesireType = 'status' | 'transformation' | 'belonging' | 'achievement' | 'security';
export type FearType = 'failure' | 'judgment' | 'health_risk' | 'wasted_money' | 'time_loss';
export type BiasType = 'scarcity' | 'loss_aversion' | 'social_proof' | 'authority' | 'reciprocity' | 'commitment';
export type IntensityLevel = 'high' | 'medium' | 'low';
export type SeverityLevel = 'high' | 'medium' | 'low';

export interface CoreDesire {
  type: DesireType;
  description: string;
  intensity: IntensityLevel;
}

export interface CoreFear {
  type: FearType;
  description: string;
  intensity: IntensityLevel;
}

export interface ApplicableBias {
  bias: BiasType;
  application: string;
}

export interface Objection {
  objection: string;
  severity: SeverityLevel;
  neutralizationStrategy: string;
}

export interface BeliefGap {
  currentBelief: string;
  desiredBelief: string;
  bridgeStrategy: string;
}

export interface PsychologicalProfile {
  productSlug: string;
  
  // Core Psychological Drivers
  coreDesires: CoreDesire[];
  coreFears: CoreFear[];
  
  // Pain Points
  explicitPainPoints: string[];
  latentPainPoints: string[];
  
  // Decision-Making Factors
  applicableBiases: ApplicableBias[];
  
  // Purchase Barriers
  objections: Objection[];
  beliefGaps: BeliefGap[];
}

// ============================================================================
// Angle Generation Types
// ============================================================================

export type AngleType = 'transformation' | 'contrarian' | 'urgency' | 'social_proof' | 'authority' | 'identity';
export type AwarenessStage = 'unaware' | 'problem_aware' | 'solution_aware' | 'product_aware' | 'most_aware';
export type ConversionImpact = 'high' | 'medium' | 'low';

export interface MarketingAngle {
  angleId: string;
  angleName: string;
  angleType: AngleType;
  
  // Targeting
  awarenessStage: AwarenessStage;
  targetAudienceSegment: string;
  
  // Messaging
  coreMessage: string;
  emotionalTriggers: string[];
  
  // Ad Creative
  adHook: string;
  adBodyCopy: string;
  adCTA: string;
  
  // Landing Page
  landingPageHeadline: string;
  landingPageSubheadline: string;
  
  // Conversion Potential
  estimatedConversionImpact: ConversionImpact;
  differentiationScore: number; // 1-10
  
  // Psychological Alignment
  primaryDesire: string;
  primaryFear: string;
  primaryBias: string;
}

export interface CrossSellAngle {
  targetProductSlug: string;
  angleId: string;
}

export interface AngleSet {
  productSlug: string;
  angles: MarketingAngle[];
  recommendedPrimaryAngle: string; // angleId
  crossSellAngles: CrossSellAngle[];
}

export interface AngleGenerationInput {
  psychologicalProfile: PsychologicalProfile;
  product: ProductInput;
}

// ============================================================================
// Funnel Architecture Types
// ============================================================================

export type FunnelType = 'vsl' | 'long_form' | 'tripwire' | 'webinar' | 'application';
export type AdPlatform = 'meta' | 'google' | 'tiktok';
export type LandingPageType = 'squeeze' | 'sales' | 'vsl' | 'quiz';
export type BgType = 'gradient' | 'image' | 'video';
export type ConversionMechanismType = 'scarcity_timer' | 'social_proof_popup' | 'exit_intent' | 'guarantee_badge' | 'testimonial_carousel';
export type TrustElementType = 'social_proof' | 'authority' | 'guarantee' | 'risk_reversal';

export interface EntryPoint {
  adPlatform: AdPlatform;
  adHook: string;
  landingPageType: LandingPageType;
}

export interface HeroSection {
  enabled: boolean;
  headline: string;
  subheadline: string;
  ctaText: string;
  images: string[];
  bgType: BgType;
  bgValue: string;
}

export interface ProductDetailsSection {
  enabled: boolean;
  headline: string;
  content: string;
  specifications: { label: string; value: string }[];
}

export interface VisualStorySection {
  enabled: boolean;
  headline: string;
  visualItems: { imageUrl: string; caption: string; ctaText: string }[];
}

export interface BenefitsSection {
  enabled: boolean;
  headline: string;
  benefitsList: { icon: string; title: string; description: string }[];
}

export interface SocialProofSection {
  enabled: boolean;
  purchaseCount: number;
  verifiedBuyers: number;
  showStarRating: boolean;
  customBadges: { text: string; color: string; icon: string }[];
}

export interface TestimonialsSection {
  enabled: boolean;
  headline: string;
  testimonials: { name: string; avatar: string; quote: string; rating: number }[];
}

export interface FAQSection {
  enabled: boolean;
  headline: string;
  faqItems: { question: string; answer: string }[];
}

export interface CheckoutSection {
  enabled: boolean;
  headline: string;
  subheadline: string;
  promoCodesEnabled: boolean;
}

export interface FinalCTASection {
  enabled: boolean;
  headline: string;
  subheadline: string;
  buttonText: string;
}

export interface FunnelSections {
  hero: HeroSection;
  productDetails: ProductDetailsSection;
  visualStory: VisualStorySection;
  benefits: BenefitsSection;
  socialProof: SocialProofSection;
  testimonials: TestimonialsSection;
  faq: FAQSection;
  checkout: CheckoutSection;
  finalCTA: FinalCTASection;
}

export interface ConversionMechanism {
  stage: string;
  mechanism: ConversionMechanismType;
  configuration: Record<string, any>;
}

export interface TrustElement {
  type: TrustElementType;
  placement: string;
  content: string;
}

export interface ObjectionHandling {
  objection: string;
  placementSection: string;
  handlingCopy: string;
}

export interface PostPurchaseFlow {
  upsellProductSlug?: string;
  upsellOffer: string;
  downsellProductSlug?: string;
  downsellOffer: string;
}

export interface FunnelStyling {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
}

export interface FunnelSEO {
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
}

export interface FunnelArchitecture {
  productSlug: string;
  funnelSlug: string;
  funnelType: FunnelType;
  
  // Entry Point
  entryPoint: EntryPoint;
  
  // Funnel Sections
  sections: FunnelSections;
  
  // Section Order
  sectionOrder: string[];
  
  // Conversion Mechanisms
  conversionMechanisms: ConversionMechanism[];
  
  // Trust Elements
  trustElements: TrustElement[];
  
  // Objection Handling
  objectionHandling: ObjectionHandling[];
  
  // Upsell/Downsell Flow
  postPurchaseFlow: PostPurchaseFlow;
  
  // Styling
  styling: FunnelStyling;
  
  // SEO
  seo: FunnelSEO;
}

export interface FunnelDesignInput {
  product: ProductInput;
  psychologicalProfile: PsychologicalProfile;
  primaryAngle: MarketingAngle;
  alternativeAngles: MarketingAngle[];
  allProducts?: ProductInput[]; // For cross-sell and upsell logic
}

// ============================================================================
// Seed Script Generation Types
// ============================================================================

export interface SeedGenerationInput {
  funnelArchitectures: FunnelArchitecture[];
  products: ProductInput[];
}

export interface SeedScript {
  scriptContent: string; // Complete TypeScript code
  fileName: string;
  dependencies: string[];
}

// ============================================================================
// Internal Analysis Types
// ============================================================================

export type InsightCategory = 'desire' | 'fear' | 'pain_point' | 'objection' | 'bias' | 'belief_gap';
export type InsightSource = 'explicit' | 'inferred';

export interface PsychologicalInsight {
  category: InsightCategory;
  content: string;
  intensity: IntensityLevel;
  source: InsightSource;
  applicableAngles: string[];
}

export type ConversionElementType = 'headline' | 'subheadline' | 'body_copy' | 'cta' | 'social_proof' | 'guarantee' | 'faq';

export interface ConversionElement {
  type: ConversionElementType;
  content: string;
  psychologicalTrigger: string;
  placementSection: string;
  priority: number;
}

// ============================================================================
// Error Types
// ============================================================================

export class InvalidProductDataError extends Error {
  constructor(message: string, public productSlug?: string, public missingFields?: string[]) {
    super(message);
    this.name = 'InvalidProductDataError';
  }
}

export class InvalidPriceError extends Error {
  constructor(message: string, public productSlug: string) {
    super(message);
    this.name = 'InvalidPriceError';
  }
}

export class PsychologicalAnalysisError extends Error {
  constructor(message: string, public productSlug: string, public isPartial: boolean = false) {
    super(message);
    this.name = 'PsychologicalAnalysisError';
  }
}

export class AngleGenerationError extends Error {
  constructor(message: string, public productSlug: string, public isFallback: boolean = false) {
    super(message);
    this.name = 'AngleGenerationError';
  }
}

export class FunnelDesignError extends Error {
  constructor(message: string, public productSlug: string, public isMinimal: boolean = false) {
    super(message);
    this.name = 'FunnelDesignError';
  }
}

export class SeedScriptGenerationError extends Error {
  constructor(message: string, public syntaxDetails?: string) {
    super(message);
    this.name = 'SeedScriptGenerationError';
  }
}

export class SchemaValidationError extends Error {
  constructor(message: string, public fieldMismatches?: string[]) {
    super(message);
    this.name = 'SchemaValidationError';
  }
}
