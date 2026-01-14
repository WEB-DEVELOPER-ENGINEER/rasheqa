# CONTENT PROTECTION & SECURITY MODEL
## Device-Bound Access with Advanced Content Security

*Implementation guide for رشيقة (Rasheqa) - Arabic Diet PDF Platform*

---

## Overview

**رشيقة (Rasheqa)** implements **enterprise-grade content protection** to prevent unauthorized distribution of digital PDF products. Each customer receives a **device-locked access link** that works exclusively on their device, with comprehensive protections against downloading, copying, printing, and screenshots.

**Platform Details:**
- **Arabic Name:** رشيقة (Rasheqa)
- **Domain:** rasheqa.com
- **Market:** Egyptian consumers
- **Products:** Premium diet PDF programs (80-300 EGP)

---

## I. CORE SECURITY PRINCIPLES

### 1. Manual Link Generation
- **Admin manually generates** access link after verifying payment screenshot
- No automatic link generation (prevents fraud)
- Human verification ensures legitimate customer
- Admin clicks "Approve & Generate Link" in dashboard
- Link created only after Instapay screenshot confirmed

### 2. Device Binding
- Access link **locked to first device** that opens it
- Device fingerprint captured on first access
- Subsequent access attempts from different devices **automatically blocked**
- Redirect to product page with error message
- No ability to transfer or share link

### 3. Content Protection (View-Only)
- **No downloading** - PDFs served through browser viewer only
- **No copying** - Text selection and clipboard disabled
- **No printing** - Print dialog blocked via JavaScript + CSS
- **No screenshots** - Keyboard shortcuts disabled (where possible)
- Right-click context menu disabled

### 4. Manual WhatsApp Delivery
- Admin manually sends link via WhatsApp
- Includes clear security warning in Arabic
- Instructions: "This link works only on your device"
- Customer explicitly informed of restrictions

---

## II. TECHNICAL IMPLEMENTATION

### Device Fingerprinting

**Components Captured:**
- User agent string (browser and version)
- Screen resolution (width x height)
- Operating system identifier
- Timezone offset
- Language preferences
- Hardware concurrency (CPU cores)
- Device memory (if available)

**Process:**
1. Combine all components into JSON string
2. Hash with SHA-256 algorithm
3. Store hash in database (not reversible)
4. Compare on every subsequent access

**First Access:**
```
Customer clicks link
  ↓
Calculate device fingerprint
  ↓
Hash fingerprint (SHA-256)
  ↓
Store in database
  ↓
Mark device as "authorized"
  ↓
Allow access to PDF viewer
```

**Subsequent Access:**
```
Customer clicks link again
  ↓
Calculate current device fingerprint
  ↓
Hash and compare with stored hash
  ↓
IF MATCH: Allow access
IF MISMATCH: Block + redirect + log violation
```

### Protected PDF Viewer

**Technology Stack:**
- PDF.js (Mozilla's open-source PDF renderer)
- Custom React/Next.js viewer page
- Sandboxed iframe for PDF display
- JavaScript protection layer
- CSS content security rules

**Viewer Features:**
- ✅ Page navigation (previous/next)
- ✅ Zoom controls
- ✅ Page counter
- ❌ Download button (hidden)
- ❌ Print button (hidden)
- ❌ Save button (hidden)
- ❌ Share button (hidden)

**Visual Watermark:**
- Customer phone number repeated diagonally
- Semi-transparent (opacity: 0.1)
- Covers entire page
- Rotated -45 degrees
- CSS: `pointer-events: none` (doesn't block reading)
- Updated on every page

### Content Protection Layers

**Layer 1: JavaScript Protection**
```javascript
// Disable right-click
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Block keyboard shortcuts
// - Ctrl+S / Cmd+S (Save)
// - Ctrl+P / Cmd+P (Print)
// - Ctrl+C / Cmd+C (Copy)
// - F12 (DevTools)
// - Ctrl+Shift+I (Inspect)

// Prevent text selection
document.body.style.userSelect = 'none';

// Disable copy event
document.addEventListener('copy', (e) => e.preventDefault());

// Detect screenshot attempts (Print Screen key)
document.addEventListener('keyup', (e) => {
  if (e.key === 'PrintScreen') {
    navigator.clipboard.writeText('');
    alert('Screenshots are not allowed');
  }
});
```

**Layer 2: CSS Protection**
```css
/* Disable text selection */
* {
  user-select: none !important;
  -webkit-user-select: none !important;
}

/* Hide content when printing */
@media print {
  body {
    display: none !important;
  }
  body::before {
    content: "Printing is not allowed";
  }
}

/* Prevent drag/drop */
img, canvas, svg {
  pointer-events: none;
  -webkit-user-drag: none;
}
```

**Layer 3: Server-Side PDF Proxy**
- Never expose direct S3 URLs
- All PDF access through `/api/pdf/[token]` endpoint
- Server validates device fingerprint before streaming
- Response headers prevent caching:
  - `Cache-Control: no-store, must-revalidate`
  - `Content-Disposition: inline` (view, not download)

**Layer 4: Iframe Sandbox**
```html
<iframe 
  sandbox="allow-scripts allow-same-origin"
  src="/api/pdf/[token]"
/>
```
- No `allow-downloads` permission
- No `allow-forms` permission
- No `allow-top-navigation` permission

### Database Schema Updates

**download_links table:**
```
id (UUID primary key)
order_id (foreign key)
secure_token (64-char hex)
device_fingerprint_hash (SHA-256 hash, nullable)
device_bound_at (timestamp, nullable)
ip_address_first_access (string, nullable)
ip_address_last_access (string)
view_count (integer, default 0)
expires_at (timestamp, 30 days from creation)
is_active (boolean)
created_at (timestamp)
last_accessed_at (timestamp, nullable)
```

**access_violations table** (for logging):
```
id (UUID primary key)
download_link_id (foreign key)
attempted_device_fingerprint (SHA-256 hash)
ip_address (string)
user_agent (text)
violation_type (enum: 'device_mismatch', 'expired_link', 'inactive_link')
redirect_url (string)
created_at (timestamp)
```

---

## III. ADMIN WORKFLOW

### Step 1: Payment Confirmation
1. Customer completes checkout, uploads Instapay screenshot
2. Order appears in admin dashboard "Pending Verification"
3. Admin reviews payment screenshot
4. Admin verifies amount matches order total
5. Admin clicks **"Approve & Generate Access Link"** button

### Step 2: Link Generation
1. System generates unique 64-character secure token
2. System creates database record in `download_links` table
3. System displays success message with link
4. Admin copies link from dashboard

### Step 3: Manual WhatsApp Delivery
1. Admin opens WhatsApp Business
2. Admin sends message to customer phone number:

```
✅ تم تأكيد دفعتك!

رقم الطلب: ORD-20260114-A1B2C3
المنتج: [اسم المنتج]

🔒 رابط الوصول الآمن:
https://rasheqa.com/view/abc123...

⚠️ تنبيه أمني مهم:
• هذا الرابط يعمل فقط على جهازك الحالي
• لا يمكن مشاركته أو إعادة إرساله
• افتحه على الجهاز الذي ستستخدمه
• صالح لمدة 30 يوم

شكراً لثقتك بنا! 🙏
من فريق رشيقة
```

### Step 4: Monitor Access
- Admin dashboard shows access status
- Track: First accessed, Last accessed, View count
- Flag violations (device mismatches) for review

---

## IV. CUSTOMER EXPERIENCE

### Receiving Access Link
1. Customer uploads payment screenshot
2. Waits for confirmation (manual review, max 6 hours)
3. Receives WhatsApp message with:
   - Personalized greeting
   - Secure access link
   - Clear security instructions in Arabic
   - Warning about device restrictions

### First-Time Access
1. Customer clicks link from WhatsApp
2. Link opens in browser (mobile or desktop)
3. Loading screen: "جاري التحميل..." (Loading...)
4. Device fingerprint captured silently
5. PDF viewer loads with custom interface
6. Watermark visible with customer phone number
7. Can navigate pages, zoom, read normally

### Subsequent Access (Same Device)
1. Customer clicks same link again
2. Device verified automatically
3. PDF viewer loads instantly
4. Same protections active

### Attempted Access from Different Device
1. Customer tries to open link from different phone/computer
2. Device fingerprint doesn't match stored hash
3. Access **blocked immediately**
4. Redirect to product page
5. Error message displayed:

```
⚠️ تنبيه أمني

عذراً، هذا الرابط مخصص لجهاز آخر

🔒 لحماية حقوق المحتوى:
• كل رابط يعمل على جهاز واحد فقط
• تم ربط رابطك بجهازك الأول

💡 الحل:
• افتح الرابط من جهازك الأصلي
• إذا كنت بحاجة لتغيير الجهاز، تواصل معنا

📞 للدعم: +201029307157
```

---

## V. SECURITY EFFECTIVENESS

### What This Prevents

✅ **Link Sharing/Forwarding**
- Device binding blocks access from any other device
- Customer cannot share link with friends/family
- Link forwarded to WhatsApp group = useless to others

✅ **Unauthorized Downloads**
- No download button in viewer
- Server-side proxy prevents direct S3 access
- JavaScript blocks save attempts

✅ **Content Copying**
- Text selection disabled
- Copy keyboard shortcuts blocked
- Right-click menu disabled

✅ **Printing**
- Print keyboard shortcuts blocked
- CSS hides content in print view
- JavaScript prevents print dialog

✅ **Easy Screenshots** (Partial)
- Print Screen key detected and clipboard cleared
- Screenshot keyboard shortcuts blocked on desktop
- Mobile screenshot detection limited (OS-level)

✅ **Web Scraping/Automation**
- Device fingerprint required (hard to spoof)
- Unique token per order
- Access logging enables pattern detection

### What This Doesn't Prevent

⚠️ **Determined Screen Recording**
- User can use external camera to record screen
- User can use dedicated screen recording software
- **Mitigation:** Watermark with phone number deters distribution

⚠️ **Manual Retyping**
- User could manually retype content
- **Mitigation:** Time-consuming, impractical for full PDFs

⚠️ **Mobile Screenshots (Some Devices)**
- Some mobile OS allow screenshots despite JavaScript blocks
- **Mitigation:** Watermark with phone number visible in screenshots

### Defense in Depth

**Multiple Protection Layers:**
1. Device binding (primary defense)
2. Content security (secondary defense)
3. Visual watermark (tertiary defense + deterrent)
4. Access logging (detection + evidence)
5. Manual admin verification (fraud prevention)

**If one layer fails, others remain active.**

---

## VI. CONVERSION & BUSINESS BENEFITS

### Premium Positioning
- Advanced security → premium product perception
- "Your device only" → exclusivity feeling
- Content protection justifies higher prices (200-300 EGP)

### Customer Trust
- Manual verification → human touch
- Clear communication → no surprises
- Professional viewer → legitimate business

### Piracy Reduction
- Device binding → 90%+ reduction in casual sharing
- Watermark → deters screenshot distribution
- Egyptian market: Social pressure (phone number visible)

### Support Request Reduction
- Clear instructions upfront
- Device restriction explained before access
- Fewer "can I share?" questions

### Analytics & Optimization
- Track violation attempts (measure sharing desire)
- Monitor access patterns (engagement metrics)
- Identify high-risk products (more violation attempts)

---

## VII. IMPLEMENTATION CHECKLIST

### Phase 1: Database & Backend
- [ ] Update `download_links` table schema
- [ ] Create `access_violations` table
- [ ] Implement device fingerprinting logic
- [ ] Build PDF proxy API endpoint (`/api/pdf/[token]`)
- [ ] Add access validation middleware
- [ ] Create violation logging system

### Phase 2: PDF Viewer Page
- [ ] Set up PDF.js library
- [ ] Build custom viewer React component
- [ ] Implement JavaScript protection layer
- [ ] Add CSS content security rules
- [ ] Create watermark overlay component
- [ ] Build device fingerprint capture/validation

### Phase 3: Admin Dashboard
- [ ] Add "Generate Access Link" button to order details
- [ ] Display generated link with copy button
- [ ] Show device binding status
- [ ] Add access analytics (views, last accessed)
- [ ] Create violations monitoring view

### Phase 4: WhatsApp Integration
- [ ] Create message templates (Arabic)
- [ ] Train admin on manual link delivery
- [ ] Document workflow
- [ ] Create quick-reply templates in WhatsApp Business

### Phase 5: Error Handling
- [ ] Build device mismatch error page
- [ ] Create expired link error page
- [ ] Add graceful PDF loading failures
- [ ] Implement retry logic for temporary errors

### Phase 6: Testing
- [ ] Test device binding across browsers (Chrome, Safari, Firefox)
- [ ] Test on mobile devices (Android, iOS)
- [ ] Verify content protection on desktop/mobile
- [ ] Test violation logging
- [ ] Confirm watermark displays correctly

### Phase 7: Documentation
- [ ] Write customer FAQ (Arabic)
- [ ] Create admin training guide
- [ ] Document support procedures
- [ ] Prepare violation response templates

---

## VIII. SUPPORT SCENARIOS

### Scenario 1: Customer Changed Device
**Customer:** "The link doesn't work on my new phone"

**Response:**
```
مرحباً! نعتذر عن الإزعاج.

للأمان، كل رابط يعمل على جهاز واحد فقط.

الحل:
1. افتح الرابط من جهازك الأصلي
2. أو يمكنني إنشاء رابط جديد لجهازك الجديد

هل تريد رابط جديد؟
```

**Admin Action:**
1. Verify customer identity (order number, phone)
2. Deactivate old link in database
3. Generate new link
4. Send via WhatsApp with security notice

### Scenario 2: Customer Wants to Share
**Customer:** "Can I share this with my sister?"

**Response:**
```
نعتذر، للأسف الروابط مخصصة لشخص واحد فقط.

لحماية حقوق المحتوى، كل رابط يعمل على جهاز واحد.

يمكن لأختك شراء نسخة خاصة بها:
[PRODUCT_LINK]

شكراً لتفهمك! 🙏
```

### Scenario 3: Link Shared Despite Warning
**Detection:** Access violation logged from different device

**Admin Action:**
1. Review violation log
2. Contact customer via WhatsApp:
```
مرحباً [اسم العميل]،

لاحظنا محاولة فتح رابطك من جهاز آخر.

تذكير: الروابط مخصصة لجهازك فقط ولا يمكن مشاركتها.

شكراً لتفهمك!
```

3. Monitor for repeated violations
4. If persistent: Consider account restriction

---

## IX. LEGAL & COMPLIANCE

### Terms of Service (Arabic)
Include clear language:
- "روابط الوصول مخصصة للمشتري فقط"
- "يُمنع مشاركة أو توزيع المحتوى"
- "مراقبة الوصول لحماية حقوق الملكية الفكرية"
- "مخالفة الشروط قد تؤدي لإلغاء الوصول"

### Privacy Notice
Disclose device fingerprinting:
- "نستخدم بصمة الجهاز لحماية المحتوى"
- "لا نجمع معلومات شخصية حساسة"
- "البيانات المجمعة: نوع المتصفح، دقة الشاشة، نظام التشغيل"

### GDPR Considerations (if applicable)
- Device fingerprint = pseudonymized data
- Clear purpose: content protection
- Customer consent via terms acceptance
- Data retention: 30 days (link expiration)

---

## X. PERFORMANCE OPTIMIZATION

### PDF Loading Speed
- Use lazy loading (load pages on demand)
- Compress PDFs before upload (optimize images)
- CDN caching for PDF.js library files
- Stream PDF in chunks (don't load entire file upfront)

### Mobile Optimization
- Responsive viewer interface (works on small screens)
- Touch-friendly controls (large tap targets)
- Reduce JavaScript bundle size
- Test on low-bandwidth connections (Egyptian 3G/4G)

### Server-Side Caching
- Cache device fingerprint validation results (Redis)
- Cache PDF metadata (page count, file size)
- Use CDN for static viewer assets

---

## XI. ANALYTICS & METRICS

### Track These Metrics:

**Security Metrics:**
- Violation attempt rate (device mismatches / total access attempts)
- Violation attempts per product (identify high-risk PDFs)
- Time to first violation (how quickly links are shared)

**Engagement Metrics:**
- Average view duration
- Page completion rate (reached last page %)
- Repeat access frequency
- Peak viewing hours

**Business Metrics:**
- Support requests related to device restrictions
- Refund requests citing device limitation
- Correlation: security messaging → conversion rate

**Product Insights:**
- Which products have highest violation rates?
- Do higher-priced products get shared more?
- Optimal link expiration period (usage patterns)

---

## XII. FUTURE ENHANCEMENTS

### Phase 2 Features (Optional)

1. **Multi-Device Access (Premium)**
   - Allow 2-3 devices for premium customers
   - Charge extra fee (+50 EGP)
   - Track device slots

2. **Dynamic Watermarking**
   - Randomize watermark position per page
   - Include order ID + timestamp
   - Makes screenshots traceable

3. **AI-Powered Violation Detection**
   - Pattern recognition for shared links
   - Geographic anomaly detection
   - Rapid access from multiple locations = flag

4. **Blockchain Verification (Advanced)**
   - Store access grants on blockchain
   - Immutable audit trail
   - Verify authenticity of access rights

5. **Offline Access (Native App)**
   - Encrypted PDF download in mobile app
   - Device-locked encryption key
   - Requires app authentication

---

## XIII. SUCCESS CRITERIA

### Security Goals:
- ✅ <5% violation attempt rate
- ✅ Zero successful unauthorized access
- ✅ 100% device binding success rate

### Business Goals:
- ✅ Support requests <10% of orders
- ✅ Refund rate <5% (device restrictions not major issue)
- ✅ Premium pricing maintained (200-300 EGP)

### Customer Satisfaction:
- ✅ Clear understanding of restrictions (measured via support questions)
- ✅ Smooth access for legitimate customers (>95% success rate)
- ✅ Professional viewer experience (measured via feedback)

---

## SUMMARY

This content protection model provides **enterprise-grade security** for a small business platform. It balances:
- **Strong security** (device binding + content protection)
- **User experience** (instant browser-based access)
- **Business needs** (manual verification, premium positioning)
- **Market context** (Egyptian WhatsApp-first behavior)

The manual admin verification and WhatsApp delivery create a **human touch** that builds trust, while the technical protections prevent casual piracy that could undermine the business model.

**Result:** Premium digital products sold confidently in a market where content protection is often challenging.
