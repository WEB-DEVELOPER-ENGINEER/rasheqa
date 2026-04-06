// Funnel Types for Product Funnel Pages

export interface FunnelHeroImage {
  url: string;
  alt: string;
  priority?: boolean;
}

export interface FunnelSpecification {
  label: string;
  value: string;
  icon?: string;
}

export interface FunnelVisualItem {
  id: string;
  imageUrl: string;
  title: string;
  caption: string;
  order: number;
  aspectRatio?: string;
}

export interface FunnelBenefit {
  icon: string;
  title: string;
  description: string;
}

export interface FunnelBadge {
  text: string;
  icon?: string;
  variant?: 'success' | 'warning' | 'info' | 'default';
}

export interface FunnelTestimonial {
  name: string;
  avatar?: string;
  quote: string;
  rating?: number;
  location?: string;
  verified?: boolean;
}

export interface TestimonialImage {
  id: string;
  url: string;
  alt: string;
  order: number;
  uploadedAt?: string;
}

export interface FunnelFAQ {
  question: string;
  answer: string;
}

export interface ProductFunnel {
  id: string;
  productId: string;
  slug: string;
  isActive: boolean;
  
  // Hero Section
  heroEnabled: boolean;
  heroHeadline: string | null;
  heroSubheadline: string | null;
  heroCtaText: string | null;
  heroImages: FunnelHeroImage[] | null;
  heroBgType: 'gradient' | 'image' | 'video';
  heroBgValue: string | null;
  
  // Checkout Section
  checkoutEnabled: boolean;
  checkoutHeadline: string | null;
  checkoutSubheadline: string | null;
  promoCodesEnabled: boolean;
  
  // Product Details Section  
  detailsEnabled: boolean;
  detailsHeadline: string | null;
  detailsContent: string | null;
  specifications: FunnelSpecification[] | null;
  
  // Visual Storytelling Section (رحلة التحول)
  visualsEnabled: boolean;
  visualsHeadline: string | null;
  visualsSubtitle: string | null;
  visualItems: FunnelVisualItem[] | null;
  visualsCtaText: string | null;
  visualsLayout: string;
  visualsBgColor: string | null;
  
  // Benefits Section
  benefitsEnabled: boolean;
  benefitsHeadline: string | null;
  benefitsList: FunnelBenefit[] | null;
  
  // Social Proof Section
  socialProofEnabled: boolean;
  purchaseCount: number;
  verifiedBuyers: number;
  showStarRating: boolean;
  customBadges: FunnelBadge[] | null;
  
  // Testimonials Section
  testimonialsEnabled: boolean;
  testimonialsHeadline: string | null;
  testimonials: FunnelTestimonial[] | null;
  testimonialImages: TestimonialImage[] | null;
  
  // FAQ Section
  faqEnabled: boolean;
  faqHeadline: string | null;
  faqItems: FunnelFAQ[] | null;
  
  // Final CTA Section
  finalCtaEnabled: boolean;
  finalCtaHeadline: string | null;
  finalCtaSubheadline: string | null;
  finalCtaButtonText: string | null;
  
  // Section Order
  sectionOrder: string[] | null;
  
  // Styling
  primaryColor: string | null;
  secondaryColor: string | null;
  fontFamily: string | null;
  
  // SEO
  metaTitle: string | null;
  metaDescription: string | null;
  ogImage: string | null;
  
  createdAt: Date;
  updatedAt: Date;
}

export interface FunnelProduct {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string | null;
  shortDescAr: string;
  longDescAr: string;
  taglineAr: string | null;
  benefitsListAr: string[] | null;
  whoItsForAr: string | null;
  priceAmount: number;
  priceCurrency: string;
  compareAtPrice: number | null;
  coverImageUrl: string | null;
  previewImages: string[] | null;
  averageRating: number | null;
  reviewCount: number;
}

export interface FunnelPageData {
  funnel: ProductFunnel;
  product: FunnelProduct;
}

// Default section order
export const DEFAULT_SECTION_ORDER = [
  'hero',
  'social-proof',
  'checkout',
  'benefits',
  'details',
  'visuals',
  'testimonials',
  'faq',
  'final-cta',
];

// Icon mappings for benefits
export const BENEFIT_ICONS: Record<string, string> = {
  'check': 'CheckCircle',
  'star': 'Star',
  'shield': 'Shield',
  'zap': 'Zap',
  'heart': 'Heart',
  'clock': 'Clock',
  'download': 'Download',
  'book': 'BookOpen',
  'award': 'Award',
  'target': 'Target',
  'sparkles': 'Sparkles',
  'users': 'Users',
};
