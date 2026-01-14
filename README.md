# رشيقة - Rasheqa

منصة بيع كتب الدايت الرقمية للسوق المصري

## 🌟 نظرة عامة

رشيقة هي منصة متخصصة في بيع كتب وأدلة الدايت الرقمية (PDF) للمستخدمين في مصر. تتميز المنصة بـ:

- 🇪🇬 واجهة عربية بالكامل مع دعم RTL
- 📱 تصميم Mobile-First محسن للجوال
- 💳 دفع عبر Instapay مع تأكيد يدوي
- 🔒 حماية المحتوى بربط الجهاز
- 📲 تواصل عبر WhatsApp

## 🚀 البدء السريع

### المتطلبات

- Node.js 18+
- PostgreSQL
- حساب AWS S3 (لتخزين ملفات PDF)
- حساب Resend (للبريد الإلكتروني)

### التثبيت

```bash
# استنساخ المشروع
git clone <repository-url>
cd rasheqa

# تثبيت الحزم
npm install

# نسخ ملف البيئة
cp .env.example .env.local

# تعديل .env.local بإضافة القيم الصحيحة
```

### إعداد قاعدة البيانات

```bash
# توليد Prisma Client
npm run db:generate

# تطبيق الـ Schema على قاعدة البيانات
npm run db:push

# إضافة البيانات الأولية (المنتجات + حساب الأدمن)
npm run db:seed
```

### التشغيل

```bash
# وضع التطوير
npm run dev

# البناء للإنتاج
npm run build
npm start
```

## 📁 هيكل المشروع

```
rasheqa/
├── prisma/                 # قاعدة البيانات
│   └── schema.prisma       # مخطط Prisma
├── scripts/
│   └── seed.ts             # ملف البذر
├── public/
│   └── images/             # الصور العامة
├── src/
│   ├── app/                # App Router
│   │   ├── admin/          # لوحة التحكم
│   │   ├── api/            # API Routes
│   │   ├── checkout/       # صفحة الدفع
│   │   ├── products/       # صفحات المنتجات
│   │   ├── view/           # عارض PDF المحمي
│   │   ├── privacy/        # سياسة الخصوصية
│   │   ├── terms/          # شروط الاستخدام
│   │   └── refund-policy/  # سياسة الاسترجاع
│   ├── components/         # المكونات
│   │   └── sections/       # أقسام الصفحة الرئيسية
│   ├── lib/                # المكتبات والأدوات
│   │   ├── auth.ts         # NextAuth
│   │   ├── db.ts           # Prisma Client
│   │   ├── s3.ts           # AWS S3
│   │   ├── email.ts        # Resend
│   │   ├── fingerprint.ts  # بصمة الجهاز
│   │   ├── utils.ts        # أدوات مساعدة
│   │   └── validation.ts   # Zod Schemas
│   └── types/              # TypeScript Types
└── spec/                   # المواصفات
```

## 🔐 حماية المحتوى

المنصة تستخدم نظام حماية متعدد المستويات:

1. **بصمة الجهاز**: ربط رابط الوصول بجهاز واحد
2. **روابط آمنة**: توكن عشوائي بطول 64 حرف
3. **انتهاء الصلاحية**: الروابط صالحة لمدة سنة
4. **منع التحميل**: لا يمكن تحميل أو طباعة أو نسخ المحتوى
5. **علامة مائية**: اسم العميل على المحتوى
6. **تسجيل المخالفات**: تسجيل محاولات الوصول غير المصرح بها

## 💰 نظام الدفع

يتم الدفع عبر تحويل Instapay:

1. العميل يقدم طلب الشراء
2. يظهر للعميل رقم المحفظة والمبلغ
3. العميل يحول المبلغ
4. العميل يرسل إيصال الدفع عبر WhatsApp
5. الأدمن يتحقق ويؤكد الطلب
6. يتم إرسال رابط الوصول تلقائياً

## 👤 لوحة التحكم

الأدمن الافتراضي:
- البريد: `admin@rasheqa.com`
- كلمة المرور: `admin123`

⚠️ **تحذير**: غيّر كلمة المرور فور تسجيل الدخول الأول!

### صلاحيات الأدمن

- عرض وإدارة الطلبات
- تأكيد الدفع
- إنشاء روابط الوصول
- إلغاء الروابط
- إدارة المنتجات
- معالجة طلبات الاسترجاع

## 🌐 متغيرات البيئة

```env
# Database
DATABASE_URL="postgresql://..."

# Auth
AUTH_SECRET="..."
AUTH_URL="http://localhost:3000"

# AWS S3
AWS_REGION="..."
AWS_ACCESS_KEY_ID="..."
AWS_SECRET_ACCESS_KEY="..."
S3_BUCKET_NAME="..."

# Email
RESEND_API_KEY="..."
FROM_EMAIL="..."

# WhatsApp
WHATSAPP_NUMBER="+20..."
NEXT_PUBLIC_WHATSAPP_NUMBER="+20..."

# Instapay
INSTAPAY_PHONE="..."
INSTAPAY_NAME="..."

# Site
NEXT_PUBLIC_SITE_URL="..."
```

## 📱 الميزات

- ✅ واجهة عربية RTL
- ✅ تصميم متجاوب
- ✅ صفحة رئيسية جذابة
- ✅ صفحات منتجات مفصلة
- ✅ عملية شراء سلسة
- ✅ تعليمات دفع واضحة
- ✅ عارض PDF محمي
- ✅ لوحة تحكم كاملة
- ✅ نظام طلبات متكامل
- ✅ حماية المحتوى
- ✅ ضمان استرجاع 14 يوم
- ✅ صفحات قانونية

## 🛠️ التقنيات

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL + Prisma
- **Auth**: NextAuth v5
- **Storage**: AWS S3
- **Email**: Resend
- **Validation**: Zod

## 📄 الترخيص

جميع الحقوق محفوظة © رشيقة
