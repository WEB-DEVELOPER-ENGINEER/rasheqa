'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { 
  Heart, 
  Mail,
  Instagram, 
  Facebook, 
  Twitter,
  Download,
  Star,
  Shield,
  CheckCircle,
  ArrowUp,
  Sparkles
} from 'lucide-react';

const footerLinks = {
  products: [
    { name: 'برامج إنقاص الوزن', href: '#programs' },
    { name: 'أدلة الحياة الصحية', href: '#programs' },
    { name: 'كتب الوصفات', href: '#programs' },
    { name: 'جميع البرامج', href: '#programs' },
  ],
  company: [
    { name: 'عن رشيقة', href: '#features' },
    { name: 'آراء العملاء', href: '#testimonials' },
    { name: 'الأسئلة الشائعة', href: '#faq' },
  ],
  legal: [
    { name: 'سياسة الخصوصية', href: '/privacy' },
    { name: 'الشروط والأحكام', href: '/terms' },
    { name: 'سياسة الاسترجاع', href: '/refund-policy' },
  ],
};

const socialLinks = [
  { name: 'فيسبوك', icon: Facebook, href: 'https://facebook.com/rasheqa' },
  { name: 'انستجرام', icon: Instagram, href: 'https://instagram.com/rasheqa' },
  { name: 'تويتر', icon: Twitter, href: 'https://twitter.com/rasheqa' },
];

const trustBadges = [
  { icon: Download, text: 'وصول فوري', subtext: 'خلال دقائق' },
  { icon: Star, text: 'تقييم 4.9/5', subtext: '+1,200 تقييم' },
  { icon: CheckCircle, text: 'ضمان 30 يوم', subtext: 'استرجاع كامل' },
  { icon: Shield, text: 'دفع آمن', subtext: 'مشفر 100%' },
];

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={ref} className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-600/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      {/* Trust Bar */}
      <div className="relative border-b border-gray-800/50">
        <div className="container-clinical py-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {trustBadges.map((badge, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/30 border border-gray-800/50 hover:border-primary-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center flex-shrink-0">
                  <badge.icon className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <span className="block text-sm font-semibold text-white">{badge.text}</span>
                  <span className="text-xs text-gray-500">{badge.subtext}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-clinical py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg shadow-primary-500/20 transition-transform group-hover:scale-105 overflow-hidden">
                <Image
                  src="/logo.webp"
                  alt="رشيقة - شعار العلامة التجارية"
                  width={56}
                  height={56}
                  className="object-contain p-1.5"
                />
              </div>
              <div>
                <span className="text-2xl font-bold text-white">رشيقة</span>
                <span className="block text-sm text-gray-400">صحة • حياة • تميز</span>
              </div>
            </Link>
            
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
              منصة رقمية متخصصة في تقديم برامج تغذية وأدلة صحية 
              مبنية على أسس علمية، مصممة لمساعدتك على تحقيق أهدافك الصحية.
            </p>

            {/* Email */}
            <a 
              href="mailto:info@rasheqa.shop" 
              className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-800 hover:border-primary-500/50 hover:bg-gray-800 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <span className="block text-xs text-gray-500">تواصل معنا</span>
                <span className="text-white group-hover:text-primary-400 transition-colors">info@rasheqa.shop</span>
              </div>
            </a>

            {/* Social Links */}
            <div className="mt-8">
              <p className="text-sm text-gray-500 mb-4">تابعنا على</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-gray-800/50 border border-gray-800 flex items-center justify-center hover:bg-primary-600 hover:border-primary-600 transition-all group"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Products Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-400" />
              البرامج
            </h4>
            <ul className="space-y-4">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-primary-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Heart className="w-4 h-4 text-primary-400" />
              رشيقة
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-primary-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary-400" />
              قانوني
            </h4>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-primary-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter hint */}
            <div className="mt-8 p-4 rounded-xl bg-gradient-to-l from-primary-500/10 to-secondary-500/10 border border-primary-500/20">
              <p className="text-sm text-gray-400 mb-2">
                📧 اشترك في نشرتنا البريدية
              </p>
              <p className="text-xs text-gray-500">
                احصل على نصائح صحية ومحتوى حصري
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800/50 relative">
        <div className="container-clinical py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} رشيقة. جميع الحقوق محفوظة.
            </p>
            
            <p className="text-gray-500 text-sm flex items-center gap-2">
              <Shield className="w-4 h-4" />
              محتوى محمي - حقوق الملكية الفكرية
            </p>
            
            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-400 transition-colors group"
            >
              <span>العودة للأعلى</span>
              <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                <ArrowUp className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
