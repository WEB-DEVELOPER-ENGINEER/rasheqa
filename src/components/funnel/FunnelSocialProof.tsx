'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { 
  Star,
  Users,
  ShieldCheck,
  TrendingUp,
  Award,
  CheckCircle2,
  Heart,
  ThumbsUp,
  Flame
} from 'lucide-react';
import type { FunnelBadge } from '@/types/funnel';

interface FunnelSocialProofProps {
  purchaseCount?: number;
  verifiedBuyers?: number;
  averageRating?: number;
  totalReviews?: number;
  badges?: FunnelBadge[];
  config?: {
    title?: string;
    showLiveCounter?: boolean;
    showRating?: boolean;
    showVerifiedBadge?: boolean;
    backgroundColor?: string;
    style?: 'banner' | 'floating' | 'inline';
  };
}

function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(count, value, { duration });
    const unsubscribe = rounded.on('change', (v) => setDisplayValue(v));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [count, value, duration, rounded]);

  return (
    <span className="tabular-nums">
      {new Intl.NumberFormat('ar-EG').format(displayValue)}
    </span>
  );
}

const badgeIconMap: Record<string, React.ReactNode> = {
  'star': <Star className="w-4 h-4" />,
  'award': <Award className="w-4 h-4" />,
  'shield': <ShieldCheck className="w-4 h-4" />,
  'trending': <TrendingUp className="w-4 h-4" />,
  'heart': <Heart className="w-4 h-4" />,
  'check': <CheckCircle2 className="w-4 h-4" />,
  'thumbs': <ThumbsUp className="w-4 h-4" />,
  'fire': <Flame className="w-4 h-4" />,
};

const badgeStyles: Record<string, string> = {
  success: 'bg-green-100 text-green-800 border-green-200',
  warning: 'bg-amber-100 text-amber-800 border-amber-200',
  info: 'bg-blue-100 text-blue-800 border-blue-200',
  default: 'bg-gray-100 text-gray-800 border-gray-200',
};

export default function FunnelSocialProof({
  purchaseCount = 0,
  verifiedBuyers = 0,
  averageRating = 4.8,
  totalReviews = 0,
  badges = [],
  config
}: FunnelSocialProofProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  const bgColor = config?.backgroundColor || 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900';
  const style = config?.style || 'banner';

  // Generate star rating display
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star 
        key={i} 
        className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`}
      />
    ));
  };

  if (style === 'floating') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-20 left-4 z-40 bg-white rounded-2xl shadow-2xl shadow-gray-300/50 border border-gray-200 p-4 max-w-xs"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">
              <AnimatedCounter value={purchaseCount} /> عملية شراء
            </p>
            <p className="text-xs text-gray-500">في آخر 30 يوم</p>
          </div>
        </div>
        {config?.showRating && (
          <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
            <div className="flex">{renderStars(averageRating)}</div>
            <span className="text-sm text-gray-600">{averageRating} من 5</span>
          </div>
        )}
      </motion.div>
    );
  }

  if (style === 'inline') {
    return (
      <section ref={sectionRef} className="py-8 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {/* Rating */}
            {config?.showRating && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2"
              >
                <div className="flex">{renderStars(averageRating)}</div>
                <span className="text-gray-600">
                  {averageRating} ({new Intl.NumberFormat('ar-EG').format(totalReviews)} تقييم)
                </span>
              </motion.div>
            )}

            {/* Purchases */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 text-gray-600"
            >
              <Users className="w-5 h-5 text-[#7DD6A5]" />
              <span><AnimatedCounter value={purchaseCount} /> مشتري</span>
            </motion.div>

            {/* Verified */}
            {config?.showVerifiedBadge && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 text-green-600"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>{new Intl.NumberFormat('ar-EG').format(verifiedBuyers)} مشتري موثق</span>
              </motion.div>
            )}

            {/* Custom badges */}
            {badges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${badgeStyles[badge.variant || 'default']}`}
              >
                {badge.icon && badgeIconMap[badge.icon]}
                <span className="text-sm font-medium">{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default banner style
  return (
    <section 
      ref={sectionRef}
      className={`py-12 lg:py-16 ${bgColor} relative overflow-hidden`}
      id="funnel-social-proof"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            x: [0, 20, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-1/4 w-64 h-64 rounded-full blur-3xl bg-[#7DD6A5]/20"
        />
        <motion.div
          animate={{ 
            x: [0, -20, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full blur-3xl bg-[#286CAF]/20"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Optional title */}
        {config?.title && (
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center text-2xl md:text-3xl font-bold text-white mb-10"
          >
            {config.title}
          </motion.h2>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {/* Purchases */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-center"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <Users className="w-7 h-7 text-[#7DD6A5]" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">
              <AnimatedCounter value={purchaseCount} />+
            </div>
            <p className="text-gray-400 text-sm">عملية شراء</p>
          </motion.div>

          {/* Rating */}
          {config?.showRating && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Star className="w-7 h-7 text-yellow-400 fill-yellow-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {averageRating}
              </div>
              <div className="flex justify-center gap-1 mb-1">
                {renderStars(averageRating)}
              </div>
              <p className="text-gray-400 text-sm">{new Intl.NumberFormat('ar-EG').format(totalReviews)} تقييم</p>
            </motion.div>
          )}

          {/* Verified buyers */}
          {config?.showVerifiedBadge && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <ShieldCheck className="w-7 h-7 text-green-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                <AnimatedCounter value={verifiedBuyers} />
              </div>
              <p className="text-gray-400 text-sm">مشتري موثق</p>
            </motion.div>
          )}

          {/* Live counter */}
          {config?.showLiveCounter && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 relative">
                <TrendingUp className="w-7 h-7 text-[#286CAF]" />
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                مباشر
              </div>
              <p className="text-gray-400 text-sm">متوفر الآن</p>
            </motion.div>
          )}
        </div>

        {/* Custom badges */}
        {badges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mt-10"
          >
            {badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-sm bg-white/10 border-white/20 text-white"
              >
                {badge.icon && (
                  <span className="text-[#7DD6A5]">{badgeIconMap[badge.icon]}</span>
                )}
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
