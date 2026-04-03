import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// This script is idempotent - it can be run multiple times safely
// Existing funnels will be skipped, only new ones will be created

async function seedFunnels() {
  console.log('🎨 Starting funnel seed...');

  // Funnel for تكميم بلا تكميم (takmeem-bila-takmeem)
  try {
    const product_takmeem_bila_takmeem = await prisma.product.findUnique({
      where: { slug: 'takmeem-bila-takmeem' },
    });

    if (!product_takmeem_bila_takmeem) {
      console.log('⚠️  Product not found: takmeem-bila-takmeem');
    } else {
      const existingFunnel_takmeem_bila_takmeem_funnel = await prisma.productFunnel.findUnique({
        where: { slug: 'takmeem-bila-takmeem-funnel' },
      });

      if (existingFunnel_takmeem_bila_takmeem_funnel) {
        console.log('⏭️  Funnel already exists, skipping: تكميم بلا تكميم');
      } else {
        const funnel = await prisma.productFunnel.create({
          data: {
            productId: product_takmeem_bila_takmeem.id,
                  slug: 'takmeem-bila-takmeem-funnel',
      isActive: true,
      heroEnabled: true,
      heroHeadline: 'عملية التكميم ليست الحل الوحيد - بل قد تكون الخيار الأخطر',
      heroSubheadline: 'تكميم بلا تكميم يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      heroCtaText: 'اكتشف الحقيقة الآن',
      heroImages: [
        {
          "url": "/images/products/takmeem-bila-takmeem.jpeg",
          "alt": "تكميم بلا تكميم"
        }
      ],
      heroBgType: 'gradient',
      heroBgValue: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      checkoutEnabled: true,
      checkoutHeadline: 'عرض خاص لفترة محدودة!',
      checkoutSubheadline: 'وفر 400 جنيه (خصم 29%) - احصل على تكميم بلا تكميم الآن',
      promoCodesEnabled: true,
      detailsEnabled: true,
      detailsHeadline: 'ما هو تكميم بلا تكميم؟',
      detailsContent: '🔥 حل ذكي وآمن للي يبغون ينزلون وزنهم ويغيّرون أسلوب حياتهم بدون عمليات، بدون ألم، وبدون مخاطر.\n\nالبرنامج مصمم عشان يساعدك تسيطر على شهيتك، تقلل كميات الأكل، وتلتزم بالدايت بسهولة ومن غير حرمان.\n\n✨ ليش تختار تكميم بلا تكميم؟\n\n• نظام غذائي مدروس علميًا يخليك تحس بالشبع بسرعة\n• يرفع معدل الحرق ويساعدك تستمر على نمط صحي\n• يناسب حياتك اليومية بدون تعقيد أو حرمان\n• بديل آمن 100% لعملية التكميم بدون مخاطر جراحية\n• نتائج ملموسة من الأسبوع الأول',
      specifications: [
        {
          "label": "الصيغة",
          "value": "كتاب إلكتروني PDF"
        },
        {
          "label": "المستوى",
          "value": "برنامج متقدم وشامل"
        },
        {
          "label": "المدة",
          "value": "30-60 يوم"
        },
        {
          "label": "التسليم",
          "value": "فوري بعد الدفع"
        },
        {
          "label": "الدعم",
          "value": "دعم فني عبر واتساب"
        },
        {
          "label": "اللغة",
          "value": "العربية"
        }
      ],
      visualsEnabled: true,
      visualsHeadline: 'رحلة التحول',
      visualItems: [
        {
          "imageUrl": "/images/products/takmeem-bila-takmeem.jpeg",
          "caption": "تعبت من الدايتات اللي ما تنجح؟ جربت كل شي وما في نتيجة؟",
          "ctaText": "اكتشف الحل"
        },
        {
          "imageUrl": "/images/products/takmeem-bila-takmeem.jpeg",
          "caption": "تكميم بلا تكميم يعطيك نظام علمي مجرب يناسب حياتك اليومية",
          "ctaText": "شاهد كيف يعمل"
        },
        {
          "imageUrl": "/images/products/takmeem-bila-takmeem.jpeg",
          "caption": "خطوات واضحة وسهلة تمشي معك يوم بيوم حتى توصل لهدفك",
          "ctaText": "ابدأ رحلتك"
        },
        {
          "imageUrl": "/images/products/takmeem-bila-takmeem.jpeg",
          "caption": "جسم رشيق، صحة أفضل، وثقة بنفسك ترجع من جديد",
          "ctaText": "احصل عليه الآن"
        }
      ],
      benefitsEnabled: true,
      benefitsHeadline: 'الفوائد التي ستحصل عليها',
      benefitsList: [
        {
          "icon": "⚖️",
          "title": "نزول وزن تدريجي وصحي (5-8 كيلو شهريًا)",
          "description": "نزول وزن تدريجي وصحي (5-8 كيلو شهريًا)"
        },
        {
          "icon": "✨",
          "title": "بدون جراحة ولا تدخل طبي ولا مخاطر",
          "description": "بدون جراحة ولا تدخل طبي ولا مخاطر"
        },
        {
          "icon": "🌿",
          "title": "يساعد على تقليل الشهية والجوع بشكل طبيعي",
          "description": "يساعد على تقليل الشهية والجوع بشكل طبيعي"
        },
        {
          "icon": "✨",
          "title": "مناسب للرجال والنساء من جميع الأعمار",
          "description": "مناسب للرجال والنساء من جميع الأعمار"
        },
        {
          "icon": "✅",
          "title": "سهل التطبيق مع نمط الحياة اليومي",
          "description": "سهل التطبيق مع نمط الحياة اليومي"
        },
        {
          "icon": "✨",
          "title": "خطة غذائية مفصلة لمدة 30 يوم",
          "description": "خطة غذائية مفصلة لمدة 30 يوم"
        },
        {
          "icon": "✨",
          "title": "نصائح عملية للاستمرارية والنجاح",
          "description": "نصائح عملية للاستمرارية والنجاح"
        },
        {
          "icon": "🤝",
          "title": "دعم فني عبر واتساب طوال فترة البرنامج",
          "description": "دعم فني عبر واتساب طوال فترة البرنامج"
        }
      ],
      socialProofEnabled: true,
      purchaseCount: 2500,
      verifiedBuyers: 2100,
      showStarRating: true,
      customBadges: [
        {
          "text": "الأكثر مبيعاً",
          "color": "#F59E0B",
          "icon": "🏆"
        },
        {
          "text": "نتائج مضمونة",
          "color": "#10B981",
          "icon": "✅"
        },
        {
          "text": "ضمان استرجاع المال",
          "color": "#3B82F6",
          "icon": "🛡️"
        },
        {
          "text": "تسليم فوري",
          "color": "#8B5CF6",
          "icon": "⚡"
        },
        {
          "text": "تقييم ممتاز",
          "color": "#EF4444",
          "icon": "⭐"
        }
      ],
      testimonialsEnabled: true,
      testimonialsHeadline: 'قصص نجاح حقيقية',
      testimonials: [
        {
          "name": "أم محمد",
          "avatar": "/images/testimonials/testimonial-1.jpeg",
          "quote": "نزلت 12 كيلو في شهرين بدون ما أحس بجوع أو حرمان. البرنامج غير حياتي تماماً وخلاني أتحكم في شهيتي بطريقة طبيعية.",
          "rating": 5
        },
        {
          "name": "خالد العتيبي",
          "avatar": "/images/testimonials/testimonial-2.jpeg",
          "quote": "كنت خايف من عملية التكميم، لكن هذا البرنامج عطاني نفس النتائج بدون مخاطر. الحمدلله نزلت 18 كيلو وصحتي تحسنت كثير.",
          "rating": 5
        },
        {
          "name": "نورة السالم",
          "avatar": "/images/testimonials/testimonial-3.jpeg",
          "quote": "أفضل استثمار سويته في صحتي. البرنامج سهل ومناسب لحياتي اليومية، ونزلت 9 كيلو في شهر ونص بدون تعب.",
          "rating": 5
        }
      ],
      testimonialImages: [
        {
          "id": "takmeem-1",
          "url": "/images/testimonials/testimonial-1.jpeg",
          "alt": "شهادة عميل - تكميم بلا تكميم",
          "order": 1
        },
        {
          "id": "takmeem-2",
          "url": "/images/testimonials/testimonial-2.jpeg",
          "alt": "شهادة عميل - تكميم بلا تكميم",
          "order": 2
        },
        {
          "id": "takmeem-3",
          "url": "/images/testimonials/testimonial-3.jpeg",
          "alt": "شهادة عميل - تكميم بلا تكميم",
          "order": 3
        }
      ],
      faqEnabled: true,
      faqHeadline: 'الأسئلة الشائعة',
      faqItems: [
        {
          "question": "هل يوجد ضمان استرجاع المال؟",
          "answer": "نعم، نوفر ضمان استرجاع المال بالكامل خلال 30 يوم إذا لم تكن راضياً عن المنتج. نحن واثقون من جودة برامجنا ونريدك أن تجربها بدون أي مخاطر."
        },
        {
          "question": "هل البرنامج مناسب لي؟",
          "answer": "تكميم بلا تكميم مصمم ليناسب جميع الأعمار والأوزان. مثالي للي جرّبوا دايتات كثيرة وما نجحت، أو اللي متخوفين من عملية التكميم ويبحثون عن بديل آمن وفعال"
        },
        {
          "question": "هل البرنامج آمن وصحي؟",
          "answer": "نعم، جميع برامجنا مصممة بطريقة علمية وصحية 100%. لا نستخدم أي طرق قاسية أو غير آمنة. البرنامج يركز على تغيير العادات الغذائية بطريقة تدريجية وصحية."
        },
        {
          "question": "متى سأرى النتائج؟",
          "answer": "معظم العملاء يبدأون برؤية نتائج ملموسة من الأسبوع الأول. النتائج تختلف من شخص لآخر حسب الالتزام، لكن المتوسط هو نزول 4-8 كيلو شهرياً بطريقة صحية ومستدامة."
        },
        {
          "question": "هل البرنامج صعب التطبيق؟",
          "answer": "أبداً! البرنامج مصمم ليكون سهل وعملي يناسب حياتك اليومية. كل شيء مشروح بالتفصيل مع خطوات واضحة وبسيطة. لا تحتاج خبرة سابقة أو معدات خاصة."
        },
        {
          "question": "هل يوجد دعم فني؟",
          "answer": "نعم، نوفر دعم فني كامل عبر واتساب. فريقنا جاهز للإجابة على جميع استفساراتك ومساعدتك في رحلتك."
        },
        {
          "question": "كيف أستلم المنتج؟",
          "answer": "بعد إتمام الدفع مباشرة، ستصلك رسالة على بريدك الإلكتروني تحتوي على رابط تحميل المنتج. التسليم فوري ويمكنك البدء فوراً!"
        },
        {
          "question": "هل سأشعر بالجوع والحرمان؟",
          "answer": "البرنامج مصمم بدون حرمان قاسي، مع وجبات مشبعة ومتنوعة"
        },
        {
          "question": "هل النتائج مضمونة أم مجرد وعود؟",
          "answer": "يمكنك عرض شهادات بعض عملائنا السابقين في قسم الشهادات وقصص النجاح"
        },
        {
          "question": "لماذا السعر مخفض الآن؟",
          "answer": "نقدم عرض خاص لفترة محدودة! السعر الأصلي 1400 جنيه، لكن الآن يمكنك الحصول عليه بـ 1000 جنيه فقط (خصم 29%). هذا العرض قد ينتهي في أي وقت."
        }
      ],
      finalCtaEnabled: true,
      finalCtaHeadline: 'جرب الطريقة المختلفة',
      finalCtaSubheadline: 'اكتشف السر الذي لا يخبرك به أحد - ابدأ الآن - العرض الخاص قد ينتهي في أي وقت',
      finalCtaButtonText: 'اكتشف الحقيقة الآن',
      sectionOrder: [
        "hero",
        "visualStory",
        "socialProof",
        "benefits",
        "productDetails",
        "testimonials",
        "faq",
        "checkout",
        "finalCTA"
      ],
      primaryColor: '#667eea',
      secondaryColor: '#764ba2',
      fontFamily: 'Cairo, sans-serif',
      metaTitle: 'تكميم بلا تكميم - عملية التكميم ليست الحل الوحيد - بل قد تكون الخيار الأخطر',
      metaDescription: 'تكميم بلا تكميم يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      ogImage: '/images/products/takmeem-bila-takmeem.jpeg'
          },
        });
        console.log('✅ Funnel created: تكميم بلا تكميم');
      }
    }
  } catch (error) {
    console.error('⚠️  Error with funnel: تكميم بلا تكميم', error);
  }

  // Funnel for الحمية السلوكية (al-hemya-al-solokiya)
  try {
    const product_al_hemya_al_solokiya = await prisma.product.findUnique({
      where: { slug: 'al-hemya-al-solokiya' },
    });

    if (!product_al_hemya_al_solokiya) {
      console.log('⚠️  Product not found: al-hemya-al-solokiya');
    } else {
      const existingFunnel_al_hemya_al_solokiya_funnel = await prisma.productFunnel.findUnique({
        where: { slug: 'al-hemya-al-solokiya-funnel' },
      });

      if (existingFunnel_al_hemya_al_solokiya_funnel) {
        console.log('⏭️  Funnel already exists, skipping: الحمية السلوكية');
      } else {
        const funnel = await prisma.productFunnel.create({
          data: {
            productId: product_al_hemya_al_solokiya.id,
                  slug: 'al-hemya-al-solokiya-funnel',
      isActive: true,
      heroEnabled: true,
      heroHeadline: 'المشكلة ليست في قوة إرادتك - بل في عاداتك السلوكية',
      heroSubheadline: 'الحمية السلوكية يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      heroCtaText: 'اكتشف الحقيقة الآن',
      heroImages: [
        {
          "url": "/images/products/al-hemya-al-solokiya.jpeg",
          "alt": "الحمية السلوكية"
        }
      ],
      heroBgType: 'gradient',
      heroBgValue: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      checkoutEnabled: true,
      checkoutHeadline: 'عرض خاص لفترة محدودة!',
      checkoutSubheadline: 'وفر 500 جنيه (خصم 33%) - احصل على الحمية السلوكية الآن',
      promoCodesEnabled: true,
      detailsEnabled: true,
      detailsHeadline: 'ما هو الحمية السلوكية؟',
      detailsContent: '🧠 مو دايت حرمان ولا حساب سعرات طول اليوم… هي طريقة ذكية تغيّر علاقتك مع الأكل من الأساس!\n\nالحمية السلوكية تركّز على تعديل عاداتك اليومية، توقيت أكلك، طريقة اختيارك للأكل، وكيف تسمع لجسمك وقت الجوع والشبع.\n\n✨ ليش الحمية السلوكية مختلفة؟\n\n• تخليك تأكل بوعي وتشبع أسرع\n• توقف الأكل العاطفي والعادات السيئة\n• بدون حرمان أو قوائم ممنوعات\n• تغيير حقيقي يدوم مدى الحياة\n• نتائج تظهر من الأسبوع الأول',
      specifications: [
        {
          "label": "الصيغة",
          "value": "كتاب إلكتروني PDF"
        },
        {
          "label": "المستوى",
          "value": "برنامج متقدم وشامل"
        },
        {
          "label": "المدة",
          "value": "30-60 يوم"
        },
        {
          "label": "التسليم",
          "value": "فوري بعد الدفع"
        },
        {
          "label": "الدعم",
          "value": "دعم فني عبر واتساب"
        },
        {
          "label": "اللغة",
          "value": "العربية"
        }
      ],
      visualsEnabled: true,
      visualsHeadline: 'رحلة التحول',
      visualItems: [
        {
          "imageUrl": "/images/products/al-hemya-al-solokiya.jpeg",
          "caption": "تعبت من الدايتات اللي ما تنجح؟ جربت كل شي وما في نتيجة؟",
          "ctaText": "اكتشف الحل"
        },
        {
          "imageUrl": "/images/products/al-hemya-al-solokiya.jpeg",
          "caption": "الحمية السلوكية يعطيك نظام علمي مجرب يناسب حياتك اليومية",
          "ctaText": "شاهد كيف يعمل"
        },
        {
          "imageUrl": "/images/products/al-hemya-al-solokiya.jpeg",
          "caption": "خطوات واضحة وسهلة تمشي معك يوم بيوم حتى توصل لهدفك",
          "ctaText": "ابدأ رحلتك"
        },
        {
          "imageUrl": "/images/products/al-hemya-al-solokiya.jpeg",
          "caption": "جسم رشيق، صحة أفضل، وثقة بنفسك ترجع من جديد",
          "ctaText": "احصل عليه الآن"
        }
      ],
      benefitsEnabled: true,
      benefitsHeadline: 'الفوائد التي ستحصل عليها',
      benefitsList: [
        {
          "icon": "⚖️",
          "title": "تغيّر عاداتك الغذائية مو بس وزنك",
          "description": "تغيّر عاداتك الغذائية مو بس وزنك"
        },
        {
          "icon": "✨",
          "title": "بدون حرمان أو دايت قاسي أو قوائم ممنوعات",
          "description": "بدون حرمان أو دايت قاسي أو قوائم ممنوعات"
        },
        {
          "icon": "✨",
          "title": "تحكم أفضل في الشهية والأكل العاطفي",
          "description": "تحكم أفضل في الشهية والأكل العاطفي"
        },
        {
          "icon": "✨",
          "title": "نتائج تدوم على المدى الطويل",
          "description": "نتائج تدوم على المدى الطويل"
        },
        {
          "icon": "✨",
          "title": "تناسب أسلوب حياتك اليومي بسهولة",
          "description": "تناسب أسلوب حياتك اليومي بسهولة"
        },
        {
          "icon": "✨",
          "title": "تقنيات الأكل الواعي المثبتة علميًا",
          "description": "تقنيات الأكل الواعي المثبتة علميًا"
        },
        {
          "icon": "✨",
          "title": "خطة عملية لمدة 8 أسابيع",
          "description": "خطة عملية لمدة 8 أسابيع"
        },
        {
          "icon": "✨",
          "title": "استراتيجيات التعامل مع المواقف الصعبة",
          "description": "استراتيجيات التعامل مع المواقف الصعبة"
        }
      ],
      socialProofEnabled: true,
      purchaseCount: 2500,
      verifiedBuyers: 2100,
      showStarRating: true,
      customBadges: [
        {
          "text": "الأكثر مبيعاً",
          "color": "#F59E0B",
          "icon": "🏆"
        },
        {
          "text": "نتائج مضمونة",
          "color": "#10B981",
          "icon": "✅"
        },
        {
          "text": "ضمان استرجاع المال",
          "color": "#3B82F6",
          "icon": "🛡️"
        },
        {
          "text": "تسليم فوري",
          "color": "#8B5CF6",
          "icon": "⚡"
        },
        {
          "text": "تقييم ممتاز",
          "color": "#EF4444",
          "icon": "⭐"
        }
      ],
      testimonialsEnabled: true,
      testimonialsHeadline: 'قصص نجاح حقيقية',
      testimonials: [
        {
          "name": "سارة أحمد",
          "avatar": "/images/testimonials/testimonial-4.jpeg",
          "quote": "غيرت علاقتي مع الأكل تماماً. تعلمت أكل بوعي وأشبع بكميات أقل. نزلت 7 كيلو وأحس بفرق كبير في طاقتي.",
          "rating": 5
        },
        {
          "name": "فهد المطيري",
          "avatar": "/images/testimonials/testimonial-5.jpeg",
          "quote": "جربت دايتات كثيرة لكن كلها فشلت. الحمية السلوكية علمتني عادات صحية تدوم، مو بس دايت مؤقت. نزلت 11 كيلو والنتيجة مستمرة.",
          "rating": 5
        },
        {
          "name": "منى الشمري",
          "avatar": "/images/testimonials/testimonial-1.jpeg",
          "quote": "كنت أعاني من الأكل العاطفي، لكن البرنامج ساعدني أتحكم في نفسي وأفهم جسمي أكثر. نزلت 8 كيلو وثقتي بنفسي رجعت.",
          "rating": 5
        }
      ],
      testimonialImages: [
        {
          "id": "solokiya-1",
          "url": "/images/testimonials/testimonial-4.jpeg",
          "alt": "شهادة عميل - الحمية السلوكية",
          "order": 1
        },
        {
          "id": "solokiya-2",
          "url": "/images/testimonials/testimonial-5.jpeg",
          "alt": "شهادة عميل - الحمية السلوكية",
          "order": 2
        },
        {
          "id": "solokiya-3",
          "url": "/images/testimonials/testimonial-1.jpeg",
          "alt": "شهادة عميل - الحمية السلوكية",
          "order": 3
        }
      ],
      faqEnabled: true,
      faqHeadline: 'الأسئلة الشائعة',
      faqItems: [
        {
          "question": "هل يوجد ضمان استرجاع المال؟",
          "answer": "نعم، نوفر ضمان استرجاع المال بالكامل خلال 30 يوم إذا لم تكن راضياً عن المنتج. نحن واثقون من جودة برامجنا ونريدك أن تجربها بدون أي مخاطر."
        },
        {
          "question": "هل البرنامج مناسب لي؟",
          "answer": "الحمية السلوكية مصمم ليناسب جميع الأعمار والأوزان. مثالي للي تعبوا من الرجيمات القاسية ويبغون حل واقعي يستمر معهم، وللي يعانون من الأكل العاطفي"
        },
        {
          "question": "هل البرنامج آمن وصحي؟",
          "answer": "نعم، جميع برامجنا مصممة بطريقة علمية وصحية 100%. لا نستخدم أي طرق قاسية أو غير آمنة. البرنامج يركز على تغيير العادات الغذائية بطريقة تدريجية وصحية."
        },
        {
          "question": "متى سأرى النتائج؟",
          "answer": "معظم العملاء يبدأون برؤية نتائج ملموسة من الأسبوع الأول. النتائج تختلف من شخص لآخر حسب الالتزام، لكن المتوسط هو نزول 4-8 كيلو شهرياً بطريقة صحية ومستدامة."
        },
        {
          "question": "هل البرنامج صعب التطبيق؟",
          "answer": "أبداً! البرنامج مصمم ليكون سهل وعملي يناسب حياتك اليومية. كل شيء مشروح بالتفصيل مع خطوات واضحة وبسيطة. لا تحتاج خبرة سابقة أو معدات خاصة."
        },
        {
          "question": "هل يوجد دعم فني؟",
          "answer": "نعم، نوفر دعم فني كامل عبر واتساب. فريقنا جاهز للإجابة على جميع استفساراتك ومساعدتك في رحلتك."
        },
        {
          "question": "كيف أستلم المنتج؟",
          "answer": "بعد إتمام الدفع مباشرة، ستصلك رسالة على بريدك الإلكتروني تحتوي على رابط تحميل المنتج. التسليم فوري ويمكنك البدء فوراً!"
        },
        {
          "question": "هل سأشعر بالجوع والحرمان؟",
          "answer": "البرنامج مصمم بدون حرمان قاسي، مع وجبات مشبعة ومتنوعة"
        },
        {
          "question": "هل النتائج مضمونة أم مجرد وعود؟",
          "answer": "يمكنك عرض شهادات بعض عملائنا السابقين في قسم الشهادات وقصص النجاح"
        },
        {
          "question": "لماذا السعر مخفض الآن؟",
          "answer": "نقدم عرض خاص لفترة محدودة! السعر الأصلي 1500 جنيه، لكن الآن يمكنك الحصول عليه بـ 1000 جنيه فقط (خصم 33%). هذا العرض قد ينتهي في أي وقت."
        }
      ],
      finalCtaEnabled: true,
      finalCtaHeadline: 'جرب الطريقة المختلفة',
      finalCtaSubheadline: 'اكتشف السر الذي لا يخبرك به أحد - ابدأ الآن - العرض الخاص قد ينتهي في أي وقت',
      finalCtaButtonText: 'اكتشف الحقيقة الآن',
      sectionOrder: [
        "hero",
        "visualStory",
        "socialProof",
        "benefits",
        "productDetails",
        "testimonials",
        "faq",
        "checkout",
        "finalCTA"
      ],
      primaryColor: '#667eea',
      secondaryColor: '#764ba2',
      fontFamily: 'Cairo, sans-serif',
      metaTitle: 'الحمية السلوكية - المشكلة ليست في قوة إرادتك - بل في عاداتك السلوكية',
      metaDescription: 'الحمية السلوكية يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      ogImage: '/images/products/al-hemya-al-solokiya.jpeg'
          },
        });
        console.log('✅ Funnel created: الحمية السلوكية');
      }
    }
  } catch (error) {
    console.error('⚠️  Error with funnel: الحمية السلوكية', error);
  }

  // Funnel for الحمية المائية (al-hemya-al-maiya)
  try {
    const product_al_hemya_al_maiya = await prisma.product.findUnique({
      where: { slug: 'al-hemya-al-maiya' },
    });

    if (!product_al_hemya_al_maiya) {
      console.log('⚠️  Product not found: al-hemya-al-maiya');
    } else {
      const existingFunnel_al_hemya_al_maiya_funnel = await prisma.productFunnel.findUnique({
        where: { slug: 'al-hemya-al-maiya-funnel' },
      });

      if (existingFunnel_al_hemya_al_maiya_funnel) {
        console.log('⏭️  Funnel already exists, skipping: الحمية المائية');
      } else {
        const funnel = await prisma.productFunnel.create({
          data: {
            productId: product_al_hemya_al_maiya.id,
                  slug: 'al-hemya-al-maiya-funnel',
      isActive: true,
      heroEnabled: true,
      heroHeadline: 'السر الذي تتجاهله كل برامج التخسيس - وهو أمامك طوال الوقت',
      heroSubheadline: 'الحمية المائية يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      heroCtaText: 'اكتشف الحقيقة الآن',
      heroImages: [
        {
          "url": "/images/products/al-hemya-al-maiya.jpeg",
          "alt": "الحمية المائية"
        }
      ],
      heroBgType: 'gradient',
      heroBgValue: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      checkoutEnabled: true,
      checkoutHeadline: 'عرض خاص لفترة محدودة!',
      checkoutSubheadline: 'وفر 250 جنيه (خصم 28%) - احصل على الحمية المائية الآن',
      promoCodesEnabled: true,
      detailsEnabled: true,
      detailsHeadline: 'ما هو الحمية المائية؟',
      detailsContent: '💧 تجربة مختلفة تعطي جسمك فرصة يرتاح، يتنظف، ويرجع توازنه من جديد!\n\nالحمية المائية تعتمد على شرب كميات مدروسة من الماء مع تنظيم بسيط للأكل، تساعدك تقلل الانتفاخ، تحس بخفة واضحة، وتدعم نزول الوزن بطريقة هادئة وآمنة.\n\n✨ فوائد الحمية المائية:\n\n• تقلل الانتفاخ واحتباس السوائل بسرعة\n• تحسّن الهضم والنشاط اليومي\n• تساعد على نزول وزن تدريجي وصحي\n• تنظف الجسم من السموم بشكل طبيعي\n• سهلة التطبيق ومناسبة للحياة اليومية',
      specifications: [
        {
          "label": "الصيغة",
          "value": "كتاب إلكتروني PDF"
        },
        {
          "label": "المستوى",
          "value": "برنامج متقدم وشامل"
        },
        {
          "label": "المدة",
          "value": "30-60 يوم"
        },
        {
          "label": "التسليم",
          "value": "فوري بعد الدفع"
        },
        {
          "label": "الدعم",
          "value": "دعم فني عبر واتساب"
        },
        {
          "label": "اللغة",
          "value": "العربية"
        }
      ],
      visualsEnabled: true,
      visualsHeadline: 'رحلة التحول',
      visualItems: [
        {
          "imageUrl": "/images/products/al-hemya-al-maiya.jpeg",
          "caption": "تعبت من الدايتات اللي ما تنجح؟ جربت كل شي وما في نتيجة؟",
          "ctaText": "اكتشف الحل"
        },
        {
          "imageUrl": "/images/products/al-hemya-al-maiya.jpeg",
          "caption": "الحمية المائية يعطيك نظام علمي مجرب يناسب حياتك اليومية",
          "ctaText": "شاهد كيف يعمل"
        },
        {
          "imageUrl": "/images/products/al-hemya-al-maiya.jpeg",
          "caption": "خطوات واضحة وسهلة تمشي معك يوم بيوم حتى توصل لهدفك",
          "ctaText": "ابدأ رحلتك"
        },
        {
          "imageUrl": "/images/products/al-hemya-al-maiya.jpeg",
          "caption": "جسم رشيق، صحة أفضل، وثقة بنفسك ترجع من جديد",
          "ctaText": "احصل عليه الآن"
        }
      ],
      benefitsEnabled: true,
      benefitsHeadline: 'الفوائد التي ستحصل عليها',
      benefitsList: [
        {
          "icon": "⚡",
          "title": "تقلل الانتفاخ واحتباس السوائل بسرعة",
          "description": "تقلل الانتفاخ واحتباس السوائل بسرعة"
        },
        {
          "icon": "⚖️",
          "title": "تساعد على نزول وزن تدريجي (3-5 كيلو أسبوعين)",
          "description": "تساعد على نزول وزن تدريجي (3-5 كيلو أسبوعين)"
        },
        {
          "icon": "💪",
          "title": "تحسّن الهضم والنشاط اليومي",
          "description": "تحسّن الهضم والنشاط اليومي"
        },
        {
          "icon": "✅",
          "title": "سهلة التطبيق ومناسبة للحياة اليومية",
          "description": "سهلة التطبيق ومناسبة للحياة اليومية"
        },
        {
          "icon": "✨",
          "title": "تعطيك إحساس بالخفة والانتعاش",
          "description": "تعطيك إحساس بالخفة والانتعاش"
        },
        {
          "icon": "🌿",
          "title": "تنظف الجسم من السموم طبيعيًا",
          "description": "تنظف الجسم من السموم طبيعيًا"
        },
        {
          "icon": "💚",
          "title": "تحسن صحة البشرة والشعر",
          "description": "تحسن صحة البشرة والشعر"
        },
        {
          "icon": "⚖️",
          "title": "جدول مفصل لشرب الماء حسب وزنك",
          "description": "جدول مفصل لشرب الماء حسب وزنك"
        }
      ],
      socialProofEnabled: true,
      purchaseCount: 1800,
      verifiedBuyers: 1500,
      showStarRating: true,
      customBadges: [
        {
          "text": "الأكثر مبيعاً",
          "color": "#F59E0B",
          "icon": "🏆"
        },
        {
          "text": "نتائج مضمونة",
          "color": "#10B981",
          "icon": "✅"
        },
        {
          "text": "ضمان استرجاع المال",
          "color": "#3B82F6",
          "icon": "🛡️"
        },
        {
          "text": "تسليم فوري",
          "color": "#8B5CF6",
          "icon": "⚡"
        }
      ],
      testimonialsEnabled: true,
      testimonialsHeadline: 'قصص نجاح حقيقية',
      testimonials: [
        {
          "name": "ريم الدوسري",
          "avatar": "/images/testimonials/testimonial-2.jpeg",
          "quote": "بسيطة وفعالة! نزلت 4 كيلو في أسبوعين والانتفاخ راح تماماً. أحس بخفة وطاقة ما توقعتها.",
          "rating": 5
        },
        {
          "name": "عبدالله القحطاني",
          "avatar": "/images/testimonials/testimonial-3.jpeg",
          "quote": "كنت أشك في البداية، لكن النتائج فاجأتني. الحمية المائية نظفت جسمي ونزلت 5 كيلو بدون تعب أو حرمان.",
          "rating": 5
        },
        {
          "name": "هند العمري",
          "avatar": "/images/testimonials/testimonial-4.jpeg",
          "quote": "طريقة سهلة وآمنة للبداية. نزلت 3 كيلو ونص في 10 أيام، وبشرتي تحسنت بشكل ملحوظ. أنصح فيها بقوة!",
          "rating": 5
        }
      ],
      testimonialImages: [
        {
          "id": "maiya-1",
          "url": "/images/testimonials/testimonial-2.jpeg",
          "alt": "شهادة عميل - الحمية المائية",
          "order": 1
        },
        {
          "id": "maiya-2",
          "url": "/images/testimonials/testimonial-3.jpeg",
          "alt": "شهادة عميل - الحمية المائية",
          "order": 2
        },
        {
          "id": "maiya-3",
          "url": "/images/testimonials/testimonial-4.jpeg",
          "alt": "شهادة عميل - الحمية المائية",
          "order": 3
        }
      ],
      faqEnabled: true,
      faqHeadline: 'الأسئلة الشائعة',
      faqItems: [
        {
          "question": "هل يوجد ضمان استرجاع المال؟",
          "answer": "نعم، نوفر ضمان استرجاع المال بالكامل خلال 30 يوم إذا لم تكن راضياً عن المنتج. نحن واثقون من جودة برامجنا ونريدك أن تجربها بدون أي مخاطر."
        },
        {
          "question": "هل البرنامج مناسب لي؟",
          "answer": "الحمية المائية مصمم ليناسب جميع الأعمار والأوزان. مثالي للي يبغون بداية خفيفة، أو يبغون يصفّون الجسم من السموم، أو يعانون من الانتفاخ واحتباس السوائل"
        },
        {
          "question": "هل البرنامج آمن وصحي؟",
          "answer": "نعم، جميع برامجنا مصممة بطريقة علمية وصحية 100%. لا نستخدم أي طرق قاسية أو غير آمنة. البرنامج يركز على تغيير العادات الغذائية بطريقة تدريجية وصحية."
        },
        {
          "question": "متى سأرى النتائج؟",
          "answer": "معظم العملاء يبدأون برؤية نتائج ملموسة من الأسبوع الأول. النتائج تختلف من شخص لآخر حسب الالتزام، لكن المتوسط هو نزول 4-8 كيلو شهرياً بطريقة صحية ومستدامة."
        },
        {
          "question": "هل البرنامج صعب التطبيق؟",
          "answer": "أبداً! البرنامج مصمم ليكون سهل وعملي يناسب حياتك اليومية. كل شيء مشروح بالتفصيل مع خطوات واضحة وبسيطة. لا تحتاج خبرة سابقة أو معدات خاصة."
        },
        {
          "question": "هل يوجد دعم فني؟",
          "answer": "نعم، نوفر دعم فني كامل عبر واتساب. فريقنا جاهز للإجابة على جميع استفساراتك ومساعدتك في رحلتك."
        },
        {
          "question": "كيف أستلم المنتج؟",
          "answer": "بعد إتمام الدفع مباشرة، ستصلك رسالة على بريدك الإلكتروني تحتوي على رابط تحميل المنتج. التسليم فوري ويمكنك البدء فوراً!"
        },
        {
          "question": "هل سأشعر بالجوع والحرمان؟",
          "answer": "البرنامج مصمم بدون حرمان قاسي، مع وجبات مشبعة ومتنوعة"
        },
        {
          "question": "هل النتائج مضمونة أم مجرد وعود؟",
          "answer": "يمكنك عرض شهادات بعض عملائنا السابقين في قسم الشهادات وقصص النجاح"
        },
        {
          "question": "لماذا السعر مخفض الآن؟",
          "answer": "نقدم عرض خاص لفترة محدودة! السعر الأصلي 900 جنيه، لكن الآن يمكنك الحصول عليه بـ 650 جنيه فقط (خصم 28%). هذا العرض قد ينتهي في أي وقت."
        }
      ],
      finalCtaEnabled: true,
      finalCtaHeadline: 'جرب الطريقة المختلفة',
      finalCtaSubheadline: 'اكتشف السر الذي لا يخبرك به أحد - ابدأ الآن - العرض الخاص قد ينتهي في أي وقت',
      finalCtaButtonText: 'اكتشف الحقيقة الآن',
      sectionOrder: [
        "hero",
        "visualStory",
        "socialProof",
        "benefits",
        "productDetails",
        "testimonials",
        "faq",
        "checkout",
        "finalCTA"
      ],
      primaryColor: '#667eea',
      secondaryColor: '#764ba2',
      fontFamily: 'Cairo, sans-serif',
      metaTitle: 'الحمية المائية - السر الذي تتجاهله كل برامج التخسيس - وهو أمامك طوال الوقت',
      metaDescription: 'الحمية المائية يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      ogImage: '/images/products/al-hemya-al-maiya.jpeg'
          },
        });
        console.log('✅ Funnel created: الحمية المائية');
      }
    }
  } catch (error) {
    console.error('⚠️  Error with funnel: الحمية المائية', error);
  }

  // Funnel for حمية الطوارئ (hemyet-al-taware)
  try {
    const product_hemyet_al_taware = await prisma.product.findUnique({
      where: { slug: 'hemyet-al-taware' },
    });

    if (!product_hemyet_al_taware) {
      console.log('⚠️  Product not found: hemyet-al-taware');
    } else {
      const existingFunnel_hemyet_al_taware_funnel = await prisma.productFunnel.findUnique({
        where: { slug: 'hemyet-al-taware-funnel' },
      });

      if (existingFunnel_hemyet_al_taware_funnel) {
        console.log('⏭️  Funnel already exists, skipping: حمية الطوارئ');
      } else {
        const funnel = await prisma.productFunnel.create({
          data: {
            productId: product_hemyet_al_taware.id,
                  slug: 'hemyet-al-taware-funnel',
      isActive: true,
      heroEnabled: true,
      heroHeadline: 'كل ما تعرفه عن إنقاص الوزن خاطئ - وهذا هو السبب',
      heroSubheadline: 'حمية الطوارئ يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      heroCtaText: 'اكتشف الحقيقة الآن',
      heroImages: [
        {
          "url": "/images/products/hemyet-al-taware.jpeg",
          "alt": "حمية الطوارئ"
        }
      ],
      heroBgType: 'gradient',
      heroBgValue: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      checkoutEnabled: true,
      checkoutHeadline: 'عرض خاص لفترة محدودة!',
      checkoutSubheadline: 'وفر 300 جنيه (خصم 43%) - احصل على حمية الطوارئ الآن',
      promoCodesEnabled: true,
      detailsEnabled: true,
      detailsHeadline: 'ما هو حمية الطوارئ؟',
      detailsContent: '⚡ حل سريع وفعّال للي يبغون نتيجة واضحة بزمن قصير!\n\nسواء عندك مناسبة قريبة، سفر، أو تبغى دفعة قوية لبداية مشوار النزول في الوزن - حمية الطوارئ هي الحل المثالي.\n\n✨ ليش حمية الطوارئ؟\n\n• نتائج سريعة وملموسة من أول أسبوع\n• تتخلص من الانتفاخ والاحتباس بسرعة\n• تقلل الشهية وتعيد ترتيب عادات الأكل\n• بدون حرمان قاسي أو تعب\n• خطة واضحة وسهلة التطبيق',
      specifications: [
        {
          "label": "الصيغة",
          "value": "كتاب إلكتروني PDF"
        },
        {
          "label": "المستوى",
          "value": "دليل عملي سريع"
        },
        {
          "label": "المدة",
          "value": "7-14 يوم"
        },
        {
          "label": "التسليم",
          "value": "فوري بعد الدفع"
        },
        {
          "label": "الدعم",
          "value": "دعم فني عبر واتساب"
        },
        {
          "label": "اللغة",
          "value": "العربية"
        }
      ],
      visualsEnabled: true,
      visualsHeadline: 'رحلة التحول',
      visualItems: [
        {
          "imageUrl": "/images/products/hemyet-al-taware.jpeg",
          "caption": "تعبت من الدايتات اللي ما تنجح؟ جربت كل شي وما في نتيجة؟",
          "ctaText": "اكتشف الحل"
        },
        {
          "imageUrl": "/images/products/hemyet-al-taware.jpeg",
          "caption": "حمية الطوارئ - طريقة بسيطة وفعالة تعطيك نتائج سريعة",
          "ctaText": "شاهد كيف يعمل"
        },
        {
          "imageUrl": "/images/products/hemyet-al-taware.jpeg",
          "caption": "خطوات واضحة وسهلة تمشي معك يوم بيوم حتى توصل لهدفك",
          "ctaText": "ابدأ رحلتك"
        },
        {
          "imageUrl": "/images/products/hemyet-al-taware.jpeg",
          "caption": "جسم رشيق، صحة أفضل، وثقة بنفسك ترجع من جديد",
          "ctaText": "احصل عليه الآن"
        }
      ],
      benefitsEnabled: true,
      benefitsHeadline: 'الفوائد التي ستحصل عليها',
      benefitsList: [
        {
          "icon": "⚖️",
          "title": "نزول ملحوظ بوقت قصير (3-5 كيلو أسبوع)",
          "description": "نزول ملحوظ بوقت قصير (3-5 كيلو أسبوع)"
        },
        {
          "icon": "⚖️",
          "title": "تقليل الانتفاخ والوزن المائي بسرعة",
          "description": "تقليل الانتفاخ والوزن المائي بسرعة"
        },
        {
          "icon": "✨",
          "title": "تحكم أفضل في الشهية والرغبات",
          "description": "تحكم أفضل في الشهية والرغبات"
        },
        {
          "icon": "✅",
          "title": "سهلة التطبيق وتناسب نمط الحياة",
          "description": "سهلة التطبيق وتناسب نمط الحياة"
        },
        {
          "icon": "✨",
          "title": "مثالية للبداية أو إعادة الضبط",
          "description": "مثالية للبداية أو إعادة الضبط"
        },
        {
          "icon": "✨",
          "title": "خطة غذائية مفصلة 7-14 يوم",
          "description": "خطة غذائية مفصلة 7-14 يوم"
        },
        {
          "icon": "✅",
          "title": "قوائم طعام جاهزة وسهلة",
          "description": "قوائم طعام جاهزة وسهلة"
        },
        {
          "icon": "✨",
          "title": "خطة انتقالية للحفاظ على النتائج",
          "description": "خطة انتقالية للحفاظ على النتائج"
        }
      ],
      socialProofEnabled: true,
      purchaseCount: 800,
      verifiedBuyers: 650,
      showStarRating: true,
      customBadges: [
        {
          "text": "نتائج مضمونة",
          "color": "#10B981",
          "icon": "✅"
        },
        {
          "text": "ضمان استرجاع المال",
          "color": "#3B82F6",
          "icon": "🛡️"
        },
        {
          "text": "تسليم فوري",
          "color": "#8B5CF6",
          "icon": "⚡"
        },
        {
          "text": "تقييم ممتاز",
          "color": "#EF4444",
          "icon": "⭐"
        }
      ],
      testimonialsEnabled: true,
      testimonialsHeadline: 'قصص نجاح حقيقية',
      testimonials: [
        {
          "name": "لطيفة الزهراني",
          "avatar": "/images/testimonials/testimonial-5.jpeg",
          "quote": "كان عندي مناسبة بعد أسبوعين، واحتجت حل سريع. نزلت 4 كيلو في أسبوع وكنت جاهزة للمناسبة. شكراً!",
          "rating": 5
        },
        {
          "name": "ماجد الشهري",
          "avatar": "/images/testimonials/testimonial-1.jpeg",
          "quote": "حمية الطوارئ عطتني الدفعة اللي احتاجها. نزلت 5 كيلو في 10 أيام وبديت رحلة التخسيس بحماس.",
          "rating": 5
        },
        {
          "name": "جواهر الحربي",
          "avatar": "/images/testimonials/testimonial-2.jpeg",
          "quote": "سريعة وفعالة! نزلت 3 كيلو ونص في أسبوع، والانتفاخ راح تماماً. مثالية للبداية السريعة.",
          "rating": 5
        }
      ],
      testimonialImages: [
        {
          "id": "taware-1",
          "url": "/images/testimonials/testimonial-5.jpeg",
          "alt": "شهادة عميل - حمية الطوارئ",
          "order": 1
        },
        {
          "id": "taware-2",
          "url": "/images/testimonials/testimonial-1.jpeg",
          "alt": "شهادة عميل - حمية الطوارئ",
          "order": 2
        },
        {
          "id": "taware-3",
          "url": "/images/testimonials/testimonial-2.jpeg",
          "alt": "شهادة عميل - حمية الطوارئ",
          "order": 3
        }
      ],
      faqEnabled: true,
      faqHeadline: 'الأسئلة الشائعة',
      faqItems: [
        {
          "question": "هل يوجد ضمان استرجاع المال؟",
          "answer": "نعم، نوفر ضمان استرجاع المال بالكامل خلال 30 يوم إذا لم تكن راضياً عن المنتج. نحن واثقون من جودة برامجنا ونريدك أن تجربها بدون أي مخاطر."
        },
        {
          "question": "هل البرنامج مناسب لي؟",
          "answer": "حمية الطوارئ مصمم ليناسب جميع الأعمار والأوزان. مثالي للي عندهم مناسبة قريبة، سفر، أو يبغون دفعة قوية لبداية مشوار النزول في الوزن، أو لإعادة ضبط الجسم"
        },
        {
          "question": "هل البرنامج آمن وصحي؟",
          "answer": "نعم، جميع برامجنا مصممة بطريقة علمية وصحية 100%. لا نستخدم أي طرق قاسية أو غير آمنة. البرنامج يركز على تغيير العادات الغذائية بطريقة تدريجية وصحية."
        },
        {
          "question": "متى سأرى النتائج؟",
          "answer": "النتائج تبدأ من الأيام الأولى! معظم العملاء يلاحظون فرق واضح في الأسبوع الأول، خاصة في تقليل الانتفاخ والشعور بالخفة."
        },
        {
          "question": "هل البرنامج صعب التطبيق؟",
          "answer": "أبداً! البرنامج مصمم ليكون سهل وعملي يناسب حياتك اليومية. كل شيء مشروح بالتفصيل مع خطوات واضحة وبسيطة. لا تحتاج خبرة سابقة أو معدات خاصة."
        },
        {
          "question": "هل يوجد دعم فني؟",
          "answer": "نعم، نوفر دعم فني كامل عبر واتساب. فريقنا جاهز للإجابة على جميع استفساراتك ومساعدتك في رحلتك."
        },
        {
          "question": "كيف أستلم المنتج؟",
          "answer": "بعد إتمام الدفع مباشرة، ستصلك رسالة على بريدك الإلكتروني تحتوي على رابط تحميل المنتج. التسليم فوري ويمكنك البدء فوراً!"
        },
        {
          "question": "هل سأشعر بالجوع والحرمان؟",
          "answer": "البرنامج مصمم بدون حرمان قاسي، مع وجبات مشبعة ومتنوعة"
        },
        {
          "question": "هل النتائج مضمونة أم مجرد وعود؟",
          "answer": "يمكنك عرض شهادات بعض عملائنا السابقين في قسم الشهادات وقصص النجاح"
        },
        {
          "question": "لماذا السعر مخفض الآن؟",
          "answer": "نقدم عرض خاص لفترة محدودة! السعر الأصلي 700 جنيه، لكن الآن يمكنك الحصول عليه بـ 400 جنيه فقط (خصم 43%). هذا العرض قد ينتهي في أي وقت."
        }
      ],
      finalCtaEnabled: true,
      finalCtaHeadline: 'جرب الطريقة المختلفة',
      finalCtaSubheadline: 'اكتشف السر الذي لا يخبرك به أحد - ابدأ الآن - العرض الخاص قد ينتهي في أي وقت',
      finalCtaButtonText: 'اكتشف الحقيقة الآن',
      sectionOrder: [
        "hero",
        "visualStory",
        "socialProof",
        "benefits",
        "productDetails",
        "testimonials",
        "faq",
        "checkout",
        "finalCTA"
      ],
      primaryColor: '#667eea',
      secondaryColor: '#764ba2',
      fontFamily: 'Cairo, sans-serif',
      metaTitle: 'حمية الطوارئ - كل ما تعرفه عن إنقاص الوزن خاطئ - وهذا هو السبب',
      metaDescription: 'حمية الطوارئ يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      ogImage: '/images/products/hemyet-al-taware.jpeg'
          },
        });
        console.log('✅ Funnel created: حمية الطوارئ');
      }
    }
  } catch (error) {
    console.error('⚠️  Error with funnel: حمية الطوارئ', error);
  }

  // Funnel for كتيب القرنفل للتنحيف (kutayeb-al-qurunful)
  try {
    const product_kutayeb_al_qurunful = await prisma.product.findUnique({
      where: { slug: 'kutayeb-al-qurunful' },
    });

    if (!product_kutayeb_al_qurunful) {
      console.log('⚠️  Product not found: kutayeb-al-qurunful');
    } else {
      const existingFunnel_kutayeb_al_qurunful_funnel = await prisma.productFunnel.findUnique({
        where: { slug: 'kutayeb-al-qurunful-funnel' },
      });

      if (existingFunnel_kutayeb_al_qurunful_funnel) {
        console.log('⏭️  Funnel already exists, skipping: كتيب القرنفل للتنحيف');
      } else {
        const funnel = await prisma.productFunnel.create({
          data: {
            productId: product_kutayeb_al_qurunful.id,
                  slug: 'kutayeb-al-qurunful-funnel',
      isActive: true,
      heroEnabled: true,
      heroHeadline: 'كل ما تعرفه عن إنقاص الوزن خاطئ - وهذا هو السبب',
      heroSubheadline: 'كتيب القرنفل للتنحيف يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      heroCtaText: 'اكتشف الحقيقة الآن',
      heroImages: [
        {
          "url": "/images/products/kutayeb-al-qurunful.jpeg",
          "alt": "كتيب القرنفل للتنحيف"
        }
      ],
      heroBgType: 'gradient',
      heroBgValue: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      checkoutEnabled: true,
      checkoutHeadline: 'عرض خاص لفترة محدودة!',
      checkoutSubheadline: 'وفر 300 جنيه (خصم 38%) - احصل على كتيب القرنفل للتنحيف الآن',
      promoCodesEnabled: true,
      detailsEnabled: true,
      detailsHeadline: 'ما هو كتيب القرنفل للتنحيف؟',
      detailsContent: '🌿 كتيب القرنفل للتنحيف – دليلك النهائي لتخسيس صحي وفعال!\n\nاكتشف أسرار طبيعية تساعدك تحرق الدهون بسرعة، تحسن الهضم، وتنظف جسمك من السموم. وصفات سهلة، خطوات عملية، ونصائح يومية تخليك توصل لجسم رشيق بدون تعب أو حرمان.\n\n✨ ليش كتيب القرنفل؟\n\n• وصفات طبيعية 100% باستخدام القرنفل\n• تقنيات فعّالة لحرق الدهون العنيدة\n• تحسين الهضم وإزالة السموم\n• طريقة آمنة وسهلة للوصول لجسم رشيق\n• بدون حرمان أو إرهاق أو مواد كيميائية',
      specifications: [
        {
          "label": "الصيغة",
          "value": "كتاب إلكتروني PDF"
        },
        {
          "label": "المستوى",
          "value": "دليل عملي سريع"
        },
        {
          "label": "المدة",
          "value": "7-14 يوم"
        },
        {
          "label": "التسليم",
          "value": "فوري بعد الدفع"
        },
        {
          "label": "الدعم",
          "value": "دعم فني عبر واتساب"
        },
        {
          "label": "اللغة",
          "value": "العربية"
        }
      ],
      visualsEnabled: true,
      visualsHeadline: 'رحلة التحول',
      visualItems: [
        {
          "imageUrl": "/images/products/kutayeb-al-qurunful.jpeg",
          "caption": "تعبت من الدايتات اللي ما تنجح؟ جربت كل شي وما في نتيجة؟",
          "ctaText": "اكتشف الحل"
        },
        {
          "imageUrl": "/images/products/kutayeb-al-qurunful.jpeg",
          "caption": "كتيب القرنفل للتنحيف - طريقة بسيطة وفعالة تعطيك نتائج سريعة",
          "ctaText": "شاهد كيف يعمل"
        },
        {
          "imageUrl": "/images/products/kutayeb-al-qurunful.jpeg",
          "caption": "خطوات واضحة وسهلة تمشي معك يوم بيوم حتى توصل لهدفك",
          "ctaText": "ابدأ رحلتك"
        },
        {
          "imageUrl": "/images/products/kutayeb-al-qurunful.jpeg",
          "caption": "جسم رشيق، صحة أفضل، وثقة بنفسك ترجع من جديد",
          "ctaText": "احصل عليه الآن"
        }
      ],
      benefitsEnabled: true,
      benefitsHeadline: 'الفوائد التي ستحصل عليها',
      benefitsList: [
        {
          "icon": "🌿",
          "title": "15+ وصفة طبيعية باستخدام القرنفل",
          "description": "15+ وصفة طبيعية باستخدام القرنفل"
        },
        {
          "icon": "✨",
          "title": "تقنيات فعّالة لحرق الدهون العنيدة",
          "description": "تقنيات فعّالة لحرق الدهون العنيدة"
        },
        {
          "icon": "🌿",
          "title": "تحسين الهضم وإزالة السموم طبيعيًا",
          "description": "تحسين الهضم وإزالة السموم طبيعيًا"
        },
        {
          "icon": "✅",
          "title": "طريقة آمنة وسهلة للوصول لجسم رشيق",
          "description": "طريقة آمنة وسهلة للوصول لجسم رشيق"
        },
        {
          "icon": "✨",
          "title": "بدون حرمان أو إرهاق أو مواد كيميائية",
          "description": "بدون حرمان أو إرهاق أو مواد كيميائية"
        },
        {
          "icon": "✨",
          "title": "مشروب القرنفل السحري لحرق الدهون",
          "description": "مشروب القرنفل السحري لحرق الدهون"
        },
        {
          "icon": "🌿",
          "title": "خلطات طبيعية مع مكونات متوفرة",
          "description": "خلطات طبيعية مع مكونات متوفرة"
        },
        {
          "icon": "✅",
          "title": "جدول يومي سهل التطبيق",
          "description": "جدول يومي سهل التطبيق"
        }
      ],
      socialProofEnabled: true,
      purchaseCount: 1200,
      verifiedBuyers: 950,
      showStarRating: true,
      customBadges: [
        {
          "text": "نتائج مضمونة",
          "color": "#10B981",
          "icon": "✅"
        },
        {
          "text": "ضمان استرجاع المال",
          "color": "#3B82F6",
          "icon": "🛡️"
        },
        {
          "text": "تسليم فوري",
          "color": "#8B5CF6",
          "icon": "⚡"
        },
        {
          "text": "تقييم ممتاز",
          "color": "#EF4444",
          "icon": "⭐"
        }
      ],
      testimonialsEnabled: true,
      testimonialsHeadline: 'قصص نجاح حقيقية',
      testimonials: [
        {
          "name": "أمل الغامدي",
          "avatar": "/images/testimonials/testimonial-3.jpeg",
          "quote": "وصفات طبيعية وسهلة التطبيق. القرنفل فعلاً ساعدني أقلل شهيتي وأحسن هضمي. نزلت 3 كيلو في أسبوعين.",
          "rating": 5
        },
        {
          "name": "سعد البقمي",
          "avatar": "/images/testimonials/testimonial-4.jpeg",
          "quote": "كنت أبحث عن حلول طبيعية، والكتيب عطاني وصفات مجربة وفعالة. أحس بفرق واضح في طاقتي وهضمي.",
          "rating": 5
        },
        {
          "name": "نوف الراشد",
          "avatar": "/images/testimonials/testimonial-5.jpeg",
          "quote": "معلومات قيمة وطرق آمنة. استخدمت وصفات القرنفل يومياً ونزلت 4 كيلو في 3 أسابيع. أنصح فيه!",
          "rating": 5
        }
      ],
      testimonialImages: [
        {
          "id": "qurunful-1",
          "url": "/images/testimonials/testimonial-3.jpeg",
          "alt": "شهادة عميل - كتيب القرنفل للتنحيف",
          "order": 1
        },
        {
          "id": "qurunful-2",
          "url": "/images/testimonials/testimonial-4.jpeg",
          "alt": "شهادة عميل - كتيب القرنفل للتنحيف",
          "order": 2
        },
        {
          "id": "qurunful-3",
          "url": "/images/testimonials/testimonial-5.jpeg",
          "alt": "شهادة عميل - كتيب القرنفل للتنحيف",
          "order": 3
        }
      ],
      faqEnabled: true,
      faqHeadline: 'الأسئلة الشائعة',
      faqItems: [
        {
          "question": "هل يوجد ضمان استرجاع المال؟",
          "answer": "نعم، نوفر ضمان استرجاع المال بالكامل خلال 30 يوم إذا لم تكن راضياً عن المنتج. نحن واثقون من جودة برامجنا ونريدك أن تجربها بدون أي مخاطر."
        },
        {
          "question": "هل البرنامج مناسب لي؟",
          "answer": "كتيب القرنفل للتنحيف مصمم ليناسب جميع الأعمار والأوزان. مثالي للي يبحثون عن حلول طبيعية وعشبية لخسارة الوزن، وللي يفضلون الطرق التقليدية الآمنة"
        },
        {
          "question": "هل البرنامج آمن وصحي؟",
          "answer": "نعم، جميع برامجنا مصممة بطريقة علمية وصحية 100%. لا نستخدم أي طرق قاسية أو غير آمنة. البرنامج يركز على تغيير العادات الغذائية بطريقة تدريجية وصحية."
        },
        {
          "question": "متى سأرى النتائج؟",
          "answer": "النتائج تبدأ من الأيام الأولى! معظم العملاء يلاحظون فرق واضح في الأسبوع الأول، خاصة في تقليل الانتفاخ والشعور بالخفة."
        },
        {
          "question": "هل البرنامج صعب التطبيق؟",
          "answer": "أبداً! البرنامج مصمم ليكون سهل وعملي يناسب حياتك اليومية. كل شيء مشروح بالتفصيل مع خطوات واضحة وبسيطة. لا تحتاج خبرة سابقة أو معدات خاصة."
        },
        {
          "question": "هل يوجد دعم فني؟",
          "answer": "نعم، نوفر دعم فني كامل عبر واتساب. فريقنا جاهز للإجابة على جميع استفساراتك ومساعدتك في رحلتك."
        },
        {
          "question": "كيف أستلم المنتج؟",
          "answer": "بعد إتمام الدفع مباشرة، ستصلك رسالة على بريدك الإلكتروني تحتوي على رابط تحميل المنتج. التسليم فوري ويمكنك البدء فوراً!"
        },
        {
          "question": "هل سأشعر بالجوع والحرمان؟",
          "answer": "البرنامج مصمم بدون حرمان قاسي، مع وجبات مشبعة ومتنوعة"
        },
        {
          "question": "هل النتائج مضمونة أم مجرد وعود؟",
          "answer": "يمكنك عرض شهادات بعض عملائنا السابقين في قسم الشهادات وقصص النجاح"
        },
        {
          "question": "لماذا السعر مخفض الآن؟",
          "answer": "نقدم عرض خاص لفترة محدودة! السعر الأصلي 800 جنيه، لكن الآن يمكنك الحصول عليه بـ 500 جنيه فقط (خصم 38%). هذا العرض قد ينتهي في أي وقت."
        }
      ],
      finalCtaEnabled: true,
      finalCtaHeadline: 'جرب الطريقة المختلفة',
      finalCtaSubheadline: 'اكتشف السر الذي لا يخبرك به أحد - ابدأ الآن - العرض الخاص قد ينتهي في أي وقت',
      finalCtaButtonText: 'اكتشف الحقيقة الآن',
      sectionOrder: [
        "hero",
        "visualStory",
        "socialProof",
        "benefits",
        "productDetails",
        "testimonials",
        "faq",
        "checkout",
        "finalCTA"
      ],
      primaryColor: '#667eea',
      secondaryColor: '#764ba2',
      fontFamily: 'Cairo, sans-serif',
      metaTitle: 'كتيب القرنفل للتنحيف - كل ما تعرفه عن إنقاص الوزن خاطئ - وهذا هو السبب',
      metaDescription: 'كتيب القرنفل للتنحيف يكشف الأسرار التي تخفيها صناعة التخسيس - ولماذا فشلت كل محاولاتك السابقة',
      ogImage: '/images/products/kutayeb-al-qurunful.jpeg'
          },
        });
        console.log('✅ Funnel created: كتيب القرنفل للتنحيف');
      }
    }
  } catch (error) {
    console.error('⚠️  Error with funnel: كتيب القرنفل للتنحيف', error);
  }

  console.log('\n🎉 Funnel seed completed!');
}

seedFunnels()
  .catch((e) => {
    console.error('❌ Funnel seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
