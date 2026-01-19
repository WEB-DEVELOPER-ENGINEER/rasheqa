'use client';

import { useRef, useEffect } from 'react';
import FunnelHero from '@/components/funnel/FunnelHero';
import FunnelCheckout from '@/components/funnel/FunnelCheckout';
import FunnelProductDetails from '@/components/funnel/FunnelProductDetails';
import FunnelVisualStorySection from '@/components/funnel/FunnelVisualStory';
import FunnelBenefits from '@/components/funnel/FunnelBenefits';
import FunnelSocialProof from '@/components/funnel/FunnelSocialProof';
import FunnelTestimonials from '@/components/funnel/FunnelTestimonials';
import FunnelFAQSection from '@/components/funnel/FunnelFAQ';
import type { ProductFunnel, FunnelProduct } from '@/types/funnel';

interface FunnelPageClientProps {
  funnel: ProductFunnel;
  product: FunnelProduct;
}

export default function FunnelPageClient({ funnel, product }: FunnelPageClientProps) {
  const checkoutRef = useRef<HTMLDivElement>(null);
  // Track page view and product view
  useEffect(() => {
    import('@/lib/analytics').then((mod) => {
      mod.default.pageView(funnel.heroHeadline || product.nameAr);
      mod.default.viewContent({ id: product.id, name: product.nameAr, price: product.priceAmount });
    }).catch(() => { });
  }, [funnel, product]);

  const scrollToCheckout = () => {
    checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
    // Track user initiating checkout from CTA
    import('@/lib/analytics').then((mod) => mod.default.initiateCheckout({ id: product.id, name: product.nameAr, price: product.priceAmount })).catch(() => { });
  };

  // Parse JSON arrays safely
  const benefits = funnel.benefitsList || [];
  const testimonials = funnel.testimonials || [];
  const faqItems = funnel.faqItems || [];
  const customBadges = funnel.customBadges || [];
  const visualItems = funnel.visualItems || [];

  return (
    <main className="min-h-screen bg-white" dir="rtl">
      {/* Hero Section */}
      {funnel.heroEnabled && (
        <FunnelHero
          funnel={funnel}
          product={product}
          onCtaClick={scrollToCheckout}
        />
      )}

      {/* Social Proof - Inline style near top */}
      {funnel.socialProofEnabled && (
        <FunnelSocialProof
          purchaseCount={funnel.purchaseCount}
          verifiedBuyers={funnel.verifiedBuyers}
          averageRating={product.averageRating || 4.8}
          totalReviews={product.reviewCount}
          badges={customBadges}
          config={{
            showRating: funnel.showStarRating,
            showVerifiedBadge: true,
            style: 'inline',
          }}
        />
      )}

      {/* Product Details */}
      {funnel.detailsEnabled && (
        <FunnelProductDetails
          product={{
            nameAr: product.nameAr,
            descriptionAr: product.longDescAr,
            shortDescAr: product.shortDescAr,
            benefitsListAr: product.benefitsListAr || undefined,
            whoItsForAr: product.whoItsForAr || undefined,
          }}
          config={{
            title: funnel.detailsHeadline || undefined,
            showSpecs: true,
            showBenefitsList: true,
            showWhoItsFor: true,
          }}
        />
      )}

      {/* Visual Storytelling */}
      {funnel.visualsEnabled && visualItems.length > 0 && (
        <FunnelVisualStorySection
          stories={visualItems.map((item, index) => ({
            id: String(index),
            imageUrl: item.imageUrl,
            title: item.caption || '',
            caption: item.caption,
            order: index + 1,
          }))}
          config={{
            title: funnel.visualsHeadline || undefined,
            ctaText: 'احصل عليه الآن',
            layout: 'masonry',
          }}
        />
      )}

      {/* Benefits Section */}
      {funnel.benefitsEnabled && benefits.length > 0 && (
        <FunnelBenefits
          benefits={benefits}
          config={{
            title: funnel.benefitsHeadline || undefined,
            layout: 'grid',
            showNumbers: true,
          }}
        />
      )}

      {/* Social Proof - Banner style */}
      {funnel.socialProofEnabled && (
        <FunnelSocialProof
          purchaseCount={funnel.purchaseCount}
          verifiedBuyers={funnel.verifiedBuyers}
          averageRating={product.averageRating || 4.8}
          totalReviews={product.reviewCount}
          badges={customBadges}
          config={{
            title: 'انضم لآلاف العملاء السعداء',
            showRating: funnel.showStarRating,
            showVerifiedBadge: true,
            showLiveCounter: true,
            style: 'banner',
          }}
        />
      )}

      {/* Testimonials */}
      {funnel.testimonialsEnabled && testimonials.length > 0 && (
        <FunnelTestimonials
          testimonials={testimonials}
          config={{
            title: funnel.testimonialsHeadline || undefined,
            layout: 'carousel',
            autoPlay: true,
            autoPlayInterval: 5000,
          }}
        />
      )}

      {/* FAQ */}
      {funnel.faqEnabled && faqItems.length > 0 && (
        <FunnelFAQSection
          faqs={faqItems}
          config={{
            title: funnel.faqHeadline || undefined,
            layout: 'accordion',
            showContact: true,
            contactEmail: 'info@rasheqa.shop',
          }}
        />
      )}

      {/* Checkout Section */}
      {funnel.checkoutEnabled && (
        <FunnelCheckout
          funnel={funnel}
          product={product}
          checkoutRef={checkoutRef}
        />
      )}
    </main>
  );
}
