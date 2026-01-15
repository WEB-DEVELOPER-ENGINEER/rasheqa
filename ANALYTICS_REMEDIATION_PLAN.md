# Analytics Remediation Plan

**Project:** Rasheqa (رشيقة)  
**Created:** January 16, 2026  
**Priority Scale:** P0 (Critical) → P3 (Low)

---

## Quick Reference: Priority Matrix

| Priority | Impact | Effort | Timeline |
|----------|--------|--------|----------|
| P0 | Critical business/compliance risk | Varies | Immediate |
| P1 | Significant data quality impact | Medium | Week 1-2 |
| P2 | Moderate improvement | Low-Medium | Week 3-4 |
| P3 | Nice-to-have enhancement | Low | Backlog |

---

## P0: Critical Issues (Immediate)

### Issue 1: Missing GTM Consent Mode v2

**Risk:** GDPR/CCPA non-compliance, Google Ads conversion modeling degradation

**Current State:**
- Analytics load is consent-gated
- No GTM Consent Mode signals sent to Google

**Remediation Steps:**

1. **Update `AnalyticsLoader.tsx`:**

```typescript
// Add at the top of the file
declare global {
  interface Window {
    dataLayer: any[];
  }
}

/**
 * Initialize GTM Consent Mode BEFORE GTM loads
 * This sets default consent state for all Google services
 */
function initConsentMode() {
  if (typeof window === 'undefined') return;
  
  window.dataLayer = window.dataLayer || [];
  
  // Helper function to push to dataLayer
  function gtag(...args: any[]) {
    window.dataLayer.push(arguments);
  }
  
  // Set default consent to denied for all storage types
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted',
    'wait_for_update': 500, // Wait 500ms for consent update
  });
  
  // Set region-specific defaults if needed
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'region': ['EG', 'EU', 'US-CA'], // Egypt, EU, California
  });
}

/**
 * Update consent when user accepts
 */
function updateConsentGranted() {
  if (typeof window === 'undefined') return;
  
  function gtag(...args: any[]) {
    window.dataLayer.push(arguments);
  }
  
  gtag('consent', 'update', {
    'analytics_storage': 'granted',
    'ad_storage': 'granted',
    'ad_user_data': 'granted',
    'ad_personalization': 'granted',
  });
}

// In the AnalyticsLoader component:
export default function AnalyticsLoader() {
  useEffect(() => {
    // 1. Initialize consent mode FIRST (before any analytics)
    initConsentMode();
    
    // 2. Initialize dataLayer
    initDataLayer();
    
    // 3. Capture UTMs
    captureUtmFromUrl();

    const loadAnalytics = () => {
      // 4. Update consent to granted
      updateConsentGranted();
      
      // 5. Load GTM and other tools
      // ... rest of existing code
    };

    // ... rest of existing code
  }, []);
  
  return <CookieConsent />;
}
```

2. **Update GTM Container:**
   - Enable "Consent Overview" in GTM
   - Set all tags to require appropriate consent

**Verification:**
- Open Chrome DevTools → Console
- Type: `dataLayer.filter(e => e[0] === 'consent')`
- Should see 'default' and 'update' events

---

### Issue 2: Duplicate Event Firing Risk

**Risk:** Inflated conversion counts, inaccurate attribution, wasted ad spend

**Current State:**
- Pixels load directly in `AnalyticsLoader.tsx`
- Same pixels may also fire via GTM if configured

**Remediation Steps:**

1. **Option A: Move All Pixels to GTM (Recommended)**

```typescript
// AnalyticsLoader.tsx - REMOVE these functions:
// - loadMetaPixel()
// - loadTikTok()
// - loadMixpanel() (if using GTM for Mixpanel)

// Keep only:
const loadAnalytics = () => {
  updateConsentGranted();
  
  const gtm = process.env.NEXT_PUBLIC_GTM_ID;
  const clarity = process.env.NEXT_PUBLIC_CLARITY_ID;
  
  // Only load GTM - it will handle all other pixels
  if (gtm) loadGTM(gtm);
  
  // Clarity can stay separate (session recording)
  if (typeof requestIdleCallback !== 'undefined') {
    requestIdleCallback(() => {
      if (clarity) loadClarity(clarity);
    }, { timeout: 2000 });
  } else {
    setTimeout(() => {
      if (clarity) loadClarity(clarity);
    }, 1000);
  }
};
```

2. **Configure Pixels in GTM:**
   - Create Meta Pixel tag with `fbq('init', 'YOUR_PIXEL_ID')`
   - Create TikTok Pixel tag
   - Set trigger: "Consent - All Consents Accepted"

3. **Update `analytics.ts` - Make pixel calls conditional:**

```typescript
// Only call pixels if GTM is NOT managing them
const GTM_MANAGES_PIXELS = true; // Set based on GTM configuration

viewContent: (product: ProductLike) => {
  // Always push to dataLayer (GTM will handle)
  pushToDataLayer('view_content', eventData);
  
  if (!GTM_MANAGES_PIXELS) {
    // Only call directly if GTM isn't managing
    if (window.fbq) {
      window.fbq('track', 'ViewContent', {...});
    }
  }
  
  logInternal('VIEW_CONTENT', eventData);
},
```

**Option B: Add Deduplication Flag (Quick Fix)**

If you can't immediately migrate to GTM-only:

```typescript
// analytics.ts - Add deduplication
const firedEvents = new Set<string>();

function dedupeEvent(eventKey: string, callback: () => void) {
  if (firedEvents.has(eventKey)) {
    debugLog('DEDUP', 'Skipped duplicate event', eventKey);
    return;
  }
  firedEvents.add(eventKey);
  callback();
  
  // Clear after 1 second to allow re-firing for new actions
  setTimeout(() => firedEvents.delete(eventKey), 1000);
}

// Usage:
purchase: (order: PurchaseData) => {
  const eventKey = `purchase_${order.orderId}`;
  dedupeEvent(eventKey, () => {
    pushToDataLayer('purchase', eventData);
    if (window.fbq) window.fbq('track', 'Purchase', {...});
    // etc.
  });
},
```

---

### Issue 3: No Error Boundary

**Risk:** React errors go untracked, invisible user experience issues

**Remediation Steps:**

1. **Create Error Boundary Component:**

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
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Track to analytics
    analytics.error({
      errorMessage: error.message,
      errorStack: error.stack,
      errorType: 'react_error_boundary',
      componentName: this.extractComponentName(errorInfo.componentStack),
    });

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  private extractComponentName(componentStack?: string): string | undefined {
    if (!componentStack) return undefined;
    const match = componentStack.match(/at (\w+)/);
    return match ? match[1] : undefined;
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="min-h-screen flex items-center justify-center p-4" dir="rtl">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-4">😕</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              حدث خطأ غير متوقع
            </h1>
            <p className="text-gray-600 mb-6">
              نأسف للإزعاج. يرجى تحديث الصفحة أو العودة للرئيسية.
            </p>
            <div className="space-x-4 space-x-reverse">
              <button
                onClick={() => window.location.reload()}
                className="bg-[#7DD6A5] text-white px-6 py-3 rounded-xl font-bold"
              >
                تحديث الصفحة
              </button>
              <a
                href="/"
                className="inline-block border-2 border-[#286CAF] text-[#286CAF] px-6 py-3 rounded-xl font-bold"
              >
                الرئيسية
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
```

2. **Wrap App in Error Boundary:**

```typescript
// src/app/layout.tsx
import { ErrorBoundary } from '@/components/ErrorBoundary';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {/* GTM noscript */}
        <ErrorBoundary>
          <HeaderThemeProvider>
            <ScrollHandler />
            <AnalyticsLoader />
            <RouteTracker />
            {children}
            <Toaster />
          </HeaderThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
```

---

## P1: High Priority Issues (Week 1-2)

### Issue 4: Missing Content Access Tracking

**Impact:** Incomplete customer journey, can't measure content engagement

**Remediation:**

```typescript
// src/app/view/[token]/page.tsx
// Add after the link validation checks:

import TrackPageView from '@/components/TrackPageView';

// In the render:
return (
  <div className="min-h-screen bg-gray-900">
    <TrackPageView 
      pageName={`Content: ${link.order.product.nameAr}`}
      pageType="content_access"
      additionalData={{
        content_id: link.order.product.id,
        content_type: 'digital_product',
        order_number: link.order.orderNumber,
        access_method: 'secure_token',
        days_since_purchase: Math.floor(
          (Date.now() - new Date(link.order.paidAt || link.order.createdAt).getTime()) 
          / (1000 * 60 * 60 * 24)
        ),
      }}
    />
    {/* Rest of component */}
  </div>
);
```

Also add a new event type:

```typescript
// analytics.ts
contentAccess: (data: {
  contentId: string;
  contentName: string;
  orderNumber: string;
  accessType: 'view' | 'download';
}) => {
  const eventData = {
    content_id: data.contentId,
    content_name: data.contentName,
    order_number: data.orderNumber,
    access_type: data.accessType,
  };

  pushToDataLayer('content_access', eventData);
  logInternal('CONTENT_ACCESS', eventData);
},
```

---

### Issue 6: Consolidate Session Recording

**Impact:** Performance overhead, redundant data, unnecessary costs

**Remediation:**

Keep only Microsoft Clarity (free, lightweight):

```typescript
// AnalyticsLoader.tsx
// Remove these lines:
// if (hotjar) loadHotjar(hotjar);
// if (mixpanel) loadMixpanel(mixpanel);

// Or update Mixpanel to disable session recording:
function loadMixpanel(token: string) {
  // ... existing code ...
  
  (window as any).mixpanel.init(token, {
    autocapture: true,
    record_sessions_percent: 0, // DISABLE session recording
    persistence: 'localStorage',
  });
}
```

---

## P2: Medium Priority Issues (Week 3-4)

### Issue 7: Add Missing E-commerce Events

```typescript
// analytics.ts - Add these methods:

/**
 * Track when products are viewed in a list (homepage, category page)
 */
viewItemList: (products: ProductLike[], listName: string, listId?: string) => {
  const eventData = {
    item_list_id: listId || listName.toLowerCase().replace(/\s+/g, '_'),
    item_list_name: listName,
    items: products.map((product, index) => ({
      item_id: product.id,
      item_name: product.name,
      index,
      price: product.price,
      currency: product.currency || 'EGP',
    })),
  };

  pushToDataLayer('view_item_list', eventData);
  
  try {
    if (window.fbq) {
      window.fbq('track', 'ViewCategory', {
        content_ids: products.map(p => p.id),
        content_type: 'product_group',
      });
    }
  } catch (e) {}

  logInternal('VIEW_ITEM_LIST', { list_name: listName, item_count: products.length });
},

/**
 * Track product clicks from lists
 */
selectItem: (product: ProductLike, listName: string, position: number) => {
  const eventData = {
    item_list_name: listName,
    items: [{
      item_id: product.id,
      item_name: product.name,
      index: position,
      price: product.price,
    }],
  };

  pushToDataLayer('select_item', eventData);
  logInternal('SELECT_ITEM', eventData);
},
```

**Usage in components:**

```typescript
// src/components/sections/ProgramsSection.tsx
import analytics from '@/lib/analytics';

useEffect(() => {
  if (products.length > 0) {
    analytics.viewItemList(
      products.map(p => ({ id: p.id, name: p.nameAr, price: p.priceAmount })),
      'Homepage Products',
      'homepage_products'
    );
  }
}, [products]);

// On product click:
const handleProductClick = (product: Product, index: number) => {
  analytics.selectItem(
    { id: product.id, name: product.nameAr, price: product.priceAmount },
    'Homepage Products',
    index
  );
};
```

---

### Issue 8: Add CTA Click Tracking to UI Components

```typescript
// src/components/StickyActionBar.tsx
// Update the CTA button click handler:

const handleCTAClick = () => {
  import('@/lib/analytics').then((mod) => {
    mod.default.ctaClick({
      buttonId: 'sticky-action-bar-cta',
      buttonText: 'تصفح المنتجات',
      location: 'sticky_bar',
      destination: '#products',
    });
  }).catch(() => {});
  
  scrollToSection('products');
};

// src/components/sections/CTASection.tsx
const handleCTAClick = () => {
  import('@/lib/analytics').then((mod) => {
    mod.default.ctaClick({
      buttonId: 'cta-section-main',
      buttonText: 'تصفح البرامج',
      location: 'cta_section',
      destination: '#products',
    });
  }).catch(() => {});
  
  scrollToSection('products');
};
```

---

### Issue 9: Implement Event Batching

```typescript
// src/lib/analytics-batch.ts
type QueuedEvent = {
  eventType: string;
  eventProperties: Record<string, unknown>;
  timestamp: string;
  sessionId: string;
};

class AnalyticsBatcher {
  private queue: QueuedEvent[] = [];
  private flushTimeout: NodeJS.Timeout | null = null;
  private readonly MAX_BATCH_SIZE = 10;
  private readonly FLUSH_INTERVAL = 5000; // 5 seconds

  constructor() {
    // Flush on page unload
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => this.flush(true));
      window.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          this.flush(true);
        }
      });
    }
  }

  add(eventType: string, eventProperties: Record<string, unknown>) {
    const sessionId = sessionStorage.getItem('analytics_session_id') || '';
    
    this.queue.push({
      eventType,
      eventProperties,
      timestamp: new Date().toISOString(),
      sessionId,
    });

    if (this.queue.length >= this.MAX_BATCH_SIZE) {
      this.flush();
    } else if (!this.flushTimeout) {
      this.flushTimeout = setTimeout(() => this.flush(), this.FLUSH_INTERVAL);
    }
  }

  async flush(useBeacon = false) {
    if (this.queue.length === 0) return;

    if (this.flushTimeout) {
      clearTimeout(this.flushTimeout);
      this.flushTimeout = null;
    }

    const batch = [...this.queue];
    this.queue = [];

    const payload = JSON.stringify({ events: batch });

    if (useBeacon && navigator.sendBeacon) {
      navigator.sendBeacon('/api/analytics/batch', payload);
    } else {
      try {
        await fetch('/api/analytics/batch', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        });
      } catch (error) {
        // Re-queue failed events
        this.queue.unshift(...batch);
        console.error('Analytics batch failed:', error);
      }
    }
  }
}

export const analyticsBatcher = new AnalyticsBatcher();
```

Create batch API endpoint:

```typescript
// src/app/api/analytics/batch/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

interface BatchEvent {
  eventType: string;
  eventProperties?: Record<string, unknown>;
  sessionId?: string;
  timestamp?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const events: BatchEvent[] = body.events || [];

    if (!Array.isArray(events) || events.length === 0) {
      return NextResponse.json({ error: 'No events provided' }, { status: 400 });
    }

    // Limit batch size
    const limitedEvents = events.slice(0, 50);

    const userAgent = request.headers.get('user-agent') || undefined;

    await prisma.analyticsEvent.createMany({
      data: limitedEvents.map(event => ({
        eventType: event.eventType,
        eventProperties: event.eventProperties || {},
        sessionId: event.sessionId,
        browser: userAgent ? extractBrowser(userAgent) : undefined,
        os: userAgent ? extractOS(userAgent) : undefined,
      })),
    });

    return NextResponse.json({ success: true, count: limitedEvents.length });
  } catch (error) {
    console.error('Analytics batch error:', error);
    return NextResponse.json({ success: false });
  }
}

function extractBrowser(ua: string): string | undefined {
  if (ua.includes('Chrome')) return 'Chrome';
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('Safari')) return 'Safari';
  if (ua.includes('Edge')) return 'Edge';
  return undefined;
}

function extractOS(ua: string): string | undefined {
  if (ua.includes('Windows')) return 'Windows';
  if (ua.includes('Mac')) return 'macOS';
  if (ua.includes('Linux')) return 'Linux';
  if (ua.includes('Android')) return 'Android';
  if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS';
  return undefined;
}
```

---

## P3: Low Priority Enhancements (Backlog)

### Issue 10: Granular Consent Management

Create a preference center at `/privacy/preferences`:

```typescript
// src/app/privacy/preferences/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  personalization: boolean;
}

export default function PrivacyPreferences() {
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    essential: true,
    analytics: false,
    advertising: false,
    personalization: false,
  });

  useEffect(() => {
    // Load saved preferences
    const saved = localStorage.getItem('consent_preferences');
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('consent_preferences', JSON.stringify(preferences));
    
    // Update GTM consent
    const gtag = (...args: any[]) => window.dataLayer?.push(args);
    
    gtag('consent', 'update', {
      'analytics_storage': preferences.analytics ? 'granted' : 'denied',
      'ad_storage': preferences.advertising ? 'granted' : 'denied',
      'ad_personalization': preferences.personalization ? 'granted' : 'denied',
    });

    // Reload if needed to apply changes
    if (!preferences.analytics) {
      window.location.reload();
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="max-w-3xl mx-auto px-4 py-20">
        <h1 className="text-3xl font-bold mb-8">إعدادات الخصوصية</h1>
        
        {/* Essential Cookies - Always On */}
        <div className="border rounded-xl p-6 mb-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold">ملفات تعريف الارتباط الضرورية</h3>
              <p className="text-gray-600 text-sm">مطلوبة لعمل الموقع بشكل صحيح</p>
            </div>
            <div className="text-green-600">مفعّل دائماً</div>
          </div>
        </div>

        {/* Analytics Cookies */}
        <div className="border rounded-xl p-6 mb-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold">ملفات التحليلات</h3>
              <p className="text-gray-600 text-sm">تساعدنا على فهم كيفية استخدام الموقع</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={preferences.analytics}
                onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        {/* Advertising Cookies */}
        <div className="border rounded-xl p-6 mb-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold">ملفات الإعلانات</h3>
              <p className="text-gray-600 text-sm">تستخدم لعرض إعلانات مخصصة</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={preferences.advertising}
                onChange={(e) => setPreferences({ ...preferences, advertising: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-[#7DD6A5] text-white font-bold py-4 rounded-xl mt-6"
        >
          حفظ التفضيلات
        </button>
      </div>
      <Footer />
    </main>
  );
}
```

### Issue 11: Add Rate Limiting to Analytics API

```typescript
// src/app/api/analytics/log/route.ts
// Add simple in-memory rate limiting (use Redis in production)

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 100; // requests per window
const WINDOW_MS = 60000; // 1 minute

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
    return false;
  }
  
  if (record.count >= RATE_LIMIT) {
    return true;
  }
  
  record.count++;
  return false;
}

export async function POST(request: NextRequest) {
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
  
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Rate limited' }, { status: 429 });
  }
  
  // ... rest of handler
}
```

### Issue 12: Add Analytics Debug Mode UI

```typescript
// src/components/AnalyticsDebugger.tsx
'use client';

import { useState, useEffect } from 'react';

export default function AnalyticsDebugger() {
  const [isOpen, setIsOpen] = useState(false);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;
    
    // Intercept dataLayer pushes
    const originalPush = window.dataLayer?.push;
    if (originalPush) {
      window.dataLayer.push = function(...args: any[]) {
        setEvents(prev => [...prev.slice(-50), { ...args[0], timestamp: new Date().toISOString() }]);
        return originalPush.apply(this, args);
      };
    }
  }, []);

  if (process.env.NODE_ENV !== 'development') return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow-lg"
      >
        📊 Events ({events.length})
      </button>
      
      {isOpen && (
        <div className="absolute bottom-12 right-0 w-96 max-h-96 bg-gray-900 text-white rounded-lg shadow-xl overflow-auto p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">DataLayer Events</h3>
            <button onClick={() => setEvents([])}>Clear</button>
          </div>
          
          {events.map((event, i) => (
            <div key={i} className="border-b border-gray-700 py-2 text-sm">
              <div className="text-green-400">{event.event || 'push'}</div>
              <pre className="text-xs text-gray-400 overflow-auto">
                {JSON.stringify(event, null, 2)}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## Implementation Timeline

| Week | Tasks | Owner | Status |
|------|-------|-------|--------|
| 1 | P0: Consent Mode, Remove duplicate pixels | Dev | ⏳ |
| 1 | P0: Error Boundary implementation | Dev | ⏳ |
| 2 | P1: Content access tracking | Dev | ⏳ |
| 3 | P2: Add missing e-commerce events | Dev | ⏳ |
| 3 | P2: CTA click tracking | Dev | ⏳ |
| 4 | P2: Event batching | Dev | ⏳ |
| 5+ | P3: Granular consent, Rate limiting | Dev | ⏳ |

---

## Testing Checklist

### After P0 Implementation

- [ ] Consent Mode fires 'default' before GTM loads
- [ ] Consent Mode fires 'update' after acceptance
- [ ] No pixels load when consent declined
- [ ] Error Boundary catches and tracks React errors
- [ ] No duplicate events in GA4 DebugView

### After P1 Implementation

- [ ] Content access tracked in internal DB
- [ ] Only Clarity session recording active

### After P2 Implementation

- [ ] viewItemList fires on homepage
- [ ] CTA clicks tracked with location
- [ ] Events batch after 5s or 10 events

---

## Monitoring After Implementation

Set up alerts for:

1. **Zero Events Alert**
   - Condition: No `purchase` events in 1 hour (during business hours)
   - Action: Check GTM, check consent flow

2. **Error Spike Alert**
   - Condition: `exception` events > 50/hour
   - Action: Check error logs, recent deployments

3. **Consent Rate Alert**
   - Condition: Consent acceptance < 40%
   - Action: Review consent UX

---

*Remediation Plan v1.0 - January 16, 2026*
