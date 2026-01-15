# Analytics & Tracking Implementation Audit Report

**Project:** Rasheqa (رشيقة)  
**Audit Date:** January 16, 2026  
**Auditor:** AI Analytics Specialist  
**Framework:** Next.js 16.1.1 (App Router)  

---

## Executive Summary

This audit evaluates the analytics and tracking implementation across the Rasheqa e-commerce platform. The codebase demonstrates a **well-architected** analytics system with GTM as the central orchestrator, comprehensive event coverage, and proper consent management. However, several gaps and opportunities for improvement have been identified.

### Overall Assessment: **B+ (Good with Notable Gaps)**

| Category | Score | Status |
|----------|-------|--------|
| Architecture & Implementation | 85% | ✅ Good |
| Event Coverage | 75% | ⚠️ Needs Improvement |
| Data Quality | 80% | ✅ Good |
| Privacy & Consent | 70% | ⚠️ Needs Improvement |
| Performance | 85% | ✅ Good |
| Cross-Platform Consistency | 70% | ⚠️ Needs Improvement |

---

## 1. Implementation & Architecture Validation

### 1.1 Google Tag Manager (GTM) - Central Orchestrator ✅

**Status:** Properly Implemented

**Findings:**
- GTM is correctly positioned as the primary tag orchestration layer
- GTM container loaded first in `AnalyticsLoader.tsx` (line 244-246)
- DataLayer initialized before GTM loads (line 232-233)
- GTM noscript fallback present in `layout.tsx` (lines 79-86)
- Standard GTM snippet implementation follows official documentation

**Code Reference:**
```typescript
// src/components/AnalyticsLoader.tsx
function loadGTM(id: string) {
  initDataLayer();
  (window as any).dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  // Standard GTM script injection
}
```

**Issues Identified:**
1. ⚠️ **No GTM Container ID validation** - Missing runtime validation of GTM ID format
2. ⚠️ **Missing GTM debug mode** - No development environment GTM preview mode integration

### 1.2 Analytics Library Architecture ✅

**Status:** Well-Designed

**Findings:**
- Centralized analytics helper in `src/lib/analytics.ts` (536 lines)
- Consistent pattern: DataLayer → External Pixels → Internal API
- Type-safe event definitions with TypeScript interfaces
- Debug mode for development environment
- Session ID management via sessionStorage

**Architecture Pattern:**
```
┌─────────────────────────────────────────────────────────────┐
│                     analytics.ts                             │
├─────────────────────────────────────────────────────────────┤
│  pushToDataLayer() ──────────► GTM/GA4                       │
│  window.fbq()      ──────────► Meta Pixel (fallback)         │
│  window.gtag()     ──────────► GA4 (fallback)                │
│  window.ttq()      ──────────► TikTok Pixel (fallback)       │
│  fetch('/api/analytics/log') ► Internal Database             │
└─────────────────────────────────────────────────────────────┘
```

### 1.3 Third-Party Tracking Tools

| Tool | Implementation | Status | Notes |
|------|---------------|--------|-------|
| Google Tag Manager | ✅ Correct | Primary | Central orchestrator |
| Google Analytics 4 | ⚠️ Fallback | Secondary | Should be GTM-managed |
| Meta Pixel | ⚠️ Fallback | Direct load | Documented as GTM fallback |
| TikTok Pixel | ⚠️ Fallback | Direct load | Documented as GTM fallback |
| Microsoft Clarity | ✅ Correct | Deferred | requestIdleCallback optimization |
| Hotjar | ✅ Correct | Deferred | requestIdleCallback optimization |
| Mixpanel | ✅ Correct | Deferred | 10% session recording rate |

**Issue:** ❌ **Dual Implementation Anti-Pattern**
- Pixels load both directly AND through GTM (if configured)
- Can cause duplicate event firing
- Recommendation: Move all pixel management to GTM

---

## 2. Event Coverage & Data Quality

### 2.1 Events Currently Tracked ✅

| Event | DataLayer | Meta | GA4 | TikTok | Internal DB |
|-------|-----------|------|-----|--------|-------------|
| `page_view` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `view_content` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `begin_checkout` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `add_payment_info` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `purchase` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `scroll_depth` | ✅ | ❌ | ❌ | ❌ | ✅ |
| `cta_click` | ✅ | ❌ | ❌ | ❌ | ✅ |
| `form_start` | ✅ | ❌ | ❌ | ❌ | ✅ |
| `form_submit` | ✅ | ✅ (Lead) | ❌ | ❌ | ✅ |
| `form_error` | ✅ | ❌ | ❌ | ❌ | ✅ |
| `exception` | ✅ | ❌ | ✅ | ❌ | ✅ |

### 2.2 Funnel Tracking Coverage

| Funnel Step | Tracked | Location |
|-------------|---------|----------|
| Homepage View | ✅ | `src/app/page.tsx` |
| Product View | ✅ | `TrackProductView.tsx` |
| Funnel Page View | ✅ | `FunnelPageClient.tsx` |
| Checkout Initiation | ✅ | Multiple locations |
| Form Start | ✅ | `checkout/page.tsx` |
| Payment Method Selection | ✅ | `checkout/page.tsx` |
| Form Submission | ✅ | `checkout/page.tsx` |
| Payment Success | ✅ | `PaymentSuccessHandler.tsx` |
| Content Access | ⚠️ | Missing tracking in view page |

### 2.3 Missing Critical Events ❌

1. **`add_to_cart`** - No cart functionality, but could track "Add to Order" intent
2. **`search`** - No search tracking (if search exists)
3. **`share`** - No social sharing tracking
4. **`login`** - Admin login not tracked
5. **`sign_up`** - No user registration tracking
6. **`content_download`** - Post-purchase content access not fully tracked
7. **`video_play`** - If funnels have videos, not tracked
8. **`link_click`** - Outbound link tracking missing
9.  **`timing`** - Page load performance not tracked

### 2.4 Event Naming Convention

**Status:** ✅ Consistent

- Snake_case naming (GA4 standard compliant)
- Descriptive names aligned with industry standards
- Internal events use SCREAMING_SNAKE_CASE

### 2.5 Data Quality Issues

1. ⚠️ **Inconsistent Currency Handling**
   - Some events default to 'EGP', others don't specify
   - Price sometimes in cents, sometimes in EGP

2. ⚠️ **PII Sanitization**
   - Good: `sanitizeProperties()` function exists
   - Issue: Only sanitizes email/phone patterns, misses other PII

3. ⚠️ **Missing Event Properties**
   ```typescript
   // Example: Missing user_type, device_category in purchase event
   purchase: (order: PurchaseData) => {
     // Missing: user_type, device_category, traffic_source
   }
   ```

---

## 3. SPA Navigation Tracking

### 3.1 Route Change Tracking ✅

**Status:** Properly Implemented

**Implementation:**
- `useRouteAnalytics` hook in `src/hooks/useRouteAnalytics.ts`
- Properly skips first render (avoids duplicate with SSR)
- Deduplicates same-path navigations
- Wrapped in Suspense for useSearchParams compatibility

**Code Quality:**
```typescript
// Good: Deduplication logic
if (previousPath.current === currentPath) {
  return;
}
// Good: Skip first render
if (isFirstRender.current) {
  isFirstRender.current = false;
  previousPath.current = currentPath;
  return;
}
```

### 3.2 Scroll Depth Tracking ✅

**Status:** Properly Implemented

- Tracks 25%, 50%, 75%, 100% milestones
- Uses `requestAnimationFrame` for performance
- Each threshold fires only once per page
- Resets on navigation

---

## 4. Performance Analysis

### 4.1 Loading Strategy ✅

**Positive Findings:**
1. **Deferred Loading** - Clarity, Hotjar, Mixpanel use `requestIdleCallback`
2. **Fallback** - setTimeout fallback for browsers without `requestIdleCallback`
3. **Async Loading** - All scripts loaded with `async` attribute
4. **Consent-Gated** - Analytics only load after consent

**Load Order:**
```
1. GTM (immediate after consent)
2. Meta Pixel + TikTok Pixel (immediate after consent)
3. Clarity + Hotjar + Mixpanel (deferred via requestIdleCallback)
```

### 4.2 Performance Concerns

1. ⚠️ **Multiple Session Recording Tools**
   - Both Clarity AND Hotjar AND Mixpanel session recording
   - Recommendation: Choose one session recording tool

2. ⚠️ **Blocking Fetch Calls**
   - `logInternal()` uses fire-and-forget fetch but could fail silently
   - No retry mechanism

3. ✅ **Good: Non-blocking Analytics**
   ```typescript
   fetch('/api/analytics/log', {...}).catch((err) => {
     if (DEBUG) console.error('Internal analytics log failed:', err);
   });
   ```

---

## 5. Privacy & Consent Management

### 5.1 Cookie Consent Implementation

**Status:** ⚠️ Needs Improvement

**Current Implementation:**
- `CookieConsent.tsx` component
- Binary consent model: "Accept All" or "Essential Only"
- localStorage-based persistence

**Issues:**
1. ❌ **No Granular Consent** - Cannot choose individual categories
2. ❌ **No Consent Revocation UI** - Cannot change preference after initial choice
3. ❌ **No Consent Mode v2** - GTM Consent Mode not implemented
4. ⚠️ **No Cookie Banner on Privacy Page** - Users can't change preferences

**Missing GDPR/CCPA Compliance:**
```typescript
// Missing: GTM Consent Mode integration
gtag('consent', 'default', {
  'analytics_storage': 'denied',
  'ad_storage': 'denied',
  'functionality_storage': 'denied',
  'personalization_storage': 'denied',
});
```

### 5.2 PII Handling

**Positive:**
- Email/phone redaction in `sanitizeProperties()`
- Phone masking in some contexts

**Missing:**
- IP anonymization not configured
- No data retention policy implementation
- Customer names sent in some events

---

## 6. Error Tracking & Observability

### 6.1 Error Tracking ✅

**Status:** Implemented

**Implementation:**
```typescript
// Global error handlers in analytics.ts
window.onerror = (message, source, lineno, colno, error) => {
  analytics.error({...});
  return false;
};

window.addEventListener('unhandledrejection', (event) => {
  analytics.error({...});
});
```

### 6.2 Missing Error Tracking

1. ❌ **No Error Boundary** - No React Error Boundary with analytics integration
2. ❌ **No Server-Side Error Tracking** - API routes don't log to analytics
3. ❌ **No Network Error Tracking** - Failed API calls not systematically tracked

---

## 7. Cross-Platform Validation

### 7.1 Event Alignment Issues

| Platform | Page View | Purchase | View Content | Checkout |
|----------|-----------|----------|--------------|----------|
| DataLayer | ✅ `page_view` | ✅ `purchase` | ✅ `view_content` | ✅ `begin_checkout` |
| GA4 | ✅ `page_view` | ✅ `purchase` | ✅ `view_item` | ✅ `begin_checkout` |
| Meta | ✅ `PageView` | ✅ `Purchase` | ✅ `ViewContent` | ✅ `InitiateCheckout` |
| TikTok | ✅ `page` | ✅ `CompletePayment` | ✅ `ViewContent` | ✅ `InitiateCheckout` |

**Issue:** ⚠️ Event names differ per platform (expected, but parameters should align)

### 7.2 Parameter Alignment

**Inconsistencies Found:**
```typescript
// GA4 uses 'items' array, Meta uses 'content_ids'
// GA4: items: [{ item_id, item_name, price }]
// Meta: content_ids: [product.id], content_name, value

// TikTok uses 'content_id' (singular), others use arrays
```

---

## 8. Internal Analytics System

### 8.1 Database Schema ✅

**Status:** Well-Designed

```prisma
model AnalyticsEvent {
  id              String   @id @default(uuid())
  eventType       String
  eventProperties Json?
  sessionId       String?
  utmSource       String?
  utmMedium       String?
  utmCampaign     String?
  deviceType      String?
  browser         String?
  os              String?
  country         String?
  createdAt       DateTime @default(now())
  
  @@index([eventType, createdAt])
}
```

### 8.2 UTM Tracking ✅

**Status:** Implemented

- UTM parameters captured on page load
- Stored in sessionStorage
- Attached to analytics events and orders

### 8.3 Internal API Concerns

1. ⚠️ **No Rate Limiting** - `/api/analytics/log` has no rate limiting
2. ⚠️ **No Batching** - Each event triggers individual API call
3. ⚠️ **Missing Device Type** - Only browser/OS extracted, not device type

---

## 9. Gap Analysis Summary

### Critical Gaps (High Priority) 🔴

1. **No GTM Consent Mode v2** - Affects GDPR compliance and conversion modeling
2. **Dual Pixel Loading** - Can cause duplicate conversions
3. **No Error Boundary** - Untracked React errors
4. **Missing Content Access Tracking** - Post-purchase journey incomplete

### Medium Priority Gaps 🟡

6. **No Granular Consent** - Limited user choice
7. **Multiple Session Recorders** - Performance overhead
8. **Missing `add_to_cart` Event** - Funnel gap
9. **No Server-Side Tracking** - SEO/bot handling issues
10. **No Offline Event Queue** - Events lost on network failure

### Low Priority Gaps 🟢

11. **No Custom Dimensions** - User segmentation limited
12. **No Enhanced E-commerce** - Missing product list views
13. **No Debug Panel** - Developer experience
14. **No A/B Test Integration** - Optimization limitations
15. **No Attribution Window Configuration** - Default attribution only

---

## 10. Recommendations & Remediation Plan

### Phase 1: Critical Fixes (Week 1-2)

#### 1.1 Implement GTM Consent Mode v2

```typescript
// Add to AnalyticsLoader.tsx before GTM loads
function initConsentMode() {
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]) {
    window.dataLayer.push(args);
  }
  
  // Set default consent state
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted',
  });
}

// Update consent on acceptance
function updateConsent(granted: boolean) {
  gtag('consent', 'update', {
    'analytics_storage': granted ? 'granted' : 'denied',
    'ad_storage': granted ? 'granted' : 'denied',
    'ad_user_data': granted ? 'granted' : 'denied',
    'ad_personalization': granted ? 'granted' : 'denied',
  });
}
```

#### 1.2 Remove Direct Pixel Loading (Use GTM Only)

```typescript
// Remove from AnalyticsLoader.tsx:
// - loadMetaPixel()
// - loadTikTok()

// Keep only:
if (gtm) loadGTM(gtm);
// Configure Meta, TikTok, GA4 as GTM tags
```

#### 1.3 Add React Error Boundary

```typescript
// src/components/ErrorBoundary.tsx
'use client';

import { Component, ReactNode } from 'react';
import analytics from '@/lib/analytics';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    analytics.error({
      errorMessage: error.message,
      errorStack: error.stack,
      errorType: 'react_error_boundary',
      componentName: errorInfo.componentStack?.split('\n')[1]?.trim(),
    });
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div>Something went wrong</div>;
    }
    return this.props.children;
  }
}
```

### Phase 2: Event Coverage (Week 3-4)

#### 2.1 Add Content Access Tracking

```typescript
// src/app/view/[token]/page.tsx
// Add TrackPageView with content details
<TrackPageView 
  pageName={`Content View - ${product.nameAr}`} 
  pageType="content_access"
  additionalData={{
    content_id: link.order.product.id,
    content_name: link.order.product.nameAr,
    order_id: link.order.id,
    access_method: 'secure_link',
  }}
/>
```

#### 2.2 Add Missing E-commerce Events

```typescript
// analytics.ts additions
addToCart: (product: ProductLike) => {
  const eventData = {
    content_id: product.id,
    content_name: product.name,
    value: product.price,
    currency: product.currency || 'EGP',
  };
  
  pushToDataLayer('add_to_cart', eventData);
  
  if (window.fbq) {
    window.fbq('track', 'AddToCart', {...});
  }

  logInternal('ADD_TO_CART', eventData);
},

productListView: (products: ProductLike[], listName: string) => {
  const eventData = {
    item_list_name: listName,
    items: products.map((p, i) => ({
      item_id: p.id,
      item_name: p.name,
      index: i,
      price: p.price,
    })),
  };
  
  pushToDataLayer('view_item_list', eventData);
  logInternal('VIEW_ITEM_LIST', eventData);
},
```

### Phase 3: Performance & Quality (Week 5-6)

#### 3.1 Consolidate Session Recording

Choose ONE of: Clarity, Hotjar, or Mixpanel session recording

**Recommendation:** Keep Microsoft Clarity (free, low overhead)

```typescript
// Remove from AnalyticsLoader.tsx:
// - loadHotjar()
// - Remove session recording from Mixpanel config

(window as any).mixpanel.init(token, {
  autocapture: true,
  record_sessions_percent: 0, // Disable Mixpanel recording
});
```

#### 3.2 Implement Event Batching

```typescript
// src/lib/analytics-batch.ts
class AnalyticsBatcher {
  private queue: Array<{event: string, data: Record<string, unknown>}> = [];
  private timeout: NodeJS.Timeout | null = null;
  private readonly maxBatchSize = 10;
  private readonly flushInterval = 5000;

  add(event: string, data: Record<string, unknown>) {
    this.queue.push({ event, data });
    
    if (this.queue.length >= this.maxBatchSize) {
      this.flush();
    } else if (!this.timeout) {
      this.timeout = setTimeout(() => this.flush(), this.flushInterval);
    }
  }

  async flush() {
    if (this.queue.length === 0) return;
    
    const batch = [...this.queue];
    this.queue = [];
    
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.timeout = null;
    }

    try {
      await fetch('/api/analytics/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ events: batch }),
      });
    } catch (err) {
      // Re-queue failed events
      this.queue.unshift(...batch);
    }
  }
}

export const analyticsBatcher = new AnalyticsBatcher();
```

#### 3.3 Add Rate Limiting to Analytics API

```typescript
// src/app/api/analytics/log/route.ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, '1 m'),
});

export async function POST(request: NextRequest) {
  const ip = request.ip ?? 'anonymous';
  const { success } = await ratelimit.limit(ip);
  
  if (!success) {
    return NextResponse.json({ error: 'Rate limited' }, { status: 429 });
  }
  
  // ... existing logic
}
```

### Phase 4: Enhanced Privacy (Week 7-8)

#### 4.1 Granular Consent UI

```typescript
// Update CookieConsent.tsx to include:
interface ConsentPreferences {
  necessary: true; // Always true
  analytics: boolean;
  advertising: boolean;
  functionality: boolean;
}

// Add "Manage Preferences" button that opens modal with toggles
```

#### 4.2 Add IP Anonymization

Configure in GTM:
- GA4: Enable IP anonymization in tag settings
- Add custom variable to mask last octet

#### 4.3 Consent Preference Center

Create `/privacy/preferences` page for users to manage consent after initial choice.

---

## 11. Testing Recommendations

### Pre-Deployment Checklist

- [ ] Verify GTM container is publishing correct triggers
- [ ] Test consent flow: accept → verify pixels load
- [ ] Test consent flow: decline → verify no pixels load
- [ ] Verify SPA navigation triggers page_view
- [ ] Test purchase flow end-to-end with real transaction
- [ ] Verify no duplicate events in GA4 DebugView
- [ ] Test on mobile browsers (Safari, Chrome)
- [ ] Validate data in GA4 Real-time reports
- [ ] Confirm Meta Pixel events in Events Manager
- [ ] Check TikTok Pixel in Events Manager

### Automated Testing

```typescript
// Example Playwright test for analytics
test('purchase flow triggers correct events', async ({ page }) => {
  // Listen for dataLayer pushes
  const dataLayerEvents: any[] = [];
  await page.addInitScript(() => {
    window.dataLayer = new Proxy(window.dataLayer || [], {
      apply(target, thisArg, args) {
        dataLayerEvents.push(args[0]);
        return Reflect.apply(target, thisArg, args);
      },
    });
  });

  await page.goto('/products/test-product');
  await expect(dataLayerEvents).toContainEqual(
    expect.objectContaining({ event: 'view_content' })
  );
  
  // Continue through checkout...
});
```

---

## 12. Monitoring & Observability

### Recommended Dashboards

1. **GA4 Real-Time Dashboard**
   - Active users
   - Events per second
   - Conversion rate

2. **Internal Analytics Dashboard**
   - Events by type (last 24h)
   - Error rate
   - Funnel drop-off

3. **GTM Debug Dashboard**
   - Tag firing rate
   - Error rate
   - Load time

### Alert Recommendations

| Alert | Threshold | Action |
|-------|-----------|--------|
| Purchase events drop | -50% vs 7-day avg | Investigate checkout flow |
| Error rate spike | +200% vs baseline | Check error logs |
| GTM load failures | >5% of sessions | Check CDN/blocking |
| Consent rate | <50% | Review consent UX |

---

## 13. Conclusion

The Rasheqa analytics implementation demonstrates solid foundational architecture with GTM as the central orchestrator and a comprehensive internal analytics library. The main areas requiring attention are:

1. **Privacy Compliance** - Implement GTM Consent Mode v2
2. **Event Deduplication** - Remove direct pixel loading
3. **Complete Funnel Coverage** - Add missing events
4. **Performance** - Consolidate session recording tools

Following the phased remediation plan will result in:
- ✅ Complete analytics coverage
- ✅ GDPR/CCPA compliance readiness
- ✅ High data reliability
- ✅ Production-grade observability
- ✅ Long-term maintainability

---

## Appendix A: File Reference

| File | Purpose |
|------|---------|
| `src/components/AnalyticsLoader.tsx` | Main analytics initialization |
| `src/lib/analytics.ts` | Analytics helper library |
| `src/hooks/useRouteAnalytics.ts` | SPA navigation tracking |
| `src/hooks/useScrollDepth.ts` | Scroll depth tracking |
| `src/components/CookieConsent.tsx` | Cookie consent banner |
| `src/components/TrackPageView.tsx` | SSR page view tracking |
| `src/components/TrackProductView.tsx` | Product view tracking |
| `src/app/api/analytics/log/route.ts` | Internal analytics API |
| `src/lib/utm.ts` | UTM parameter handling |
| `prisma/schema.prisma` | AnalyticsEvent model |

## Appendix B: Environment Variables

| Variable | Purpose | Status |
|----------|---------|--------|
| `NEXT_PUBLIC_GTM_ID` | GTM Container ID | Required |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta/Facebook Pixel | Optional (move to GTM) |
| `NEXT_PUBLIC_TIKTOK_PIXEL_ID` | TikTok Pixel | Optional (move to GTM) |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity | Optional |
| `NEXT_PUBLIC_HOTJAR_ID` | Hotjar | Optional (recommend removal) |
| `NEXT_PUBLIC_MIXPANEL_TOKEN` | Mixpanel | Optional |

---

*Report Generated: January 16, 2026*
