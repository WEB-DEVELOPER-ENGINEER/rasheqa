'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  HelpCircle,
  ChevronDown,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import type { FunnelFAQ } from '@/types/funnel';

interface FunnelFAQProps {
  faqs: FunnelFAQ[];
  config?: {
    title?: string;
    subtitle?: string;
    layout?: 'accordion' | 'cards' | 'two-column';
    showContact?: boolean;
    contactEmail?: string;
    backgroundColor?: string;
    accentColor?: string;
  };
}

function FAQItem({ 
  faq, 
  isOpen, 
  onToggle, 
  index,
  accentColor 
}: { 
  faq: FunnelFAQ; 
  isOpen: boolean; 
  onToggle: () => void;
  index: number;
  accentColor: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`bg-white rounded-2xl border transition-all duration-300 ${
        isOpen ? 'border-gray-200 shadow-lg shadow-gray-200/50' : 'border-gray-100 hover:border-gray-200'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-5 text-right"
      >
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300"
          style={{ backgroundColor: isOpen ? accentColor : `${accentColor}15` }}
        >
          <HelpCircle 
            className="w-5 h-5 transition-colors duration-300" 
            style={{ color: isOpen ? 'white' : accentColor }}
          />
        </div>
        <span className={`flex-1 font-semibold text-lg transition-colors duration-300 ${
          isOpen ? 'text-gray-900' : 'text-gray-700'
        }`}>
          {faq.question}
        </span>
        <ChevronDown 
          className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pr-[4.5rem]">
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FunnelFAQSection({ faqs, config }: FunnelFAQProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const bgColor = config?.backgroundColor || 'bg-white';
  const accentColor = config?.accentColor || '#7DD6A5';
  const layout = config?.layout || 'accordion';

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Split FAQs for two-column layout
  const midPoint = Math.ceil(faqs.length / 2);
  const leftColumn = faqs.slice(0, midPoint);
  const rightColumn = faqs.slice(midPoint);

  return (
    <section 
      ref={sectionRef}
      className={`py-20 lg:py-28 ${bgColor} relative overflow-hidden`}
      id="funnel-faq"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: `radial-gradient(circle, ${accentColor}50, transparent 70%)` }}
        />
        <div 
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #286CAF50, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ backgroundColor: `${accentColor}15` }}
          >
            <Sparkles className="w-4 h-4" style={{ color: accentColor }} />
            <span className="text-sm font-medium" style={{ color: accentColor }}>
              الأسئلة الشائعة
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {config?.title || 'هل لديك أسئلة؟'}
          </h2>
          
          {config?.subtitle && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {config.subtitle}
            </p>
          )}
        </motion.div>

        {/* Accordion layout (default) */}
        {layout === 'accordion' && (
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() => toggleFAQ(index)}
                index={index}
                accentColor={accentColor}
              />
            ))}
          </div>
        )}

        {/* Cards layout */}
        {layout === 'cards' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${accentColor}15` }}
                >
                  <HelpCircle className="w-5 h-5" style={{ color: accentColor }} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Two-column layout */}
        {layout === 'two-column' && (
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="space-y-4">
              {leftColumn.map((faq, index) => (
                <FAQItem
                  key={index}
                  faq={faq}
                  isOpen={openIndex === index}
                  onToggle={() => toggleFAQ(index)}
                  index={index}
                  accentColor={accentColor}
                />
              ))}
            </div>
            <div className="space-y-4">
              {rightColumn.map((faq, index) => {
                const actualIndex = midPoint + index;
                return (
                  <FAQItem
                    key={actualIndex}
                    faq={faq}
                    isOpen={openIndex === actualIndex}
                    onToggle={() => toggleFAQ(actualIndex)}
                    index={index}
                    accentColor={accentColor}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Contact CTA */}
        {config?.showContact && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center">
                <MessageCircle className="w-7 h-7" style={{ color: accentColor }} />
              </div>
              <div className="text-center sm:text-right">
                <p className="font-semibold text-gray-900 mb-1">لم تجد إجابتك؟</p>
                <p className="text-gray-600 text-sm">تواصل معنا وسنرد عليك في أقرب وقت</p>
              </div>
              {config.contactEmail && (
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ 
                    backgroundColor: accentColor,
                    boxShadow: `0 4px 14px 0 ${accentColor}40`
                  }}
                >
                  راسلنا
                </a>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
