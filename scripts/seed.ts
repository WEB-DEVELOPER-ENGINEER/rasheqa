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

  // Create sections (categories) - idempotent
  const sections = [
    {
      slug: 'weight-loss-programs',
      nameAr: 'برامج التخسيس',
      nameEn: 'Weight Loss Programs',
      descriptionAr: 'برامج متكاملة لإنقاص الوزن بطرق صحية وفعالة ومجربة',
      descriptionEn: 'Complete programs for healthy and effective weight loss',
      displayOrder: 1,
      isActive: true,
    },
    {
      slug: 'ebooks',
      nameAr: 'الكتب الإلكترونية',
      nameEn: 'E-Books',
      descriptionAr: 'كتب رقمية متخصصة في التغذية والصحة والتخسيس',
      descriptionEn: 'Digital books specialized in nutrition, health and weight loss',
      displayOrder: 2,
      isActive: true,
    },
    {
      slug: 'nutrition-programs',
      nameAr: 'برامج التغذية',
      nameEn: 'Nutrition Programs',
      descriptionAr: 'خطط غذائية متوازنة لحياة صحية ووزن مثالي',
      descriptionEn: 'Balanced nutrition plans for healthy life and ideal weight',
      displayOrder: 3,
      isActive: true,
    },
    {
      slug: 'health-wellness',
      nameAr: 'الصحة والعافية',
      nameEn: 'Health & Wellness',
      descriptionAr: 'محتوى شامل للعناية بصحتك الجسدية والنفسية',
      descriptionEn: 'Comprehensive content for your physical and mental health',
      displayOrder: 4,
      isActive: true,
    },
    {
      slug: 'intermittent-fasting',
      nameAr: 'برامج الصيام المتقطع',
      nameEn: 'Intermittent Fasting Programs',
      descriptionAr: 'دليلك الكامل للصيام المتقطع وفوائده في إنقاص الوزن',
      descriptionEn: 'Your complete guide to intermittent fasting and weight loss benefits',
      displayOrder: 5,
      isActive: true,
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

  // Create products based on PRODUCT_CATALOG.md - Correct Data
  const products = [
    {
      slug: 'takmeem-bila-takmeem',
      nameAr: 'تكميم بلا تكميم',
      nameEn: 'Sleeve Without Surgery',
      shortDescAr: 'برنامج غذائي ذكي يساعدك تنزل وزن بدون عمليات أو ألم، تحكم في الشهية ونزول صحي وآمن يناسب أسلوب حياتك.',
      longDescAr: `حل ذكي وآمن للي يبغون ينزلون وزنهم ويغيّرون أسلوب حياتهم بدون عمليات، بدون ألم، وبدون مخاطر.

البرنامج مصمم عشان يساعدك تسيطر على شهيتك، تقلل كميات الأكل، وتلتزم بالدايت بسهولة ومن غير حرمان.

يعتمد على نظام غذائي مدروس يخليك تحس بالشبع بسرعة، يرفع معدل الحرق، ويساعدك تستمر على نمط صحي يناسب حياتك اليومية. مناسب للي جرّبوا دايتات كثيرة وما نجحت، أو اللي متخوفين من عملية التكميم.`,
      taglineAr: 'غير جسمك… وغير حياتك، بدون عملية 💪🔥',
      priceAmount: 1000, // 1000 EGP
      compareAtPrice: 1400, // 1400 EGP
      coverImageUrl: '/images/products/takmeem-bila-takmeem.jpeg',
      previewImages: [],
      benefitsListAr: [
        'نزول وزن تدريجي وصحي',
        'بدون جراحة ولا تدخل طبي',
        'يساعد على تقليل الشهية والجوع',
        'مناسب للرجال والنساء',
        'سهل التطبيق مع نمط الحياة اليومي',
      ],
      whoItsForAr: 'للي جرّبوا دايتات كثيرة وما نجحت، أو اللي متخوفين من عملية التكميم',
      averageRating: null,
      reviewCount: 0,
      displayOrder: 1,
      category: 'premium',
      pdfFilePath: 'products/takmeem-bila-takmeem.pdf',
    },
    {
      slug: 'al-hemya-al-solokiya',
      nameAr: 'الحمية السلوكية',
      nameEn: 'Behavioral Diet',
      shortDescAr: 'طريقة ذكية لتعديل عادات الأكل بدون حرمان، تساعدك تتحكم في الشهتك وتنزل وزن بشكل صحي ومستمر.',
      longDescAr: `مو دايت حرمان ولا حساب سعرات طول اليوم… هي طريقة ذكية تغيّر علاقتك مع الأكل من الأساس 🍽️

الحمية السلوكية تركّز على تعديل عاداتك اليومية، توقيت أكلك، طريقة اختيارك للأكل، وكيف تسمع لجسمك وقت الجوع والشبع. تخليك تأكل بوعي، تشبع أسرع، وتوقف الأكل العاطفي بدون ما تحس إنك مجبور.

مناسبة للي تعبوا من الرجيمات القاسية ويبغون حل واقعي يستمر معهم، وينزل وزنهم بطريقة طبيعية وآمنة.`,
      taglineAr: 'غير تفكيرك بالأكل… ويتغير جسمك تلقائيًا 💪🔥',
      priceAmount: 1000, // 1000 EGP
      compareAtPrice: 1500, // 1500 EGP
      coverImageUrl: '/images/products/al-hemya-al-solokiya.jpeg',
      previewImages: [],
      benefitsListAr: [
        'تغيّر عاداتك مو بس وزنك',
        'بدون حرمان أو دايت قاسي',
        'تحكم أفضل في الشهية',
        'نتائج تدوم على المدى الطويل',
        'تناسب أسلوب حياتك اليومي',
      ],
      whoItsForAr: 'للي تعبوا من الرجيمات القاسية ويبغون حل واقعي يستمر معهم',
      averageRating: null,
      reviewCount: 0,
      displayOrder: 2,
      category: 'premium',
      pdfFilePath: 'products/al-hemya-al-solokiya.pdf',
    },
    {
      slug: 'al-hemya-al-maiya',
      nameAr: 'الحمية المائية',
      nameEn: 'Water Diet',
      shortDescAr: 'اكتشف الحمية المائية السهلة والفعّالة لإنقاص الوزن بسرعة وتحسين صحتك. خطط يومية، نصائح مبتكرة، ونتائج ملموسة بدون حرمان.',
      longDescAr: `تجربة مختلفة تعطي جسمك فرصة يرتاح، يتنظف، ويرجع توازنه من جديد 💧

الحمية المائية تعتمد على شرب كميات مدروسة من الماء مع تنظيم بسيط للأكل، تساعدك تقلل الانتفاخ، تحس بخفة واضحة، وتدعم نزول الوزن بطريقة هادئة وآمنة. مو حرمان ولا تعب، هي إعادة ضبط لجسمك وعاداتك اليومية.

مناسبة للي يبغون بداية خفيفة، أو يبغون يصفّون الجسم من السموم، ويحسّنون الهضم بدون دايت قاسي أو التزام معقّد.`,
      taglineAr: 'اشرب صح… وجسمك يرد عليك 💧✨',
      priceAmount: 650, // 650 EGP
      compareAtPrice: 900, // 900 EGP
      coverImageUrl: '/images/products/al-hemya-al-maiya.jpeg',
      previewImages: [],
      benefitsListAr: [
        'تقلل الانتفاخ واحتباس السوائل',
        'تساعد على نزول وزن تدريجي',
        'تحسّن الهضم والنشاط',
        'سهلة التطبيق ومناسبة للحياة اليومية',
        'تعطيك إحساس بالخفة والانتعاش',
      ],
      whoItsForAr: 'للي يبغون بداية خفيفة، أو يبغون يصفّون الجسم من السموم',
      averageRating: 5.0,
      reviewCount: 2,
      displayOrder: 3,
      category: 'premium',
      pdfFilePath: 'products/al-hemya-al-maiya.pdf',
    },
    {
      slug: 'hemyet-al-taware',
      nameAr: 'حمية الطوارئ',
      nameEn: 'Emergency Diet',
      shortDescAr: 'نظام غذائي سريع يساعدك تنزل وزن بوقت قصير، يقلل الانتفاخ، ويعيد ضبط عادات الأكل بنتائج واضحة وآمنة.',
      longDescAr: `حل سريع وفعّال للي يبغون نتيجة واضحة بزمن قصير، سواء عندك مناسبة قريبة، سفر، أو تبغى دفعة قوية لبداية مشوار النزول في الوزن.

الحمية مصممة بطريقة ذكية تساعد جسمك يتخلص من الانتفاخ والاحتباس، تقلل الشهية، وتعيد ترتيب عادات الأكل بدون ما تدخل في دوامة حرمان أو تعب. تركيزها على أكل خفيف، توقيت مضبوط، وخيارات غذائية تخليك تحس بالفرق من أول أيام.

مو دايت قاسي ولا مؤقت وبس، هي خطة طوارئ تجهّز جسمك للمرحلة اللي بعدها وتخليك تدخل أي حمية أو نظام صحي وأنت جاهز نفسيًا وجسديًا.`,
      taglineAr: 'لما الوقت يضغطك… الحل يكون ذكي وسريع 🔥💪',
      priceAmount: 400, // 400 EGP
      compareAtPrice: 700, // 700 EGP
      coverImageUrl: '/images/products/hemyet-al-taware.jpeg',
      previewImages: [],
      benefitsListAr: [
        'نزول ملحوظ بوقت قصير',
        'تقليل الانتفاخ والوزن المائي',
        'تحكم أفضل في الشهية',
        'سهلة التطبيق وتناسب نمط الحياة',
        'مثالية للبداية أو إعادة الضبط',
      ],
      whoItsForAr: 'للي عندهم مناسبة قريبة، سفر، أو يبغون دفعة قوية لبداية مشوار النزول في الوزن',
      averageRating: null,
      reviewCount: 0,
      displayOrder: 4,
      category: 'entry',
      pdfFilePath: 'products/hemyet-al-taware.pdf',
    },
    {
      slug: 'kutayeb-al-qurunful',
      nameAr: 'كتيب القرنفل للتنحيف',
      nameEn: 'Clove Weight Loss Booklet',
      shortDescAr: 'اكتشف وصفات طبيعية وحيل فعّالة لحرق الدهون وتحسين الهضم والوصول لجسم رشيق بطريقة سهلة وآمنة.',
      longDescAr: `كتيب القرنفل للتنحيف – دليلك النهائي لتخسيس صحي وفعال! 🌿

مع كتيب القرنفل، بتكتشف أسرار طبيعية تساعدك تحرق الدهون بسرعة، تحسن الهضم، وتنظف جسمك من السموم. وصفات سهلة، خطوات عملية، ونصائح يومية تخليك توصل لجسم رشيق بدون تعب أو حرمان.

هذا الكتيب صُمم خصيصاً لكل شخص يبغى يبدأ رحلته نحو رشاقة وصحة أفضل بطريقة آمنة وطبيعية.`,
      taglineAr: 'أسرار طبيعية لجسم رشيق 🌿',
      priceAmount: 500, // 500 EGP
      compareAtPrice: 800, // 800 EGP
      coverImageUrl: '/images/products/kutayeb-al-qurunful.jpeg',
      previewImages: [],
      benefitsListAr: [
        'وصفات طبيعية باستخدام القرنفل',
        'تقنيات فعّالة لحرق الدهون',
        'تحسين الهضم وإزالة السموم',
        'طريقة آمنة وسهلة للوصول لجسم رشيق',
        'بدون حرمان أو إرهاق',
      ],
      whoItsForAr: 'للي يبحثون عن حلول طبيعية وعشبية لخسارة الوزن',
      averageRating: null,
      reviewCount: 0,
      displayOrder: 5,
      category: 'entry',
      pdfFilePath: 'products/kutayeb-al-qurunful.pdf',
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

  console.log('🎉 Database seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
