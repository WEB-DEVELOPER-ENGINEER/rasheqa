'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  GraduationCap, 
  Award, 
  Users,
  Linkedin,
  Quote
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const experts = [
  {
    name: 'سامية محمد',
    title: 'خبيرة تغذية متخصصة',
    specialty: 'رئيسة فريق التغذية',
    image: null,
    credentials: [
      'متخصصة في التغذية الصحية',
      'خبرة واسعة في برامج إنقاص الوزن',
      'عضو جمعيات التغذية المحلية',
    ],
    experience: '20+ سنة خبرة',
    quote: 'هدفنا ليس فقط إنقاص الوزن، بل بناء أسلوب حياة صحي مستدام.',
  },
  {
    name: 'أحمد خالد',
    title: 'مستشار تغذية',
    specialty: 'مدير البرامج الغذائية',
    image: null,
    credentials: [
      'متخصص في برامج إنقاص الوزن',
      'خبير في التغذية الرياضية',
      'معتمد من جمعيات التغذية',
    ],
    experience: '15+ سنة خبرة',
    quote: 'كل عميل فريد، ولهذا نصمم خطة تناسب احتياجاته تحديداً.',
  },
  {
    name: 'نورا حسين',
    title: 'أخصائية التغذية السلوكية',
    specialty: 'رئيسة قسم المتابعة',
    image: null,
    credentials: [
      'متخصصة في علم النفس الغذائي',
      'خبيرة في التغذية السلوكية',
      'معتمدة في تعديل السلوك الغذائي',
    ],
    experience: '12+ سنة خبرة',
    quote: 'نجاحك يبدأ من فهم العلاقة بين الغذاء والسلوك.',
  },
];

export default function DoctorsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    },
  };

  return (
    <section 
      ref={ref}
      id="doctors" 
      className="section-clinical bg-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-gray-50 to-transparent" />
      
      <div className="container-clinical relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            فريقنا
          </Badge>
          <h2 className="heading-xl text-gray-900 mb-4">
            نخبة من أفضل الخبراء
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            فريق متكامل من الخبراء والمتخصصين ذوي الخبرة الواسعة
            والتدريب المتقدم في مجال التغذية الصحية.
          </p>
        </motion.div>

        {/* Experts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {experts.map((expert, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full group hover:shadow-xl transition-all duration-300 overflow-hidden">
                {/* Header with gradient */}
                <div className="relative h-48 bg-gradient-to-br from-secondary-600 to-primary-600">
                  {/* Avatar placeholder */}
                  <div className="absolute -bottom-12 right-8">
                    <div className="w-24 h-24 rounded-2xl bg-white shadow-lg flex items-center justify-center border-4 border-white">
                      <span className="text-3xl font-bold text-secondary-600">
                        {expert.name.split(' ')[1]?.charAt(0) || expert.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Experience badge */}
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                    {expert.experience}
                  </div>

                  {/* Quote */}
                  <div className="absolute bottom-4 left-4 right-32">
                    <Quote className="w-5 h-5 text-white/60 mb-1" />
                    <p className="text-white/90 text-sm leading-relaxed line-clamp-2">
                      {expert.quote}
                    </p>
                  </div>
                </div>

                <CardContent className="pt-16 pb-6 px-6">
                  {/* Name & Title */}
                  <h3 className="heading-md text-gray-900 mb-1">
                    {expert.name}
                  </h3>
                  <p className="text-primary-600 font-medium mb-1">
                    {expert.title}
                  </p>
                  <p className="text-gray-500 text-sm mb-4">
                    {expert.specialty}
                  </p>

                  {/* Credentials */}
                  <div className="space-y-2 mb-4">
                    {expert.credentials.map((credential, credIndex) => (
                      <div key={credIndex} className="flex items-start gap-2 text-sm text-gray-600">
                        <Award className="w-4 h-4 text-secondary-500 flex-shrink-0 mt-0.5" />
                        <span>{credential}</span>
                      </div>
                    ))}
                  </div>

                  {/* Social */}
                  <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                    <button className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-secondary-100 flex items-center justify-center transition-colors">
                      <Linkedin className="w-4 h-4 text-gray-600" />
                    </button>
                    <span className="text-sm text-gray-500">تعرف على المزيد</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: GraduationCap, value: '15+', label: 'خبير متخصص' },
            { icon: Award, value: '50+', label: 'برنامج ناجح' },
            { icon: Users, value: '+9000', label: 'عميل سعيد' },
            { icon: Award, value: '150+', label: 'سنة خبرة مجتمعة' },
          ].map((stat, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-primary-50 transition-colors"
            >
              <stat.icon className="w-8 h-8 text-secondary-600 mx-auto mb-3" />
              <span className="block text-2xl font-bold text-gray-900 mb-1">{stat.value}</span>
              <span className="text-gray-500 text-sm">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
