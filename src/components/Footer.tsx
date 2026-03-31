'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import {
  Mail,
  ArrowUp,
  Sparkles,
} from 'lucide-react';
import { Section } from '@/types';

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
  legal: [
    { name: 'سياسة الخصوصية', href: '/privacy' },
    { name: 'الشروط والأحكام', href: '/terms' },
  ],
};

const socialLinks = [
  { name: 'تيك توك', icon: Tiktok, href: 'https://www.tiktok.com/@rasheqa1', color: 'hover:bg-black' },
];

interface FooterProps {
  sections?: Section[];
}

export default function Footer({ sections: initialSections = [] }: FooterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [sections, setSections] = useState<Section[]>(initialSections);

  // Fetch sections if not provided
  useEffect(() => {
    if (initialSections.length === 0) {
      fetch('/api/sections')
        .then((res) => res.json())
        .then((data) => setSections(data))
        .catch((err) => console.error('Failed to fetch sections:', err));
    }
  }, [initialSections]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={ref} className="relative overflow-hidden">
      {/* Rich Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-[#0a1628] to-[#050d18]" />

      {/* Decorative Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Luxurious Ambient Glow Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Primary glow - top left */}
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-primary-500/15 rounded-full blur-[150px] animate-pulse-slow" />
        {/* Secondary glow - bottom right */}
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-secondary-500/15 rounded-full blur-[130px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        {/* Accent glow - center top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-primary-400/10 to-transparent rounded-full blur-[100px]" />
        {/* Gold accent */}
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[80px]" />
      </div>

      {/* Elegant Top Border */}
      <div className="absolute top-0 left-0 right-0">
        <div className="h-px bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-px" />
      </div>

      {/* Premium Divider with Icon */}
      <div className="relative">
        <div className="container-clinical">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center py-12"
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-700 to-gray-700" />
            <div className="mx-6 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-primary-400" />
              <span className="text-gray-400 text-sm font-medium tracking-widest uppercase">رشيقة</span>
              <Sparkles className="w-5 h-5 text-primary-400" />
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-700 to-gray-700" />
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative container-clinical pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">

          {/* Brand Column - Luxurious */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-5"
          >
            {/* Logo with Glow */}
            <Link href="/" className="inline-flex items-center gap-4 mb-8 group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-500/30 rounded-2xl blur-xl group-hover:bg-primary-500/50 transition-all duration-500" />
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-white to-gray-100 flex items-center justify-center overflow-hidden shadow-2xl shadow-primary-500/20 transition-all duration-500 group-hover:scale-105 group-hover:shadow-primary-500/40">
                  <Image
                    src="/logo.webp"
                    alt="رشيقة"
                    width={64}
                    height={64}
                    className="object-contain p-2"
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

            {/* Contact Cards */}
            <div className="space-y-4">
              <a
                href="mailto:info@rasheqa.shop"
                className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-white/5 to-white/[0.02] border border-white/10 hover:border-primary-500/30 hover:from-primary-500/10 hover:to-primary-500/5 transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-600/30 flex items-center justify-center group-hover:from-primary-500/30 group-hover:to-primary-600/40 transition-all duration-300">
                  <Mail className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <span className="block text-xs text-gray-500 mb-0.5">البريد الإلكتروني</span>
                  <span className="text-white group-hover:text-primary-400 transition-colors">info@rasheqa.shop</span>
                </div>
              </a>
            </div>

            {/* Social Links - Premium Style */}
            <div className="mt-8 mb-8">
              <p className="text-sm text-gray-500 mb-4 font-medium">تابعنا على وسائل التواصل</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 group hover:border-transparent hover:scale-110 ${social.color}`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-200" />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Sections from Database */}
            {sections.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500/20 to-primary-600/30 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary-400" />
                  </div>
                  <h4 className="!text-white font-bold text-lg">البرامج</h4>
                </div>
                <ul className="space-y-4">
                  {sections.slice(0, 4).map((section, index) => (
                    <motion.li
                      key={section.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                    >
                      <Link
                        href={`/sections/${section.slug}`}
                        className="text-gray-400 hover:text-primary-400 transition-all duration-300 inline-flex items-center gap-2 group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-primary-400 group-hover:shadow-lg group-hover:shadow-primary-400/50 transition-all duration-300" />
                        <span className="group-hover:translate-x-1 transition-transform duration-300">{section.nameAr}</span>
                      </Link>
                    </motion.li>
                  ))}
                  {sections.length > 4 && (
                    <motion.li
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 }}
                    >
                      <Link
                        href="#programs"
                        className="text-gray-400 hover:text-primary-400 transition-all duration-300 inline-flex items-center gap-2 group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-primary-400 group-hover:shadow-lg group-hover:shadow-primary-400/50 transition-all duration-300" />
                        <span className="group-hover:translate-x-1 transition-transform duration-300">جميع البرامج</span>
                      </Link>
                    </motion.li>
                  )}
                </ul>
              </motion.div>
            )}

            {/* Legal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="col-span-2 md:col-span-1"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-600/30 flex items-center justify-center">
                  <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="!text-white font-bold text-lg">قانوني</h4>
              </div>
              <ul className="space-y-4">
                {footerLinks.legal.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-all duration-300 inline-flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-amber-400 group-hover:shadow-lg group-hover:shadow-amber-400/50 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Elegant Bottom Bar */}
      <div className="relative">
        {/* Decorative Lines */}
        <div className="absolute top-0 left-0 right-0">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
          <div className="h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent mt-px" />
        </div>

        <div className="container-clinical py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-400 to-secondary-400 animate-pulse" />
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} <span className="text-gray-400">رشيقة</span>. جميع الحقوق محفوظة.
              </p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              onClick={scrollToTop}
              className="flex items-center gap-3 text-sm text-gray-500 hover:text-white transition-all duration-300 group"
              aria-label="العودة للأعلى"
            >
              <span className="group-hover:text-primary-400 transition-colors">العودة للأعلى</span>
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary-500/50 group-hover:from-primary-500/20 group-hover:to-primary-500/10 transition-all duration-500 group-hover:scale-110">
                <ArrowUp className="w-4 h-4 group-hover:text-primary-400 transition-colors duration-200 group-hover:-translate-y-0.5" />
                <div className="absolute inset-0 rounded-xl bg-primary-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[100px] bg-gradient-to-t from-primary-500/10 to-transparent blur-[60px] pointer-events-none" />
    </footer>
  );
}