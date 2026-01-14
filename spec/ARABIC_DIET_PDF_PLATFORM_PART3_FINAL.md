# ARABIC DIET PDF PLATFORM - PART 3
## Admin Panel, Legal Compliance, Performance & Deployment

*Final section of specification*

---

## VI. ADMIN PANEL (LEAN OPERATIONS)

### 6.1 Admin Philosophy

**This is NOT a complex CMS.** This is a **lightweight operations dashboard** for:
- Adding/editing products
- Viewing orders
- Processing refunds
- Viewing analytics

**Design Principles:**
- **Simple > Feature-rich**: Only what's needed
- **Mobile-friendly**: Admin can manage from phone
- **Fast**: No unnecessary queries or heavy pages
- **Secure**: Role-based access, audit logs

### 6.2 Admin Pages

#### **Dashboard** (`/admin`)

```
┌──────────────────────────────────────────────────────────┐
│  [SIDEBAR MENU]                                          │
│  📊 Dashboard                                            │
│  📦 Products                                             │
│  💰 Orders                                               │
│  👥 Customers                                            │
│  ↩️ Refunds                                              │
│  📈 Analytics                                            │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│                     QUICK STATS                          │
│  ┌──────────┬──────────┬──────────┬──────────┐          │
│  │ Revenue  │  Orders  │ Customers│ Refunds  │          │
│  │ 12,500 SR│    145   │    128   │    3     │          │
│  │ This Month│ This Week│  Total   │ Pending  │          │
│  └──────────┴──────────┴──────────┴──────────┘          │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│              RECENT ORDERS (Last 10)                     │
│  Order #  │ Customer   │ Product  │ Amount │ Status     │
│  ─────────┼────────────┼──────────┼────────┼─────────   │
│  ORD-123  │ sara@...   │ Keto 7D  │ 99 SR  │ ✅ Paid    │
│  ORD-122  │ ahmed@...  │ Bundle   │ 199 SR │ ✅ Paid    │
│  ORD-121  │ layla@...  │ PCOS     │ 129 SR │ ⏳ Pending │
│  ...                                                     │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│           CONVERSION FUNNEL (Today)                      │
│                                                          │
│  Landing Page Views: 1,234                              │
│  Add to Cart: 185 (15%)                                 │
│  Checkout Started: 132 (10.7%)                          │
│  Purchases: 89 (7.2%)                                   │
│                                                          │
│  [Visual funnel chart]                                  │
└──────────────────────────────────────────────────────────┘
```

#### **Products Page** (`/admin/products`)

```
┌──────────────────────────────────────────────────────────┐
│  Products                              [+ Add Product]   │
│  ─────────────────────────────────────────────────────   │
│                                                          │
│  Product List:                                           │
│  ┌────────────────────────────────────────────────────┐ │
│  │ [Image] Keto Diet - 7 Days                         │ │
│  │ Price: 99 SR | Status: Active | Orders: 234       │ │
│  │ [Edit] [Deactivate] [View Analytics]               │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ [Image] Intermittent Fasting Bundle                │ │
│  │ Price: 199 SR | Status: Active | Orders: 145      │ │
│  │ [Edit] [Deactivate] [View Analytics]               │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ...                                                     │
└──────────────────────────────────────────────────────────┘
```

**Add/Edit Product Form:**

```
Required Fields:
- Product Name (Arabic) *
- Product Name (English)
- Short Description (Arabic) *
- Long Description (Arabic) *
- Price (SAR) *
- Diet Category (dropdown: Keto, IF, PCOS, Ramadan, General) *
- PDF File Upload *
- Preview Images (3-5 screenshots)

Optional Fields:
- Compare at Price (for showing discounts)
- Features List (bullet points)
- Who It's For
- Who It's NOT For
- Meta Title (SEO)
- Meta Description (SEO)

Actions:
[Save Draft] [Publish] [Cancel]
```

**PDF Upload API Endpoint Design:**

**Route:** `POST /api/admin/products/upload-pdf`

**Purpose:** Securely upload diet PDF files to cloud storage

**Authentication Requirements:**
- Verify admin session/authentication token
- Check user role is 'admin'
- Return 401 Unauthorized if validation fails

**File Upload Process:**

1. **Parse Multipart Form Data**
   - Extract PDF file from request
   - Handle multipart/form-data encoding

2. **File Validation**
   - Verify file exists in request
   - Validate MIME type is 'application/pdf'
   - Check file size ≤ 50MB maximum
   - Return 400 Bad Request with specific error if validation fails

3. **Generate Unique Filename**
   - Use timestamp + random UUID for uniqueness
   - Format: `{timestamp}-{uuid}.pdf`
   - Path structure: `products/{filename}`

4. **Upload to Cloud Storage (S3)**
   - Convert file to buffer
   - Upload to S3 bucket with:
     - Server-side encryption (AES256)
     - Content-Type: application/pdf
     - Metadata: uploader email, upload timestamp
   - Handle upload errors gracefully

5. **Calculate File Metadata**
   - Convert file size to MB (2 decimal places)
   - Store for display to admins/customers

6. **Return Response**
   - Success: Return S3 file path (NOT public URL for security)
   - Include file size in MB
   - Use for database storage reference

**Conversion Impact:**
- PDF quality directly affects customer satisfaction
- File size impacts download experience on mobile
- Encrypted storage builds trust for premium products
- Metadata tracking helps with product analytics
    fileSizeMB: parseFloat(fileSizeMB)
  });
}
```

#### **Orders Page** (`/admin/orders`)

```
┌──────────────────────────────────────────────────────────┐
│  Orders                                                  │
│  ─────────────────────────────────────────────────────   │
│                                                          │
│  Filters:                                                │
│  Status: [All] [Paid] [Pending] [Failed] [Refunded]     │
│  Date: [Last 7 Days ▼]                                   │
│  Search: [Order # or Email]                              │
│  [Export CSV]                                            │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Order: ORD-20260114-A1B2C3                         │ │
│  │ Customer: sara@example.com                         │ │
│  │ Product: Keto Diet - 7 Days                        │ │
│  │ Amount: 99 SAR                                     │ │
│  │ Status: ✅ Paid                                    │ │
│  │ Date: 2026-01-14 10:32 PM                         │ │
│  │ Downloaded: Yes (2 times)                          │ │
│  │ [View Details] [Resend Email] [Issue Refund]      │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  Pagination: [1] [2] [3] ... [10]                       │
└──────────────────────────────────────────────────────────┘
```

**Order Detail View:**

```
Customer Information:
- Email: sara@example.com
- Name: Sarah Ahmed
- Phone: +966 50 123 4567
- Country: SA (Saudi Arabia)

Order Details:
- Order Number: ORD-20260114-A1B2C3
- Product: Keto Diet - 7 Days
- Price: 99 SAR
- Payment Method: Mada Card
- Transaction ID: tap_ch_xxxxxxxxx

Delivery Status:
- Email Sent: Yes (2026-01-14 10:33 PM)
- Downloaded: Yes (2 times)
  - First Download: 2026-01-14 11:05 PM
  - Last Download: 2026-01-15 08:30 AM

Marketing Attribution:
- Source: instagram
- Medium: cpc
- Campaign: keto-launch-jan2026

Actions:
[Resend Download Email]
[Issue Full Refund]
[Issue Partial Refund]
[Block Customer (Fraud)]
```

#### **Refunds Page** (`/admin/refunds`)

```
┌──────────────────────────────────────────────────────────┐
│  Refund Requests                                         │
│  ─────────────────────────────────────────────────────   │
│                                                          │
│  Status: [Pending ●3] [Approved] [Rejected] [Completed] │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ ⏳ PENDING REVIEW                                  │ │
│  │                                                     │ │
│  │ Order: ORD-20260112-XYZ789                         │ │
│  │ Customer: layla@example.com                        │ │
│  │ Product: PCOS Diet Plan                            │ │
│  │ Amount: 129 SAR                                    │ │
│  │ Reason: "لم يناسبني المحتوى"                       │ │
│  │         (Content didn't suit me)                   │ │
│  │ Requested: 2 days ago                              │ │
│  │                                                     │ │
│  │ [Approve & Refund] [Reject with Reason] [Message]  │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

**Refund Processing API:**

**Route:** `POST /api/admin/refunds/process`

**Purpose:** Handle refund approval/rejection workflow

**Input Parameters:**
- `refundId` (string): ID of refund request to process
- `action` (string): Either 'approve' or 'reject'
- `reason` (string, optional): Admin notes for rejection

**Refund Approval Flow:**

1. **Fetch Refund Request**
   - Query database for refund by ID
   - Include related order information
   - Return 404 if not found

2. **If Action = Approve:**
   - Call payment provider's refund API (Instapay/Tap):
     - Provide original transaction ID
     - Specify refund amount and currency
     - Include reason code ('requested_by_customer')
     - Add refund ID in metadata for tracking
   - Handle API errors gracefully (return 500 if provider fails)
   - Update refund record in database:
     - Set status to 'approved'
     - Record admin who processed (email/ID)
     - Set processing timestamp
   - Update original order record:
     - Change payment_status to 'refunded'
   - Send WhatsApp notification to customer:
     - Confirm refund approved
     - Specify timeframe (5-7 business days)
     - Include amount and order number
   - Return success response

3. **If Action = Reject:**
   - Update refund record:
     - Set status to 'rejected'
     - Store rejection reason in notes
     - Record processing admin and timestamp
   - Send WhatsApp notification to customer:
     - Explain rejection with specific reason
     - Offer alternative solutions if applicable
   - Return success response

**Conversion Trust Impact:**
- Fast refund processing (within 24 hours) reduces purchase anxiety
- Transparent communication via WhatsApp builds trust
- Low refund rejection rate = marketing proof point
- Refund data informs product quality improvements
- Money-back guarantee is primary objection handler on landing pages
  }
}
```

#### **Analytics Page** (`/admin/analytics`)

```
┌──────────────────────────────────────────────────────────┐
│  Analytics Dashboard                                     │
│  ─────────────────────────────────────────────────────   │
│                                                          │
│  Date Range: [Last 30 Days ▼]                           │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │            REVENUE OVER TIME                        │ │
│  │  [Line Chart: Daily revenue]                        │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │         TOP SELLING PRODUCTS                        │ │
│  │  1. Keto Diet - 7 Days: 234 sales (28,566 SR)     │ │
│  │  2. Bundle Pack: 145 sales (28,855 SR)             │ │
│  │  3. PCOS Diet: 98 sales (12,642 SR)                │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │      CONVERSION FUNNEL (Last 30 Days)               │ │
│  │  Landing Page Views: 18,450                         │ │
│  │  Add to Cart: 2,768 (15%)                           │ │
│  │  Checkout Started: 1,968 (10.7%)                    │ │
│  │  Purchases: 1,377 (7.5%) ✅                         │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │     TRAFFIC SOURCES (Last 30 Days)                  │ │
│  │  Instagram: 12,345 visits (67%)                     │ │
│  │  TikTok: 4,567 visits (25%)                         │ │
│  │  Direct: 1,234 visits (7%)                          │ │
│  │  Google: 304 visits (1%)                            │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### 6.3 Admin Authentication

**Admin Authentication System Design:**

**Authentication Strategy:**
- Use credential-based login (email + password)
- JWT (JSON Web Token) for session management
- 24-hour session expiration for security
- Custom login page at `/admin/login`

**Login Flow:**

1. **Credential Validation**
   - Accept email and password from login form
   - Query database for admin user by email
   - Return null if user not found (prevents username enumeration)
   
2. **Password Verification**
   - Compare submitted password against stored hash
   - Use bcrypt hashing algorithm (industry standard)
   - 12+ salt rounds for strong security
   - Return null if password doesn't match

3. **Session Creation**
   - Generate JWT token containing:
     - Admin user ID
     - Email address
     - Role identifier ('admin')
   - Set token expiration (24 hours)
   - Store role in both JWT and session

4. **Session Management**
   - JWT callback: Add role to token payload
   - Session callback: Add role to session object
   - Enables role-based access control

**Initial Admin User Creation:**

**Setup Script Purpose:** Create first admin account for system access

**Process:**
- Read admin credentials from environment variables:
  - `ADMIN_EMAIL` (default: 'admin@example.com')
  - `ADMIN_PASSWORD` (default: temporary password)
- Hash password with bcrypt (12 rounds)
- Insert admin record into database:
  - Store email, name, hashed password
  - Set active status to true
- Output credentials to console
- Display warning to change password immediately

**Security Considerations:**
- Never store plain-text passwords
- Environment variables for sensitive data
- Temporary default password requires immediate change
- Audit log of admin actions (future enhancement)

**Conversion Impact:**
- Secure admin panel protects customer data
- Fast admin access enables quick order processing
- Role-based access allows team scaling
- Security builds customer trust in platform
  
  console.log(`Admin created: ${email}`);
  console.log(`Password: ${password}`);
  console.log('⚠️  CHANGE THIS PASSWORD IMMEDIATELY AFTER FIRST LOGIN!');
}

createAdmin();
```

---

## VII. LEGAL & TRUST (NON-NEGOTIABLE)

### 7.1 Required Legal Pages

#### **1. Privacy Policy** (`/privacy`)

**Must Include:**
- Data collection (email, name, payment info)
- How data is used (order fulfillment, marketing)
- Data retention period
- User rights (access, deletion, correction)
- Cookie policy
- Third-party services (Tap Payments, Resend, analytics)
- Contact information for privacy concerns

**Arabic Language Required**: This is legally required in Saudi Arabia/UAE

**Template Structure:**

```markdown
# سياسة الخصوصية (Privacy Policy)

آخر تحديث: 14 يناير 2026

## 1. المعلومات التي نجمعها
نحن نجمع المعلومات التالية عند شرائك لمنتجاتنا:
- البريد الإلكتروني
- الاسم الكامل
- رقم الجوال (اختياري)
- معلومات الدفع (يتم معالجتها بشكل آمن عبر Tap Payments)

## 2. كيف نستخدم معلوماتك
- تسليم المنتج الرقمي
- إرسال إيصال الشراء
- التواصل بخصوص طلبك
- إرسال رسائل تسويقية (يمكنك إلغاء الاشتراك في أي وقت)

## 3. مشاركة المعلومات
لا نبيع أو نشارك معلوماتك مع أطراف ثالثة إلا:
- معالجات الدفع (Tap Payments) لإتمام عملية الشراء
- خدمات البريد الإلكتروني (Resend) لإرسال الرسائل

## 4. أمن المعلومات
نستخدم تشفير SSL/TLS لحماية معلوماتك.
يتم تخزين البيانات في خوادم آمنة.

## 5. حقوقك
لديك الحق في:
- الوصول إلى معلوماتك
- تصحيح معلوماتك
- حذف معلوماتك
- إلغاء الاشتراك من الرسائل التسويقية

## 6. الاتصال بنا
لأي استفسارات حول الخصوصية:
البريد الإلكتروني: privacy@example.com
```

#### **2. Terms & Conditions** (`/terms`)

**Must Include:**
- Service description
- Payment terms
- Refund policy
- User responsibilities
- Prohibited uses
- Intellectual property rights
- Limitation of liability
- Governing law (specify Saudi/UAE law)

#### **3. Refund Policy** (`/refund-policy`)

**Crystal Clear Refund Terms:**

```markdown
# سياسة الاسترجاع (Refund Policy)

## ضمان استرجاع المال خلال 14 يوم

نحن واثقون من جودة منتجاتنا. إذا لم تكن راضياً عن المحتوى، 
يمكنك طلب استرجاع كامل لمبلغك خلال 14 يوماً من تاريخ الشراء.

### شروط الاسترجاع:
✅ خلال 14 يوم من تاريخ الشراء
✅ سبب واضح لعدم الرضا
✅ لم تقم بمشاركة المحتوى مع آخرين

### الحالات التي لا نستطيع فيها الاسترجاع:
❌ بعد مرور 14 يوم من تاريخ الشراء
❌ إذا تم اكتشاف مشاركة المحتوى مع آخرين
❌ إذا كان السبب غير معقول

### كيفية طلب الاسترجاع:
1. تواصل معنا عبر: refunds@example.com
2. اذكر رقم الطلب والسبب
3. سنقوم بمراجعة الطلب خلال 48 ساعة
4. إذا تمت الموافقة، سيتم استرجاع المبلغ خلال 5-7 أيام عمل

### أسئلة شائعة:
**س: كم يستغرق استرجاع المبلغ؟**
ج: من 5 إلى 7 أيام عمل بعد الموافقة على الطلب.

**س: هل يمكنني تبديل المنتج بدلاً من الاسترجاع؟**
ج: نعم، يمكنك اختيار منتج آخر بنفس القيمة أو أعلى.

للاستفسارات: refunds@example.com
```

#### **4. Medical Disclaimer** (CRITICAL)

**Must be visible on:**
- Every product page (footer section)
- Checkout page (before payment)
- Thank you page
- Confirmation email

**Disclaimer Text:**

```
⚕️ تنويه طبي مهم (Medical Disclaimer)

المعلومات الواردة في هذا المنتج هي لأغراض معلوماتية فقط ولا تعتبر 
نصيحة طبية أو بديلاً عن استشارة طبيب مختص. 

يجب عليك استشارة طبيبك قبل البدء بأي نظام غذائي جديد، خاصة إذا كنت:
- حاملاً أو مرضعة
- تعاني من أي أمراض مزمنة (سكري، ضغط، قلب، كلى)
- تتناول أي أدوية
- لديك حساسية من أي أطعمة

نحن لسنا مسؤولين عن أي نتائج أو مضاعفات قد تحدث نتيجة اتباع 
المعلومات الواردة في هذا المنتج دون استشارة طبية مناسبة.

النتائج الفردية قد تختلف من شخص لآخر.
```

### 7.2 Trust Badges & Security

**SSL Certificate**: MANDATORY (Let's Encrypt or Cloudflare)
- Display padlock icon in browser
- HTTPS everywhere (no mixed content)

**Payment Security Badges:**
- Tap Payments logo (if using Tap)
- SSL/TLS encryption badge
- PCI-DSS compliant badge (from payment provider)

**Money-Back Guarantee Badge:**
- Design a custom badge showing "14-day money-back guarantee"
- Display prominently on landing page and checkout

---

## VIII. PERFORMANCE & SEO

### 8.1 Performance Requirements (Non-Negotiable)

**Lighthouse Scores (Mobile):**
- Performance: ≥ 90
- Accessibility: ≥ 95
- Best Practices: ≥ 95
- SEO: 100

**Core Web Vitals:**
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

**Mobile Loading (3G):**
- First Contentful Paint: < 2s
- Time to Interactive: < 5s
- Total Bundle Size: < 200KB (gzipped)

### 8.2 SEO Strategy

**Target Keywords (Arabic):**
```
Primary:
- حمية غذائية
- خطة غذائية
- نظام غذائي للتخسيس
- رجيم الكيتو
- الصيام المتقطع

Long-tail:
- خطة غذائية للتخسيس 7 أيام
- نظام غذائي لتكيس المبايض
- رجيم رمضان صحي
- حمية كيتو بالعربي
```

**On-Page SEO Checklist:**
- ✅ Unique meta title per product (50-60 chars)
- ✅ Compelling meta description (150-160 chars)
- ✅ Proper heading hierarchy (H1 → H2 → H3)
- ✅ Alt text for all images
- ✅ Schema markup (Product + DigitalGoods)
- ✅ Arabic language tag (`<html lang="ar">`)
- ✅ RTL direction (`dir="rtl"`)
- ✅ Clean URL structure (`/products/keto-diet-7-days`)

**Structured Data (Schema.org) Requirements:**

**Purpose:** Help search engines understand product information and enable rich snippets in search results

**Schema Type:** Product + DigitalDocument

**Required Fields:**
- Product name (Arabic)
- Product image URL (high quality, min 800px width)
- Description (Arabic, 50-160 characters)
- Brand information: "رشيقة" (Rasheqa)
- Offer details:
  - Product page URL
  - Price and currency (EGP)
  - Availability status (InStock)
  - Seller organization name: "رشيقة"
- Aggregate rating (if available):
  - Average rating value (e.g., 4.8 out of 5)
  - Total number of reviews

**SEO & Conversion Benefits:**
- Rich snippets in Google search (price, rating visible)
- Higher click-through rate from search results
- Product ratings build trust before click
- Price transparency filters unqualified traffic
- Mobile search visibility enhancement

**Implementation:** Embed JSON-LD script in product page `<head>` section

---

## IX. DEPLOYMENT & OPERATIONS

### 9.1 Recommended Hosting: Vercel

**Why Vercel:**
- Zero-config Next.js deployment
- Automatic HTTPS
- Global CDN
- Edge functions (low latency in Gulf region)
- Generous free tier
- Easy CI/CD (Git push = deploy)

**Alternative**: DigitalOcean App Platform, AWS Amplify

### 9.2 Database Hosting

**Option 1: Vercel Postgres** (Recommended for Vercel deployments)
- Integrated with Vercel
- Serverless Postgres
- Automatic backups
- $20/month starter plan

**Option 2: Supabase**
- Free tier (500MB database)
- Built-in admin dashboard
- Real-time subscriptions (future features)

### 9.3 Deployment Checklist

**Pre-Deployment:**
- [ ] Environment variables configured
- [ ] Database schema created
- [ ] Sample products added
- [ ] Admin user created
- [ ] Payment provider configured (Instapay test mode)
- [ ] Email service configured
- [ ] S3 bucket created
- [ ] SSL certificate active

**Launch Day:**
- [ ] Switch payment provider to production mode
- [ ] Test full purchase flow (use small amount)
- [ ] Verify email delivery
- [ ] Test PDF download
- [ ] Configure domain DNS
- [ ] Submit sitemap to Google Search Console
- [ ] Enable analytics (Meta Pixel, TikTok Pixel, GA4)

**Post-Launch (Week 1):**
- [ ] Monitor error logs daily
- [ ] Check payment success rate
- [ ] Verify email deliverability
- [ ] Monitor conversion funnel
- [ ] Respond to customer support quickly

### 9.4 Monitoring & Alerts

**Critical Metrics to Monitor:**
1. **Payment Success Rate**: Should be > 90%
2. **Email Delivery Rate**: Should be > 98%
3. **PDF Download Success**: Should be > 99%
4. **Page Load Time**: Keep < 3s
5. **Error Rate**: Keep < 0.1%

**Recommended Tools:**
- **Vercel Analytics**: Built-in performance monitoring
- **Sentry**: Error tracking
- **UptimeRobot**: Uptime monitoring (free tier)
- **Google Search Console**: SEO monitoring

---

## X. FINAL DELIVERABLES

### 10.1 Code Repository Structure

```
/
├── app/
│   ├── (public)/
│   │   ├── page.tsx                      # Homepage
│   │   ├── products/[slug]/page.tsx      # Product landing pages
│   │   ├── checkout/page.tsx             # Checkout
│   │   ├── thank-you/page.tsx            # Post-purchase
│   │   ├── privacy/page.tsx              # Privacy policy
│   │   ├── terms/page.tsx                # Terms & conditions
│   │   └── refund-policy/page.tsx        # Refund policy
│   ├── admin/
│   │   ├── dashboard/page.tsx
│   │   ├── products/page.tsx
│   │   ├── orders/page.tsx
│   │   └── analytics/page.tsx
│   └── api/
│       ├── checkout/create-payment/route.ts
│       ├── webhooks/tap/route.ts
│       ├── admin/products/route.ts
│       └── ...
├── components/
│   ├── sections/                         # Landing page sections
│   ├── ui/                               # Reusable UI components
│   └── admin/                            # Admin components
├── lib/
│   ├── db.ts                             # Database client
│   ├── email.ts                          # Email service
│   ├── payments.ts                       # Payment integration
│   └── s3.ts                             # File storage
├── public/
│   ├── images/
│   └── fonts/
├── scripts/
│   ├── create-admin.ts                   # Initial admin setup
│   └── seed-products.ts                  # Sample data
├── .env.example                          # Environment variables template
├── .env.local                            # Local development (gitignored)
├── README.md                             # Setup instructions
└── package.json
```

### 10.2 Documentation Requirements

**1. README.md** - Setup instructions for developers
**2. DEPLOYMENT.md** - Production deployment guide
**3. API.md** - API endpoint documentation
**4. ADMIN_GUIDE.md** - How to use admin panel

### 10.3 Environment Variables (.env.example)

```bash
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# Payment (Tap Payments)
TAP_SECRET_KEY=sk_live_...
TAP_PUBLIC_KEY=pk_live_...

# AWS S3
AWS_REGION=eu-central-1
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
S3_BUCKET_NAME=diet-pdfs-production

# Email (Resend)
RESEND_API_KEY=re_...
FROM_EMAIL=info@rasheqa.shopyourdomain.com

# Next Auth
NEXTAUTH_SECRET=... # Generate with: openssl rand -base64 32
NEXTAUTH_URL=https://yourdomain.com

# Analytics
NEXT_PUBLIC_META_PIXEL_ID=...
NEXT_PUBLIC_TIKTOK_PIXEL_ID=...
NEXT_PUBLIC_GA_MEASUREMENT_ID=...

# Site Config
NEXT_PUBLIC_SITE_URL=https://rasheqa.com
NEXT_PUBLIC_SITE_NAME=رشيقة
NEXT_PUBLIC_SITE_NAME_EN=Rasheqa
```

---

## XI. SUCCESS CRITERIA

**This project is considered COMPLETE when:**

✅ **Functional:**
- [ ] User can browse product landing page
- [ ] User can complete checkout and payment
- [ ] User receives PDF via email within 2 minutes
- [ ] User can download PDF from email link
- [ ] Admin can add/edit products
- [ ] Admin can view orders
- [ ] Admin can process refunds
- [ ] All legal pages exist and are accessible

✅ **Performance:**
- [ ] Lighthouse mobile score ≥ 90
- [ ] LCP < 2.5s on 3G connection
- [ ] No console errors in production

✅ **Security:**
- [ ] HTTPS everywhere
- [ ] Payment data never touches our servers (handled by Tap)
- [ ] PDF files served via time-limited presigned URLs
- [ ] Admin panel requires authentication
- [ ] Input validation on all forms

✅ **Business:**
- [ ] Test purchase completes successfully
- [ ] Email deliverability confirmed
- [ ] Refund process tested
- [ ] Analytics tracking verified
- [ ] Conversion funnel trackable

---

## CONCLUSION

This specification represents a **production-ready, conversion-optimized digital sales platform** specifically designed for the Arabic nutrition PDF market. Every decision—from tech stack to copy tone—is optimized for:

1. **Trust**: Overcoming skepticism in a low-trust market
2. **Speed**: Mobile-first, sub-3-second load times
3. **Conversion**: Frictionless path from Instagram to purchase
4. **Automation**: Instant delivery, minimal manual operations
5. **Scale**: Ready to handle 1000+ orders/month

**This is NOT a demo project.** This handles real payments, real customers, and real revenue. The specification includes production-grade error handling, security measures, and operational workflows.

**If this specification were handed to a senior engineering team or advanced AI system today, they could build a revenue-generating platform within 2-3 weeks with 95%+ fidelity to this spec.**
