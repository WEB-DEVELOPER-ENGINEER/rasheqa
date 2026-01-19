import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.adminUser.upsert({
    where: { email: 'admin@rasheqa.shop' },
    update: {},
    create: {
      email: 'admin@rasheqa.shop',
      name: 'مدير النظام',
      passwordHash: adminPassword,
      isActive: true,
    },
  });
  console.log('✅ Admin user created:', admin.email);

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
      priceAmount: 250000, // 2500 EGP in piastres
      compareAtPrice: null,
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
      priceAmount: 200000, // 2000 EGP in piastres
      compareAtPrice: null,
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
      priceAmount: 300000, // 3000 EGP in piastres
      compareAtPrice: null,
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
      priceAmount: 100000, // 1000 EGP in piastres
      compareAtPrice: null,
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
      priceAmount: 90000, // 900 EGP in piastres
      compareAtPrice: null,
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
    const product = await prisma.product.upsert({
      where: { slug: productData.slug },
      update: productData,
      create: productData,
    });
    console.log('✅ Product created:', product.nameAr);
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
