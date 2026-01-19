'use client';

import { memo, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Mail,
  ArrowUp,
  Sparkles
} from 'lucide-react';
import { useOptimizedInView } from '@/hooks/useOptimizedInView';

const Tiktok = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const footerLinks = {
  products: [
    { name: 'برامج إنقاص الوزن', href: '#programs' },
    { name: 'أدلة الحياة الصحية', href: '#programs' },
    { name: 'كتب الوصفات', href: '#programs' },
    { name: 'جميع البرامج', href: '#programs' },
  ],
  legal: [
    { name: 'سياسة الخصوصية', href: '/privacy' },
    { name: 'الشروط والأحكام', href: '/terms' },
  ],
};

const socialLinks = [
  { name: 'تيك توك', icon: Tiktok, href: 'https://www.tiktok.com/@rasheqa1', color: 'hover:bg-black' },
];

// Memoized link list
const FooterLinkList = memo(function FooterLinkList({
  links,
  hoverColor
}: {
  links: { name: string; href: string }[];
  hoverColor: string;
}) {
  return (
    <ul className="space-y-4">
      {links.map((link) => (
        <li key={link.name}>
          <Link
            href={link.href}
            className={`text-gray-400 ${hoverColor} transition-colors duration-200 inline-flex items-center gap-2 group`}
          >
            <span className={`w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-current transition-colors duration-200`} />
            <span className="group-hover:translate-x-1 transition-transform duration-200">{link.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
});

// Memoized brand section
const BrandSection = memo(function BrandSection() {
  return (
    <div className="lg:col-span-5">
      {/* Logo */}
      <Link href="/" className="inline-flex items-center gap-4 mb-8 group">
        <div className="relative">
          <div className="absolute inset-0 bg-primary-500/30 rounded-2xl blur-xl group-hover:bg-primary-500/50 transition-all duration-300" />
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-white to-gray-100 flex items-center justify-center overflow-hidden shadow-2xl shadow-primary-500/20 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo.webp"
              alt="رشيقة"
              width={64}
              height={64}
              className="object-contain p-2"
              loading="lazy"
            />
          </div>
        </div>
        <div>
          <span className="text-3xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">رشيقة</span>
          <span className="block text-sm text-primary-400/80 font-medium mt-1">صحة • حياة • تميز</span>
        </div>
      </Link>

      <p className="text-gray-400 leading-relaxed mb-8 max-w-md text-base">
        منصة رقمية متخصصة في تقديم برامج تغذية وأدلة صحية مبنية على أسس علمية،
        مصممة لمساعدتك على تحقيق أهدافك الصحية والوصول إلى أفضل نسخة من نفسك.
      </p>

      {/* Contact */}
      <div className="space-y-4">
        <a
          href="mailto:info@rasheqa.shop"
          className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-white/5 to-white/[0.02] border border-white/10 hover:border-primary-500/30 hover:from-primary-500/10 hover:to-primary-500/5 transition-colors duration-300 group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-600/30 flex items-center justify-center group-hover:from-primary-500/30 group-hover:to-primary-600/40 transition-colors duration-200">
            <Mail className="w-5 h-5 text-primary-400" />
          </div>
          <div>
            <span className="block text-xs text-gray-500 mb-0.5">البريد الإلكتروني</span>
            <span className="text-white group-hover:text-primary-400 transition-colors duration-200">info@rasheqa.shop</span>
          </div>
        </a>
      </div>

      {/* Social Links */}
      <div className="mt-8 mb-8">
        <p className="text-sm text-gray-500 mb-4 font-medium">تابعنا على وسائل التواصل</p>
        <div className="flex gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`relative w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-200 group hover:border-transparent hover:scale-110 ${social.color}`}
              aria-label={social.name}
            >
              <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-200" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
});

export default function Footer() {
  // Use optimized IntersectionObserver-based hook
  const { ref, isInView } = useOptimizedInView({ once: true, threshold: 0.1 });

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <footer ref={ref as React.RefObject<HTMLElement>} role="contentinfo" className="relative overflow-hidden">
      {/* Rich Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-[#0a1628] to-[#050d18]" />

      {/* Decorative Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Ambient Glow - reduced and hidden on mobile */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden md:block">
        <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-primary-500/8 rounded-full blur-[80px]" />
        <div className="absolute -bottom-40 -right-40 w-[300px] h-[300px] bg-secondary-500/8 rounded-full blur-[80px]" />
      </div>

      {/* Elegant Top Border */}
      <div className="absolute top-0 left-0 right-0">
        <div className="h-px bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
      </div>

      {/* Premium Divider - CSS animation */}
      <div className="relative">
        <div className="container-clinical">
          <div
            className="flex items-center justify-center py-12 transition-opacity duration-500"
            style={{ opacity: isInView ? 1 : 0 }}
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-700 to-gray-700" />
            <div className="mx-6 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-primary-400" />
              <span className="text-gray-400 text-sm font-medium tracking-widest uppercase">رشيقة</span>
              <Sparkles className="w-5 h-5 text-primary-400" />
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-700 to-gray-700" />
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative container-clinical pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          {/* Brand Column - CSS animation */}
          <div
            className="transition-all duration-500 ease-out"
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            <BrandSection />
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Products - CSS animation */}
            <div
              className="transition-all duration-500 ease-out"
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '100ms',
              }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500/20 to-primary-600/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary-400" />
                </div>
                <h4 className="!text-white font-bold text-lg">البرامج</h4>
              </div>
              <FooterLinkList links={footerLinks.products} hoverColor="hover:text-primary-400" />
            </div>

            {/* Legal - CSS animation */}
            <div
              className="col-span-2 md:col-span-1 transition-all duration-500 ease-out"
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '150ms',
              }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-600/30 flex items-center justify-center">
                  <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="!text-white font-bold text-lg">قانوني</h4>
              </div>
              <FooterLinkList links={footerLinks.legal} hoverColor="hover:text-amber-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
        </div>

        <div className="container-clinical py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div
              className="flex items-center gap-3 transition-opacity duration-400"
              style={{
                opacity: isInView ? 1 : 0,
                transitionDelay: '200ms',
              }}
            >
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-400 to-secondary-400" />
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} <span className="text-gray-400">رشيقة</span>. جميع الحقوق محفوظة.
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-3 text-sm text-gray-500 hover:text-white transition-colors duration-200 group"
              style={{
                opacity: isInView ? 1 : 0,
                transitionDelay: '250ms',
              }}
              aria-label="العودة للأعلى"
            >
              <span className="group-hover:text-primary-400 transition-colors duration-200">العودة للأعلى</span>
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary-500/50 group-hover:from-primary-500/20 group-hover:to-primary-500/10 transition-colors duration-200 group-hover:scale-110">
                <ArrowUp className="w-4 h-4 group-hover:text-primary-400 transition-colors duration-200" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
