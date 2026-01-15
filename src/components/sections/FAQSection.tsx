'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Download, CreditCard, Clock, MessageCircle, CheckCircle } from 'lucide-react';

const faqs = [
  {
    question: 'كيف أستلم البرنامج بعد الشراء؟',
    answer: 'عند الدفع بالبطاقة: ستتلقى رابط المنتج فوراً وتلقائياً على بريدك الإلكتروني. عند الدفع عبر InstaPay: ستتلقى الرابط على واتساب بعد تأكيد الدفع. العملية سهلة وسريعة!',
    icon: Download,
    color: 'bg-primary-100 text-primary-600',
  },
  {
    question: 'ما هي طرق الدفع المتاحة؟',
    answer: 'نقبل الدفع عبر بطاقات الائتمان (Visa/Mastercard) والمحافظ الإلكترونية (InstaPay). الدفع بالبطاقة يوفر تسليماً فورياً تلقائياً. جميع طرق الدفع آمنة ومشفرة.',
    icon: CreditCard,
    color: 'bg-secondary-100 text-secondary-600',
  },
  {
    question: 'هل المحتوى محدث ومبني على أسس علمية؟',
    answer: 'جميع برامجنا مبنية على أحدث الأبحاث العلمية في مجال التغذية والصحة. نقوم بتحديث المحتوى بشكل دوري لضمان دقة المعلومات، وستحصل على جميع التحديثات مجانًا.',
    icon: Clock,
    color: 'bg-rose-100 text-rose-600',
  },
];

function FAQItem({ faq, index, isOpen, onToggle }: { 
  faq: typeof faqs[0]; 
  index: number; 
  isOpen: boolean;
  onToggle: () => void;
}) {
  const Icon = faq.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`
        border rounded-2xl overflow-hidden bg-white transition-all duration-300
        ${isOpen ? 'border-primary-200 shadow-lg shadow-primary-100/50' : 'border-gray-100 hover:border-gray-200 hover:shadow-md'}
      `}
    >
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between text-right transition-colors group"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl ${faq.color} flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${isOpen ? 'scale-110' : 'group-hover:scale-105'}`}>
            <Icon className="w-6 h-6" />
          </div>
          <span className={`font-semibold text-lg transition-colors ${isOpen ? 'text-primary-700' : 'text-gray-900'}`}>
            {faq.question}
          </span>
        </div>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-primary-100 rotate-180' : 'bg-gray-100 group-hover:bg-gray-200'}`}>
          <ChevronDown className={`w-5 h-5 transition-colors ${isOpen ? 'text-primary-600' : 'text-gray-500'}`} />
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pr-20">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      ref={ref}
      className="py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50" 
      id="faq"
    >
      <div className="container-clinical">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-100 text-primary-700 rounded-full mb-6"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="font-semibold">الأسئلة الشائعة</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            كل ما تريد{' '}
            <span className="bg-gradient-to-l from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              معرفته
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            إجابات واضحة على الأسئلة الأكثر شيوعًا حول برامجنا وطريقة الشراء والتحميل
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index} 
              faq={faq} 
              index={index}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-l from-primary-50 to-secondary-50 rounded-2xl border border-primary-100">
            <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center">
              <MessageCircle className="w-7 h-7 text-primary-600" />
            </div>
            <div className="text-center sm:text-right">
              <p className="text-gray-900 font-semibold mb-1">لم تجد إجابة لسؤالك؟</p>
              <p className="text-gray-600 text-sm">نحن هنا لمساعدتك</p>
            </div>
            <a
              href="mailto:info@rasheqa.shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-primary-500/20"
            >
              <span>تواصل معنا</span>
              <CheckCircle className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
