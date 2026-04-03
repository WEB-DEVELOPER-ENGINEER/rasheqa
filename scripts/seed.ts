import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user (idempotent)
  try {
    const existingAdmin = await prisma.adminUser.findUnique({
      where: { email: 'admin@rasheqa.shop' },
    });

    if (existingAdmin) {
      console.log('⏭️  Admin user already exists, skipping...');
    } else {
      const adminPassword = await bcrypt.hash('admin123', 12);
      const admin = await prisma.adminUser.create({
        data: {
          email: 'admin@rasheqa.shop',
          name: 'مدير النظام',
          passwordHash: adminPassword,
          isActive: true,
        },
      });
      console.log('✅ Admin user created:', admin.email);
    }
  } catch (error) {
    console.error('⚠️  Error with admin user:', error);
  }

  // Create sections (categories) with ALL fields - idempotent
  const sections = [
    {
      slug: 'weight-loss-programs',
      nameAr: 'برامج التخسيس',
      nameEn: 'Weight Loss Programs',
      descriptionAr: 'برامج متكاملة لإنقاص الوزن بطرق صحية وفعالة ومجربة تناسب جميع الأعمار والأهداف',
      descriptionEn: 'Complete programs for healthy and effective weight loss suitable for all ages and goals',
      iconName: 'Scale',
      iconColor: '#7DD6A5',
      gradientFrom: '#7DD6A5',
      gradientTo: '#286CAF',
      bgColor: '#F0FDF4',
      badgeText: 'الأكثر طلباً',
      badgeColor: '#FB923C',
      featuresListAr: [
        'نتائج مضمونة ومجربة',
        'بدون حرمان أو جوع',
        'مناسب لجميع الأعمار',
        'دعم فني متواصل',
      ],
      metaTitleAr: 'برامج التخسيس - أفضل برامج إنقاص الوزن الصحية | رشيقة',
      metaDescAr: 'اكتشف أفضل برامج التخسيس الصحية والفعالة. نزول وزن مضمون بدون حرمان. برامج مجربة تناسب جميع الأعمار. ابدأ رحلتك الآن!',
      ogImage: '/images/sections/weight-loss-programs-og.jpg',
      displayOrder: 1,
      isActive: true,
      showOnHomepage: true,
      showProductCount: true,
    },
    {
      slug: 'ebooks',
      nameAr: 'الكتب الإلكترونية',
      nameEn: 'E-Books',
      descriptionAr: 'كتب رقمية متخصصة في التغذية والصحة والتخسيس مع وصفات ونصائح عملية',
      descriptionEn: 'Digital books specialized in nutrition, health and weight loss with recipes and practical tips',
      iconName: 'BookOpen',
      iconColor: '#FB923C',
      gradientFrom: '#FB923C',
      gradientTo: '#F59E0B',
      bgColor: '#FFF7ED',
      badgeText: 'جديد',
      badgeColor: '#10B981',
      featuresListAr: [
        'محتوى حصري ومتخصص',
        'وصفات سهلة التطبيق',
        'نصائح عملية يومية',
        'تحميل فوري',
      ],
      metaTitleAr: 'الكتب الإلكترونية - كتب التغذية والتخسيس | رشيقة',
      metaDescAr: 'كتب إلكترونية متخصصة في التغذية والتخسيس. وصفات طبيعية ونصائح عملية. محتوى حصري وسهل التطبيق. احصل عليها الآن!',
      ogImage: '/images/sections/ebooks-og.jpg',
      displayOrder: 2,
      isActive: true,
      showOnHomepage: true,
      showProductCount: true,
    },
    {
      slug: 'nutrition-programs',
      nameAr: 'برامج التغذية',
      nameEn: 'Nutrition Programs',
      descriptionAr: 'خطط غذائية متوازنة ومدروسة لحياة صحية ووزن مثالي مع متابعة ودعم',
      descriptionEn: 'Balanced and studied nutrition plans for healthy life and ideal weight with follow-up and support',
      iconName: 'Apple',
      iconColor: '#10B981',
      gradientFrom: '#10B981',
      gradientTo: '#059669',
      bgColor: '#ECFDF5',
      badgeText: 'موصى به',
      badgeColor: '#7DD6A5',
      featuresListAr: [
        'خطط غذائية متوازنة',
        'مناسبة للحياة اليومية',
        'نتائج طويلة المدى',
        'سهلة التطبيق',
      ],
      metaTitleAr: 'برامج التغذية - خطط غذائية صحية ومتوازنة | رشيقة',
      metaDescAr: 'برامج تغذية صحية ومتوازنة لحياة أفضل. خطط غذائية مدروسة تناسب نمط حياتك. نتائج مستدامة وصحية. ابدأ الآن!',
      ogImage: '/images/sections/nutrition-programs-og.jpg',
      displayOrder: 3,
      isActive: true,
      showOnHomepage: true,
      showProductCount: true,
    },
    {
      slug: 'health-wellness',
      nameAr: 'الصحة والعافية',
      nameEn: 'Health & Wellness',
      descriptionAr: 'محتوى شامل للعناية بصحتك الجسدية والنفسية وتحسين جودة حياتك',
      descriptionEn: 'Comprehensive content for your physical and mental health and improving your quality of life',
      iconName: 'Heart',
      iconColor: '#EF4444',
      gradientFrom: '#EF4444',
      gradientTo: '#DC2626',
      bgColor: '#FEF2F2',
      badgeText: 'شامل',
      badgeColor: '#EF4444',
      featuresListAr: [
        'صحة جسدية ونفسية',
        'نصائح شاملة',
        'تحسين جودة الحياة',
        'محتوى متنوع',
      ],
      metaTitleAr: 'الصحة والعافية - دليلك للحياة الصحية | رشيقة',
      metaDescAr: 'محتوى شامل للصحة والعافية. نصائح للصحة الجسدية والنفسية. حسّن جودة حياتك بطرق صحية ومجربة. ابدأ الآن!',
      ogImage: '/images/sections/health-wellness-og.jpg',
      displayOrder: 4,
      isActive: true,
      showOnHomepage: true,
      showProductCount: true,
    },
    {
      slug: 'intermittent-fasting',
      nameAr: 'برامج الصيام المتقطع',
      nameEn: 'Intermittent Fasting Programs',
      descriptionAr: 'دليلك الكامل للصيام المتقطع وفوائده في إنقاص الوزن وتحسين الصحة',
      descriptionEn: 'Your complete guide to intermittent fasting and its benefits for weight loss and health improvement',
      iconName: 'Clock',
      iconColor: '#8B5CF6',
      gradientFrom: '#8B5CF6',
      gradientTo: '#7C3AED',
      bgColor: '#F5F3FF',
      badgeText: 'فعال',
      badgeColor: '#8B5CF6',
      featuresListAr: [
        'طريقة مثبتة علميًا',
        'سهلة التطبيق',
        'نتائج سريعة',
        'فوائد صحية متعددة',
      ],
      metaTitleAr: 'برامج الصيام المتقطع - دليلك الكامل | رشيقة',
      metaDescAr: 'برامج الصيام المتقطع الفعالة. طريقة مثبتة علميًا لإنقاص الوزن وتحسين الصحة. دليل شامل وسهل التطبيق. ابدأ الآن!',
      ogImage: '/images/sections/intermittent-fasting-og.jpg',
      displayOrder: 5,
      isActive: true,
      showOnHomepage: true,
      showProductCount: true,
    },
  ];

  for (const sectionData of sections) {
    try {
      const existingSection = await prisma.section.findUnique({
        where: { slug: sectionData.slug },
      });

      if (existingSection) {
        console.log('⏭️  Section already exists, skipping:', sectionData.nameAr);
      } else {
        const section = await prisma.section.create({
          data: sectionData,
        });
        console.log('✅ Section created:', section.nameAr);
      }
    } catch (error) {
      console.error('⚠️  Error with section:', sectionData.nameAr, error);
    }
  }

  // Create products with COMPLETE fields including SEO - idempotent
  const products = [
    {
      slug: 'takmeem-bila-takmeem',
      nameAr: 'تكميم بلا تكميم',
      nameEn: 'Sleeve Without Surgery',
      shortDescAr: 'برنامج غذائي ذكي يساعدك تنزل وزن بدون عمليات أو ألم، تحكم في الشهية ونزول صحي وآمن يناسب أسلوب حياتك.',
      longDescAr: `🔥 حل ذكي وآمن للي يبغون ينزلون وزنهم ويغيّرون أسلوب حياتهم بدون عمليات، بدون ألم، وبدون مخاطر.

البرنامج مصمم عشان يساعدك تسيطر على شهيتك، تقلل كميات الأكل، وتلتزم بالدايت بسهولة ومن غير حرمان.

✨ ليش تختار تكميم بلا تكميم؟

• نظام غذائي مدروس علميًا يخليك تحس بالشبع بسرعة
• يرفع معدل الحرق ويساعدك تستمر على نمط صحي
• يناسب حياتك اليومية بدون تعقيد أو حرمان
• بديل آمن 100% لعملية التكميم بدون مخاطر جراحية
• نتائج ملموسة من الأسبوع الأول

💪 مناسب للي جرّبوا دايتات كثيرة وما نجحت، أو اللي متخوفين من عملية التكميم.

🎯 النتائج المتوقعة:
- نزول وزن تدريجي وصحي (5-8 كيلو شهريًا)
- تحكم كامل في الشهية والجوع
- تحسن ملحوظ في مستوى الطاقة
- عادات غذائية صحية تدوم مدى الحياة

⚡ ابدأ اليوم وشوف الفرق بنفسك!`,
      taglineAr: 'غير جسمك… وغير حياتك، بدون عملية 💪🔥',
      priceAmount: 1000,
      compareAtPrice: 1400,
      coverImageUrl: '/images/products/takmeem-bila-takmeem.jpeg',
      previewImages: [],
      benefitsListAr: [
        'نزول وزن تدريجي وصحي (5-8 كيلو شهريًا)',
        'بدون جراحة ولا تدخل طبي ولا مخاطر',
        'يساعد على تقليل الشهية والجوع بشكل طبيعي',
        'مناسب للرجال والنساء من جميع الأعمار',
        'سهل التطبيق مع نمط الحياة اليومي',
        'خطة غذائية مفصلة لمدة 30 يوم',
        'نصائح عملية للاستمرارية والنجاح',
        'دعم فني عبر واتساب طوال فترة البرنامج',
      ],
      whoItsForAr: 'مثالي للي جرّبوا دايتات كثيرة وما نجحت، أو اللي متخوفين من عملية التكميم ويبحثون عن بديل آمن وفعال',
      metaTitleAr: 'تكميم بلا تكميم - برنامج تخسيس بدون عمليات | رشيقة',
      metaDescAr: 'برنامج غذائي ذكي لإنقاص الوزن بدون عمليات جراحية. نزول صحي وآمن 5-8 كيلو شهريًا. بديل آمن لعملية التكميم. احصل عليه الآن!',
      averageRating: 4.9,
      reviewCount: 2847,
      displayOrder: 1,
      category: 'premium',
      pdfFilePath: 'products/takmeem-bila-takmeem.pdf',
      isActive: true,
    },
    {
      slug: 'al-hemya-al-solokiya',
      nameAr: 'الحمية السلوكية',
      nameEn: 'Behavioral Diet',
      shortDescAr: 'طريقة ذكية لتعديل عادات الأكل بدون حرمان، تساعدك تتحكم في شهيتك وتنزل وزن بشكل صحي ومستمر.',
      longDescAr: `🧠 مو دايت حرمان ولا حساب سعرات طول اليوم… هي طريقة ذكية تغيّر علاقتك مع الأكل من الأساس!

الحمية السلوكية تركّز على تعديل عاداتك اليومية، توقيت أكلك، طريقة اختيارك للأكل، وكيف تسمع لجسمك وقت الجوع والشبع.

✨ ليش الحمية السلوكية مختلفة؟

• تخليك تأكل بوعي وتشبع أسرع
• توقف الأكل العاطفي والعادات السيئة
• بدون حرمان أو قوائم ممنوعات
• تغيير حقيقي يدوم مدى الحياة
• نتائج تظهر من الأسبوع الأول

💪 مناسبة للي تعبوا من الرجيمات القاسية ويبغون حل واقعي يستمر معهم، وينزل وزنهم بطريقة طبيعية وآمنة.

🎯 ماذا ستتعلم؟
- تقنيات الأكل الواعي (Mindful Eating)
- كيف تتحكم في الشهية بدون حرمان
- استراتيجيات التعامل مع الأكل العاطفي
- بناء عادات غذائية صحية تدوم
- خطة عملية لمدة 8 أسابيع

🔥 النتائج المتوقعة:
- نزول وزن صحي ومستدام (4-6 كيلو شهريًا)
- تحسن العلاقة مع الطعام
- تحكم أفضل في الشهية والرغبات
- عادات صحية تستمر مدى الحياة

⚡ غير تفكيرك بالأكل… ويتغير جسمك تلقائيًا!`,
      taglineAr: 'غير تفكيرك بالأكل… ويتغير جسمك تلقائيًا 💪🔥',
      priceAmount: 1000,
      compareAtPrice: 1500,
      coverImageUrl: '/images/products/al-hemya-al-solokiya.jpeg',
      previewImages: [],
      benefitsListAr: [
        'تغيّر عاداتك الغذائية مو بس وزنك',
        'بدون حرمان أو دايت قاسي أو قوائم ممنوعات',
        'تحكم أفضل في الشهية والأكل العاطفي',
        'نتائج تدوم على المدى الطويل',
        'تناسب أسلوب حياتك اليومي بسهولة',
        'تقنيات الأكل الواعي المثبتة علميًا',
        'خطة عملية لمدة 8 أسابيع',
        'استراتيجيات التعامل مع المواقف الصعبة',
      ],
      whoItsForAr: 'مثالي للي تعبوا من الرجيمات القاسية ويبغون حل واقعي يستمر معهم، وللي يعانون من الأكل العاطفي',
      metaTitleAr: 'الحمية السلوكية - غير علاقتك مع الطعام | رشيقة',
      metaDescAr: 'برنامج الحمية السلوكية لتعديل عادات الأكل بدون حرمان. تحكم في الشهية والأكل العاطفي. نزول وزن صحي ومستدام. ابدأ الآن!',
      averageRating: 4.8,
      reviewCount: 3156,
      displayOrder: 2,
      category: 'premium',
      pdfFilePath: 'products/al-hemya-al-solokiya.pdf',
      isActive: true,
    },
    {
      slug: 'al-hemya-al-maiya',
      nameAr: 'الحمية المائية',
      nameEn: 'Water Diet',
      shortDescAr: 'اكتشف الحمية المائية السهلة والفعّالة لإنقاص الوزن بسرعة وتحسين صحتك. خطط يومية، نصائح مبتكرة، ونتائج ملموسة بدون حرمان.',
      longDescAr: `💧 تجربة مختلفة تعطي جسمك فرصة يرتاح، يتنظف، ويرجع توازنه من جديد!

الحمية المائية تعتمد على شرب كميات مدروسة من الماء مع تنظيم بسيط للأكل، تساعدك تقلل الانتفاخ، تحس بخفة واضحة، وتدعم نزول الوزن بطريقة هادئة وآمنة.

✨ فوائد الحمية المائية:

• تقلل الانتفاخ واحتباس السوائل بسرعة
• تحسّن الهضم والنشاط اليومي
• تساعد على نزول وزن تدريجي وصحي
• تنظف الجسم من السموم بشكل طبيعي
• سهلة التطبيق ومناسبة للحياة اليومية
• تعطيك إحساس بالخفة والانتعاش

💪 مو حرمان ولا تعب، هي إعادة ضبط لجسمك وعاداتك اليومية.

🎯 ماذا يتضمن البرنامج؟
- جدول شرب الماء المثالي حسب وزنك
- خطة غذائية خفيفة ومتوازنة
- أفضل الأوقات لشرب الماء لحرق الدهون
- وصفات مياه منكهة طبيعية ولذيذة
- نصائح لتحسين الهضم والتخلص من السموم

🔥 النتائج المتوقعة:
- نزول 3-5 كيلو في الأسبوعين الأولين
- تقليل الانتفاخ بشكل ملحوظ
- تحسن في البشرة والطاقة
- عادات شرب صحية تستمر معك

⚡ اشرب صح… وجسمك يرد عليك!`,
      taglineAr: 'اشرب صح… وجسمك يرد عليك 💧✨',
      priceAmount: 650,
      compareAtPrice: 900,
      coverImageUrl: '/images/products/al-hemya-al-maiya.jpeg',
      previewImages: [],
      benefitsListAr: [
        'تقلل الانتفاخ واحتباس السوائل بسرعة',
        'تساعد على نزول وزن تدريجي (3-5 كيلو أسبوعين)',
        'تحسّن الهضم والنشاط اليومي',
        'سهلة التطبيق ومناسبة للحياة اليومية',
        'تعطيك إحساس بالخفة والانتعاش',
        'تنظف الجسم من السموم طبيعيًا',
        'تحسن صحة البشرة والشعر',
        'جدول مفصل لشرب الماء حسب وزنك',
      ],
      whoItsForAr: 'مثالي للي يبغون بداية خفيفة، أو يبغون يصفّون الجسم من السموم، أو يعانون من الانتفاخ واحتباس السوائل',
      metaTitleAr: 'الحمية المائية - نظف جسمك وانزل وزنك | رشيقة',
      metaDescAr: 'برنامج الحمية المائية لإنقاص الوزن وتنظيف الجسم. نزول 3-5 كيلو في أسبوعين. تقليل الانتفاخ وتحسين الهضم. خطة سهلة وفعالة!',
      averageRating: 4.8,
      reviewCount: 1923,
      displayOrder: 3,
      category: 'premium',
      pdfFilePath: 'products/al-hemya-al-maiya.pdf',
      isActive: true,
    },
    {
      slug: 'hemyet-al-taware',
      nameAr: 'حمية الطوارئ',
      nameEn: 'Emergency Diet',
      shortDescAr: 'نظام غذائي سريع يساعدك تنزل وزن بوقت قصير، يقلل الانتفاخ، ويعيد ضبط عادات الأكل بنتائج واضحة وآمنة.',
      longDescAr: `⚡ حل سريع وفعّال للي يبغون نتيجة واضحة بزمن قصير!

سواء عندك مناسبة قريبة، سفر، أو تبغى دفعة قوية لبداية مشوار النزول في الوزن - حمية الطوارئ هي الحل المثالي.

✨ ليش حمية الطوارئ؟

• نتائج سريعة وملموسة من أول أسبوع
• تتخلص من الانتفاخ والاحتباس بسرعة
• تقلل الشهية وتعيد ترتيب عادات الأكل
• بدون حرمان قاسي أو تعب
• خطة واضحة وسهلة التطبيق

💪 الحمية مصممة بطريقة ذكية تساعد جسمك يتخلص من الانتفاخ والاحتباس، تقلل الشهية، وتعيد ترتيب عادات الأكل.

🎯 ماذا يتضمن البرنامج؟
- خطة غذائية مفصلة لمدة 7-14 يوم
- قوائم طعام جاهزة وسهلة التحضير
- توقيت مثالي للوجبات لأقصى نتيجة
- نصائح لتسريع النتائج بشكل آمن
- خطة انتقالية للحفاظ على النتائج

🔥 النتائج المتوقعة:
- نزول 3-5 كيلو في أول أسبوع
- تقليل واضح في الانتفاخ والوزن المائي
- تحكم أفضل في الشهية
- طاقة أعلى ونشاط أكبر
- جاهزية نفسية وجسدية لأي نظام صحي

⚡ مو دايت قاسي ولا مؤقت وبس، هي خطة طوارئ تجهّز جسمك للمرحلة اللي بعدها!`,
      taglineAr: 'لما الوقت يضغطك… الحل يكون ذكي وسريع 🔥💪',
      priceAmount: 400,
      compareAtPrice: 700,
      coverImageUrl: '/images/products/hemyet-al-taware.jpeg',
      previewImages: [],
      benefitsListAr: [
        'نزول ملحوظ بوقت قصير (3-5 كيلو أسبوع)',
        'تقليل الانتفاخ والوزن المائي بسرعة',
        'تحكم أفضل في الشهية والرغبات',
        'سهلة التطبيق وتناسب نمط الحياة',
        'مثالية للبداية أو إعادة الضبط',
        'خطة غذائية مفصلة 7-14 يوم',
        'قوائم طعام جاهزة وسهلة',
        'خطة انتقالية للحفاظ على النتائج',
      ],
      whoItsForAr: 'مثالي للي عندهم مناسبة قريبة، سفر، أو يبغون دفعة قوية لبداية مشوار النزول في الوزن، أو لإعادة ضبط الجسم',
      metaTitleAr: 'حمية الطوارئ - نزول سريع وآمن للوزن | رشيقة',
      metaDescAr: 'برنامج حمية الطوارئ لنزول سريع في الوزن. 3-5 كيلو في أسبوع. مثالي للمناسبات والسفر. خطة واضحة وسهلة. احصل عليه الآن!',
      averageRating: 4.8,
      reviewCount: 1567,
      displayOrder: 4,
      category: 'entry',
      pdfFilePath: 'products/hemyet-al-taware.pdf',
      isActive: true,
    },
    {
      slug: 'kutayeb-al-qurunful',
      nameAr: 'كتيب القرنفل للتنحيف',
      nameEn: 'Clove Weight Loss Booklet',
      shortDescAr: 'اكتشف وصفات طبيعية وحيل فعّالة لحرق الدهون وتحسين الهضم والوصول لجسم رشيق بطريقة سهلة وآمنة.',
      longDescAr: `🌿 كتيب القرنفل للتنحيف – دليلك النهائي لتخسيس صحي وفعال!

اكتشف أسرار طبيعية تساعدك تحرق الدهون بسرعة، تحسن الهضم، وتنظف جسمك من السموم. وصفات سهلة، خطوات عملية، ونصائح يومية تخليك توصل لجسم رشيق بدون تعب أو حرمان.

✨ ليش كتيب القرنفل؟

• وصفات طبيعية 100% باستخدام القرنفل
• تقنيات فعّالة لحرق الدهون العنيدة
• تحسين الهضم وإزالة السموم
• طريقة آمنة وسهلة للوصول لجسم رشيق
• بدون حرمان أو إرهاق أو مواد كيميائية

💪 هذا الكتيب صُمم خصيصاً لكل شخص يبغى يبدأ رحلته نحو رشاقة وصحة أفضل بطريقة آمنة وطبيعية.

🎯 ماذا ستجد في الكتيب؟
- وصفات طبيعية بالقرنفل لحرق الدهون
- طريقة تحضير مشروب القرنفل السحري
- أفضل الأوقات لتناول القرنفل لأقصى فائدة
- خلطات القرنفل مع مكونات طبيعية أخرى
- نصائح لتحسين الهضم والتخلص من الانتفاخ
- جدول يومي لاستخدام القرنفل

🔥 فوائد القرنفل للتنحيف:
- يسرع عملية الأيض وحرق الدهون
- يقلل الشهية بشكل طبيعي
- يحسن الهضم ويمنع الانتفاخ
- ينظف الجسم من السموم
- يعزز مستوى الطاقة والنشاط

⚡ أسرار طبيعية لجسم رشيق بدون تعب!`,
      taglineAr: 'أسرار طبيعية لجسم رشيق 🌿✨',
      priceAmount: 500,
      compareAtPrice: 800,
      coverImageUrl: '/images/products/kutayeb-al-qurunful.jpeg',
      previewImages: [],
      benefitsListAr: [
        'وصفات طبيعية باستخدام القرنفل',
        'تقنيات فعّالة لحرق الدهون العنيدة',
        'تحسين الهضم وإزالة السموم طبيعيًا',
        'طريقة آمنة وسهلة للوصول لجسم رشيق',
        'بدون حرمان أو إرهاق أو مواد كيميائية',
        'مشروب القرنفل السحري لحرق الدهون',
        'خلطات طبيعية مع مكونات متوفرة',
        'جدول يومي سهل التطبيق',
      ],
      whoItsForAr: 'مثالي للي يبحثون عن حلول طبيعية وعشبية لخسارة الوزن، وللي يفضلون الطرق التقليدية الآمنة',
      metaTitleAr: 'كتيب القرنفل للتنحيف - وصفات طبيعية لحرق الدهون | رشيقة',
      metaDescAr: 'كتيب القرنفل للتنحيف - 5+ وصفة طبيعية لحرق الدهون وتحسين الهضم. طرق آمنة وفعالة للوصول لجسم رشيق. احصل عليه الآن!',
      averageRating: 4.9,
      reviewCount: 1834,
      displayOrder: 5,
      category: 'entry',
      pdfFilePath: 'products/kutayeb-al-qurunful.pdf',
      isActive: true,
    },
  ];

  for (const productData of products) {
    try {
      const existingProduct = await prisma.product.findUnique({
        where: { slug: productData.slug },
      });

      if (existingProduct) {
        console.log('⏭️  Product already exists, skipping:', productData.nameAr);
      } else {
        const product = await prisma.product.create({
          data: productData,
        });
        console.log('✅ Product created:', product.nameAr);
      }
    } catch (error) {
      console.error('⚠️  Error with product:', productData.nameAr, error);
    }
  }

  // Link products to sections (many-to-many relationships)
  console.log('\n📎 Linking products to sections...');

  const productSectionMappings = [
    // Weight Loss Programs section
    {
      sectionSlug: 'weight-loss-programs',
      productSlugs: [
        'takmeem-bila-takmeem',
        'al-hemya-al-solokiya',
        'al-hemya-al-maiya',
        'hemyet-al-taware',
      ],
    },
    // E-Books section
    {
      sectionSlug: 'ebooks',
      productSlugs: ['kutayeb-al-qurunful'],
    },
    // Nutrition Programs section
    {
      sectionSlug: 'nutrition-programs',
      productSlugs: [
        'takmeem-bila-takmeem',
        'al-hemya-al-solokiya',
        'al-hemya-al-maiya',
      ],
    },
    // Health & Wellness section
    {
      sectionSlug: 'health-wellness',
      productSlugs: [
        'al-hemya-al-maiya',
        'kutayeb-al-qurunful',
        'al-hemya-al-solokiya',
      ],
    },
    // Intermittent Fasting section
    {
      sectionSlug: 'intermittent-fasting',
      productSlugs: ['al-hemya-al-maiya', 'hemyet-al-taware'],
    },
  ];

  for (const mapping of productSectionMappings) {
    try {
      const section = await prisma.section.findUnique({
        where: { slug: mapping.sectionSlug },
      });

      if (!section) {
        console.log('⚠️  Section not found:', mapping.sectionSlug);
        continue;
      }

      let displayOrder = 1;
      for (const productSlug of mapping.productSlugs) {
        const product = await prisma.product.findUnique({
          where: { slug: productSlug },
        });

        if (!product) {
          console.log('⚠️  Product not found:', productSlug);
          continue;
        }

        // Check if relationship already exists
        const existingLink = await prisma.sectionProduct.findUnique({
          where: {
            sectionId_productId: {
              sectionId: section.id,
              productId: product.id,
            },
          },
        });

        if (existingLink) {
          console.log(
            '⏭️  Link already exists:',
            section.nameAr,
            '→',
            product.nameAr
          );
        } else {
          await prisma.sectionProduct.create({
            data: {
              sectionId: section.id,
              productId: product.id,
              displayOrder: displayOrder,
            },
          });
          console.log(
            '✅ Linked:',
            section.nameAr,
            '→',
            product.nameAr,
            `(order: ${displayOrder})`
          );
        }

        displayOrder++;
      }
    } catch (error) {
      console.error('⚠️  Error linking section:', mapping.sectionSlug, error);
    }
  }

  // Seed homepage testimonials
  console.log('\n🎨 Seeding homepage testimonials...');
  
  const testimonials = [
    {
      imageUrl: '/images/testimonials/testimonial-1.jpeg',
      altText: 'شهادة عميل - نتائج حقيقية',
      displayOrder: 1,
    },
    {
      imageUrl: '/images/testimonials/testimonial-2.jpeg',
      altText: 'شهادة عميل - نتائج حقيقية',
      displayOrder: 2,
    },
    {
      imageUrl: '/images/testimonials/testimonial-3.jpeg',
      altText: 'شهادة عميل - نتائج حقيقية',
      displayOrder: 3,
    },
    {
      imageUrl: '/images/testimonials/testimonial-4.jpeg',
      altText: 'شهادة عميل - نتائج حقيقية',
      displayOrder: 4,
    },
    {
      imageUrl: '/images/testimonials/testimonial-5.jpeg',
      altText: 'شهادة عميل - نتائج حقيقية',
      displayOrder: 5,
    },
    {
      imageUrl: '/images/testimonials/testimonial-6.jpeg',
      altText: 'شهادة عميل - نتائج حقيقية',
      displayOrder: 6,
    },
  ];

  for (const testimonial of testimonials) {
    try {
      // Check if testimonial already exists
      const existing = await prisma.homepageTestimonial.findFirst({
        where: { imageUrl: testimonial.imageUrl },
      });

      if (existing) {
        console.log(`⏭️  Testimonial already exists: ${testimonial.imageUrl}`);
        continue;
      }

      await prisma.homepageTestimonial.create({
        data: testimonial,
      });

      console.log(`✅ Created testimonial: ${testimonial.imageUrl}`);
    } catch (error) {
      console.error('⚠️  Error with testimonial:', testimonial.imageUrl, error);
    }
  }

  console.log('\n🎉 Database seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
