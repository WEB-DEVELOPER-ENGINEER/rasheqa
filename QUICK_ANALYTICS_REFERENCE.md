# Quick Analytics Reference Card

**One-page reference for Rasheqa Analytics**

---

## 🎯 Quick Status Check

Open browser console on your site:

```javascript
// ✅ GTM Loaded?
window.google_tag_manager

// ✅ Consent Mode Active?
dataLayer.filter(e => e[0] === 'consent')

// ✅ Events Firing?
dataLayer.filter(e => e.event)

// ✅ Session Tracking?
sessionStorage.getItem('analytics_session_id')
```

---

## 📊 Analytics IDs

| Platform | ID | Status |
|----------|----|----|
| GTM | `GTM-N473DQSD` | ✅ |
| GA4 | `G-CR1P6GS299` | ✅ |
| Meta Pixel | `1337899644802764` | ✅ |
| TikTok | `D5KJ2KRC77U2KB72LMB0` | ✅ |
| Clarity | `v1ypbj6rdh` | ✅ |

---

## 🔥 Key Events

| Event | Where | Platforms |
|-------|-------|-----------|
| `page_view` | All pages | GTM, GA4, Meta, TikTok |
| `view_content` | Product pages | GTM, GA4, Meta, TikTok |
| `begin_checkout` | Checkout | GTM, GA4, Meta, TikTok |
| `purchase` | Payment success | GTM, GA4, Meta, TikTok |
| `exception` | Errors | GTM, GA4 |

---

## 🧪 Quick Tests

### Test 1: Homepage
```javascript
// Navigate to homepage, then:
dataLayer.filter(e => e.event === 'page_view').length
// Expected: 1
```

### Test 2: Product View
```javascript
// Navigate to product page, then:
dataLayer.filter(e => e.event === 'view_content').length
// Expected: 1
```

### Test 3: Checkout
```javascript
// Go to checkout, then:
dataLayer.filter(e => e.event === 'begin_checkout').length
// Expected: 1
```

### Test 4: Consent
```javascript
// Before accepting cookies:
dataLayer.filter(e => e[0] === 'consent' && e[1] === 'default')
// Should show 'denied' for analytics_storage

// After accepting:
dataLayer.filter(e => e[0] === 'consent' && e[1] === 'update')
// Should show 'granted' for analytics_storage
```

---

## 🐛 Debug Mode

```javascript
// Enable
localStorage.setItem('analytics_debug', 'true');
window.location.reload();

// Disable
localStorage.removeItem('analytics_debug');
window.location.reload();
```

---

## 🔍 GA4 Real-Time

1. Go to: https://analytics.google.com/
2. Select property: G-CR1P6GS299
3. Reports → Real-time
4. Watch events as they happen

---

## 📱 Meta Events Manager

1. Go to: https://business.facebook.com/events_manager
2. Select pixel: 1337899644802764
3. Test Events → Enter your URL
4. Perform actions and watch events

---

## 🎬 TikTok Events

1. Go to: https://ads.tiktok.com/
2. Assets → Events
3. Select pixel: D5KJ2KRC77U2KB72LMB0
4. Test Events

---

## ⚡ GTM Preview

1. Go to: https://tagmanager.google.com/
2. Select: GTM-N473DQSD
3. Click "Preview"
4. Enter your site URL
5. Debug tags and triggers

---

## 🚨 Common Issues

### No events firing?
```javascript
// Check consent
localStorage.getItem('cookies_accepted')
// Should be 'true'

// Force accept (testing only)
localStorage.setItem('cookies_accepted', 'true');
window.location.reload();
```

### Duplicate events?
```javascript
// Count page views
dataLayer.filter(e => e.event === 'page_view').length
// Should be 1 per page load
```

### Missing purchase?
```javascript
// Check purchase event
dataLayer.filter(e => e.event === 'purchase')[0]
// Should have: transaction_id, value, currency, items
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/components/AnalyticsLoader.tsx` | Main loader |
| `src/lib/analytics.ts` | Helper functions |
| `src/components/ErrorBoundary.tsx` | Error tracking |
| `src/hooks/useRouteAnalytics.ts` | SPA tracking |

---

## 🎯 Event Parameters

### All Events Include:
- `timestamp` - ISO 8601
- `sessionId` - UUID
- `page_path` - URL path
- `page_location` - Full URL

### E-commerce Events Include:
- `transaction_id` - Order number
- `value` - Amount in EGP
- `currency` - Always 'EGP'
- `items[]` - Product array

---

## ✅ Pre-Launch Checklist

- [ ] GTM container loads
- [ ] Consent mode fires first
- [ ] Page views track
- [ ] Product views track
- [ ] Checkout tracks
- [ ] Purchase tracks
- [ ] Errors track
- [ ] No console errors
- [ ] GA4 shows data
- [ ] Meta shows events

---

## 📞 Quick Support

**Issue?** Check in order:
1. Browser console for errors
2. `ANALYTICS_TESTING_GUIDE.md`
3. GA4 Real-time reports
4. GTM Preview mode

**Debug?** Enable debug mode:
```javascript
localStorage.setItem('analytics_debug', 'true');
```

---

## 🎉 Success Indicators

✅ **Working Correctly If:**
- dataLayer has events
- GA4 Real-time shows activity
- Meta Events Manager shows events
- No console errors
- Purchase events have all data

---

**Last Updated:** January 18, 2026  
**Print this page for quick reference!**
