# Analytics Testing Guide

**Quick reference for testing GTM and Analytics implementation**

---

## 1. Quick Browser Console Tests

### Check if GTM is loaded
```javascript
// Should return the GTM object
window.google_tag_manager

// Check GTM container ID
Object.keys(window.google_tag_manager || {})
// Expected: ["GTM-N473DQSD"]
```

### Check DataLayer
```javascript
// View all dataLayer events
window.dataLayer

// Filter consent events
window.dataLayer.filter(e => e[0] === 'consent')
// Expected: [['consent', 'default', {...}], ['consent', 'update', {...}]]

// Filter all tracked events
window.dataLayer.filter(e => e.event)
// Expected: Array of events like page_view, view_content, etc.
```

### Check Pixels
```javascript
// Meta Pixel
window.fbq
// Should return function if loaded

// TikTok Pixel
window.ttq
// Should return object if loaded

// GA4
window.gtag
// Should return function if loaded
```

### Check Session ID
```javascript
sessionStorage.getItem('analytics_session_id')
// Should return a UUID
```

### Check UTM Parameters
```javascript
sessionStorage.getItem('utm_source')
sessionStorage.getItem('utm_medium')
sessionStorage.getItem('utm_campaign')
```

---

## 2. Page-by-Page Testing

### Homepage Test
1. Open homepage: `https://rasheqa.shop/`
2. Open DevTools Console
3. Check for events:
```javascript
dataLayer.filter(e => e.event === 'page_view')
// Should have 1 entry with page_title: "الرئيسية - رشيقة"
```

### Product Page Test
1. Navigate to any product page
2. Check for events:
```javascript
dataLayer.filter(e => e.event === 'view_content')
// Should have entry with product details
```

### Checkout Test
1. Click "اشتري الآن" on any product
2. Fill out form
3. Check events in sequence:
```javascript
// Should see these events in order:
dataLayer.filter(e => ['page_view', 'begin_checkout', 'form_start', 'add_payment_info'].includes(e.event))
```

### Purchase Test (Test Mode)
1. Complete a test purchase
2. Check purchase event:
```javascript
dataLayer.filter(e => e.event === 'purchase')
// Should have transaction_id, value, currency, items
```

---

## 3. GTM Preview Mode

### Enable Preview Mode
1. Go to GTM: https://tagmanager.google.com/
2. Select container: GTM-N473DQSD
3. Click "Preview" button
4. Enter your site URL
5. Click "Connect"

### What to Check
- ✅ All tags fire on correct triggers
- ✅ Variables populate correctly
- ✅ No errors in console
- ✅ Consent state updates properly

---

## 4. GA4 DebugView

### Enable Debug Mode
Add `?debug_mode=true` to any URL:
```
https://rasheqa.shop/?debug_mode=true
```

### View Events
1. Go to GA4: https://analytics.google.com/
2. Navigate to: Admin → Data Streams → Web Stream
3. Click "DebugView" in left sidebar
4. Perform actions on site
5. Watch events appear in real-time

### Key Events to Verify
- ✅ `page_view` - Every page navigation
- ✅ `view_item` - Product pages
- ✅ `begin_checkout` - Checkout page
- ✅ `purchase` - After payment success

---

## 5. Meta Pixel Testing

### Install Meta Pixel Helper
1. Install Chrome extension: "Meta Pixel Helper"
2. Navigate to your site
3. Click extension icon
4. Should show green checkmark if pixel is active

### Test Events
1. Navigate through site
2. Extension shows events as they fire:
   - PageView
   - ViewContent
   - InitiateCheckout
   - Purchase

### Events Manager
1. Go to: https://business.facebook.com/events_manager
2. Select your pixel: 1337899644802764
3. Click "Test Events"
4. Enter your site URL
5. Perform actions and watch events appear

---

## 6. TikTok Pixel Testing

### TikTok Events Manager
1. Go to: https://ads.tiktok.com/
2. Navigate to: Assets → Events
3. Select your pixel: D5KJ2KRC77U2KB72LMB0
4. Click "Test Events"
5. Perform actions on site

### Expected Events
- ✅ `page` - Page views
- ✅ `ViewContent` - Product views
- ✅ `InitiateCheckout` - Checkout start
- ✅ `CompletePayment` - Purchases

---

## 7. Consent Mode Testing

### Test Default State (Before Consent)
1. Open site in incognito mode
2. Open DevTools Console
3. Check consent state:
```javascript
dataLayer.filter(e => e[0] === 'consent' && e[1] === 'default')
// Should show all storage types as 'denied'
```

### Test After Accepting Cookies
1. Click "قبول الكل" on cookie banner
2. Check consent update:
```javascript
dataLayer.filter(e => e[0] === 'consent' && e[1] === 'update')
// Should show all storage types as 'granted'
```

### Test Pixel Loading
```javascript
// Before consent - should be undefined
window.fbq // undefined

// After consent - should be function
window.fbq // function
```

---

## 8. Error Tracking Testing

### Test React Error Boundary
1. Temporarily add error to a component:
```typescript
throw new Error('Test error');
```
2. Navigate to that page
3. Should see error fallback UI
4. Check dataLayer:
```javascript
dataLayer.filter(e => e.event === 'exception')
// Should have error details
```

### Test Global Error Handler
1. Open Console
2. Trigger error:
```javascript
throw new Error('Test global error');
```
3. Check dataLayer for exception event

---

## 9. Mobile Testing

### iOS Safari
1. Open site on iPhone
2. Enable Web Inspector:
   - Settings → Safari → Advanced → Web Inspector
3. Connect to Mac
4. Safari → Develop → [Your iPhone] → [Your Site]
5. Check Console for dataLayer events

### Android Chrome
1. Open site on Android
2. Enable USB Debugging
3. Connect to computer
4. Chrome → More Tools → Remote Devices
5. Inspect site
6. Check Console for dataLayer events

---

## 10. Performance Testing

### Check Load Times
```javascript
// GTM load time
performance.getEntriesByName('https://www.googletagmanager.com/gtm.js?id=GTM-N473DQSD')[0]?.duration

// Total analytics impact
performance.getEntriesByType('resource')
  .filter(r => r.name.includes('analytics') || r.name.includes('gtm') || r.name.includes('fbevents'))
  .reduce((sum, r) => sum + r.duration, 0)
```

### Expected Results
- GTM load: <300ms
- Total analytics: <1000ms
- Page load impact: <5%

---

## 11. Common Issues & Solutions

### Issue: No events firing
**Check:**
1. Cookies accepted?
2. Ad blocker disabled?
3. GTM container loaded?
4. Console errors?

**Solution:**
```javascript
// Force load analytics (for testing only)
localStorage.setItem('cookies_accepted', 'true');
window.location.reload();
```

### Issue: Duplicate events
**Check:**
```javascript
// Count page_view events
dataLayer.filter(e => e.event === 'page_view').length
// Should be 1 per page load
```

**Solution:** Check for multiple GTM containers or duplicate tracking code

### Issue: Missing purchase data
**Check:**
```javascript
// Verify purchase event structure
dataLayer.filter(e => e.event === 'purchase')[0]
// Should have: transaction_id, value, currency, items
```

---

## 12. Production Validation Checklist

Before going live, verify:

### GTM & Consent
- [ ] GTM container loads
- [ ] Consent Mode default fires first
- [ ] Consent Mode update fires on acceptance
- [ ] No pixels load before consent

### Page Tracking
- [ ] Homepage page_view fires
- [ ] Product page_view fires
- [ ] Funnel page_view fires
- [ ] Checkout page_view fires

### E-commerce Events
- [ ] view_content fires on product pages
- [ ] begin_checkout fires on checkout page
- [ ] add_payment_info fires on payment selection
- [ ] purchase fires on payment success
- [ ] All events have correct parameters

### Error Tracking
- [ ] React errors caught by ErrorBoundary
- [ ] Global errors tracked
- [ ] Promise rejections tracked

### Cross-Platform
- [ ] Events appear in GA4 Real-time
- [ ] Events appear in Meta Events Manager
- [ ] Events appear in TikTok Events Manager

### Performance
- [ ] Page load time acceptable
- [ ] No console errors
- [ ] Analytics load deferred properly

---

## 13. Debug Mode

### Enable Debug Logging
```javascript
// In browser console
localStorage.setItem('analytics_debug', 'true');
window.location.reload();
```

### View Debug Logs
All analytics events will log to console with:
- Platform (GTM, Meta, GA4, etc.)
- Event name
- Event data
- Timestamp

### Disable Debug Logging
```javascript
localStorage.removeItem('analytics_debug');
window.location.reload();
```

---

## 14. Testing URLs

### Test with UTM Parameters
```
https://rasheqa.shop/?utm_source=test&utm_medium=testing&utm_campaign=analytics_test
```

### Test with Debug Mode
```
https://rasheqa.shop/?debug_mode=true
```

### Test Specific Product
```
https://rasheqa.shop/products/[product-slug]
```

### Test Checkout Flow
```
https://rasheqa.shop/checkout?product=[product-id]
```

---

## 15. Automated Testing (Optional)

### Playwright Test Example
```typescript
import { test, expect } from '@playwright/test';

test('purchase flow triggers correct events', async ({ page }) => {
  // Intercept dataLayer pushes
  const events: any[] = [];
  await page.addInitScript(() => {
    const originalPush = window.dataLayer.push;
    window.dataLayer.push = function(...args: any[]) {
      events.push(args[0]);
      return originalPush.apply(this, args);
    };
  });

  // Navigate and interact
  await page.goto('/products/test-product');
  await page.click('text=اشتري الآن');
  
  // Verify events
  expect(events.some(e => e.event === 'view_content')).toBeTruthy();
  expect(events.some(e => e.event === 'begin_checkout')).toBeTruthy();
});
```

---

**Last Updated:** January 18, 2026  
**Version:** 1.0
