# GTM Configuration Checklist

**Complete this checklist in Google Tag Manager to ensure proper setup**

---

## 🎯 Access GTM

1. Go to: https://tagmanager.google.com/
2. Select Container: **GTM-N473DQSD**
3. Workspace: Create new or use "Default Workspace"

---

## ✅ Step 1: Verify Built-in Variables

**Admin → Variables → Built-in Variables → Configure**

Enable these variables:
- [x] Page URL
- [x] Page Hostname
- [x] Page Path
- [x] Referrer
- [x] Click Element
- [x] Click Classes
- [x] Click ID
- [x] Click Text
- [x] Form Element
- [x] Form Classes
- [x] Form ID
- [x] Error Message
- [x] Error URL
- [x] Error Line

---

## ✅ Step 2: Create User-Defined Variables

### Variable 1: GA4 Measurement ID
- **Name:** `GA4 Measurement ID`
- **Type:** Constant
- **Value:** `G-CR1P6GS299`

### Variable 2: Meta Pixel ID
- **Name:** `Meta Pixel ID`
- **Type:** Constant
- **Value:** `1337899644802764`

### Variable 3: TikTok Pixel ID
- **Name:** `TikTok Pixel ID`
- **Type:** Constant
- **Value:** `D5KJ2KRC77U2KB72LMB0`

---

## ✅ Step 3: Configure Consent Mode

### Create Consent Initialization Tag

**Tag Configuration:**
- **Tag Type:** Custom HTML
- **Tag Name:** `Consent Mode - Initialization`
- **HTML:**
```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted',
    'wait_for_update': 500
  });
</script>
```

**Triggering:**
- **Trigger:** Consent Initialization - All Pages
- **Trigger Type:** Consent Initialization

**Advanced Settings:**
- **Tag firing priority:** 999 (highest)

---

## ✅ Step 4: Create GA4 Configuration Tag

**Tag Configuration:**
- **Tag Type:** Google Analytics: GA4 Configuration
- **Tag Name:** `GA4 - Configuration`
- **Measurement ID:** `{{GA4 Measurement ID}}`

**Configuration Settings:**
- Enable "Send a page view event when this configuration loads": ❌ UNCHECKED
  (We handle page views via dataLayer)

**Triggering:**
- **Trigger:** All Pages
- **Consent:** Requires Analytics Storage

---

## ✅ Step 5: Create GA4 Event Tags

### Tag 1: GA4 - Page View
- **Tag Type:** Google Analytics: GA4 Event
- **Configuration Tag:** `{{GA4 - Configuration}}`
- **Event Name:** `page_view`
- **Event Parameters:**
  - `page_title`: `{{Page Title}}`
  - `page_path`: `{{Page Path}}`
  - `page_location`: `{{Page URL}}`
- **Trigger:** Custom Event = `page_view`
- **Consent:** Requires Analytics Storage

### Tag 2: GA4 - View Item
- **Tag Type:** Google Analytics: GA4 Event
- **Configuration Tag:** `{{GA4 - Configuration}}`
- **Event Name:** `view_item`
- **Event Parameters:** (from dataLayer)
  - `items`: `{{DLV - items}}`
  - `value`: `{{DLV - value}}`
  - `currency`: `{{DLV - currency}}`
- **Trigger:** Custom Event = `view_content`
- **Consent:** Requires Analytics Storage

### Tag 3: GA4 - Begin Checkout
- **Tag Type:** Google Analytics: GA4 Event
- **Configuration Tag:** `{{GA4 - Configuration}}`
- **Event Name:** `begin_checkout`
- **Event Parameters:** (from dataLayer)
  - `items`: `{{DLV - items}}`
  - `value`: `{{DLV - value}}`
  - `currency`: `{{DLV - currency}}`
- **Trigger:** Custom Event = `begin_checkout`
- **Consent:** Requires Analytics Storage

### Tag 4: GA4 - Purchase
- **Tag Type:** Google Analytics: GA4 Event
- **Configuration Tag:** `{{GA4 - Configuration}}`
- **Event Name:** `purchase`
- **Event Parameters:** (from dataLayer)
  - `transaction_id`: `{{DLV - transaction_id}}`
  - `value`: `{{DLV - value}}`
  - `currency`: `{{DLV - currency}}`
  - `items`: `{{DLV - items}}`
- **Trigger:** Custom Event = `purchase`
- **Consent:** Requires Analytics Storage & Ad Storage

---

## ✅ Step 6: Create Meta Pixel Tags (Optional - Already Loaded Directly)

**Note:** Meta Pixel is already loaded directly in the code as a fallback. You can optionally manage it through GTM for centralized control.

### Tag 1: Meta Pixel - Base Code
- **Tag Type:** Custom HTML
- **Tag Name:** `Meta Pixel - Base Code`
- **HTML:**
```html
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '{{Meta Pixel ID}}');
</script>
```
- **Trigger:** All Pages
- **Consent:** Requires Ad Storage

### Tag 2: Meta Pixel - PageView
- **Tag Type:** Custom HTML
- **HTML:** `<script>fbq('track', 'PageView');</script>`
- **Trigger:** Custom Event = `page_view`
- **Consent:** Requires Ad Storage

### Tag 3: Meta Pixel - ViewContent
- **Tag Type:** Custom HTML
- **HTML:**
```html
<script>
fbq('track', 'ViewContent', {
  content_ids: [{{DLV - content_id}}],
  content_name: {{DLV - content_name}},
  value: {{DLV - value}},
  currency: {{DLV - currency}}
});
</script>
```
- **Trigger:** Custom Event = `view_content`
- **Consent:** Requires Ad Storage

### Tag 4: Meta Pixel - Purchase
- **Tag Type:** Custom HTML
- **HTML:**
```html
<script>
fbq('track', 'Purchase', {
  content_ids: [{{DLV - content_id}}],
  value: {{DLV - value}},
  currency: {{DLV - currency}}
});
</script>
```
- **Trigger:** Custom Event = `purchase`
- **Consent:** Requires Ad Storage

---

## ✅ Step 7: Create DataLayer Variables

Create these Data Layer Variables to read from dataLayer:

### DLV - event
- **Variable Type:** Data Layer Variable
- **Data Layer Variable Name:** `event`

### DLV - transaction_id
- **Variable Type:** Data Layer Variable
- **Data Layer Variable Name:** `transaction_id`

### DLV - value
- **Variable Type:** Data Layer Variable
- **Data Layer Variable Name:** `value`

### DLV - currency
- **Variable Type:** Data Layer Variable
- **Data Layer Variable Name:** `currency`

### DLV - content_id
- **Variable Type:** Data Layer Variable
- **Data Layer Variable Name:** `content_id`

### DLV - content_name
- **Variable Type:** Data Layer Variable
- **Data Layer Variable Name:** `content_name`

### DLV - items
- **Variable Type:** Data Layer Variable
- **Data Layer Variable Name:** `items`

---

## ✅ Step 8: Create Triggers

### Trigger 1: Page View Event
- **Trigger Type:** Custom Event
- **Event Name:** `page_view`
- **This trigger fires on:** All Custom Events

### Trigger 2: View Content Event
- **Trigger Type:** Custom Event
- **Event Name:** `view_content`
- **This trigger fires on:** All Custom Events

### Trigger 3: Begin Checkout Event
- **Trigger Type:** Custom Event
- **Event Name:** `begin_checkout`
- **This trigger fires on:** All Custom Events

### Trigger 4: Purchase Event
- **Trigger Type:** Custom Event
- **Event Name:** `purchase`
- **This trigger fires on:** All Custom Events

---

## ✅ Step 9: Test in Preview Mode

1. Click **Preview** button in GTM
2. Enter your site URL: `https://rasheqa.shop`
3. Click **Connect**
4. Navigate through your site
5. Verify tags fire correctly:
   - ✅ Consent Mode fires first
   - ✅ GA4 Configuration loads
   - ✅ Page view events fire
   - ✅ E-commerce events fire
   - ✅ No errors in console

---

## ✅ Step 10: Publish Container

1. Click **Submit** button
2. **Version Name:** `Analytics Implementation v2.0`
3. **Version Description:**
```
- Added GTM Consent Mode v2
- Configured GA4 e-commerce tracking
- Set up Meta Pixel events
- Added consent requirements to all tags
- Implemented proper event tracking
```
4. Click **Publish**

---

## ✅ Step 11: Verify in Production

### Check GA4
1. Go to GA4: https://analytics.google.com/
2. Reports → Real-time
3. Navigate your site
4. Verify events appear

### Check Meta
1. Go to Events Manager: https://business.facebook.com/events_manager
2. Select pixel: 1337899644802764
3. Test Events
4. Verify events appear

### Check Console
```javascript
// Open browser console
dataLayer

// Should see events like:
// {event: "page_view", ...}
// {event: "view_content", ...}
// {event: "purchase", ...}
```

---

## 🎯 Success Criteria

✅ **GTM is properly configured if:**
- [ ] Consent Mode fires before any tracking
- [ ] GA4 Configuration tag loads
- [ ] All e-commerce events fire
- [ ] Events appear in GA4 Real-time
- [ ] Events appear in Meta Events Manager
- [ ] No errors in browser console
- [ ] Purchase events have complete data
- [ ] Consent requirements are respected

---

## 📊 Expected Event Flow

```
1. Page Load
   ↓
2. Consent Mode Default (denied)
   ↓
3. User Accepts Cookies
   ↓
4. Consent Mode Update (granted)
   ↓
5. GTM Loads
   ↓
6. GA4 Configuration
   ↓
7. Page View Event
   ↓
8. User Actions (view_content, begin_checkout, etc.)
   ↓
9. Purchase Event
```

---

## 🐛 Troubleshooting

### Tags not firing?
- Check consent requirements
- Verify triggers are correct
- Check dataLayer for events
- Use GTM Preview mode

### Duplicate events?
- Ensure only one GTM container
- Check if pixels are loaded both directly and via GTM
- Review tag firing rules

### Missing data?
- Verify DataLayer variables are configured
- Check variable names match dataLayer keys
- Test in Preview mode

---

## 📞 Support Resources

- **GTM Help:** https://support.google.com/tagmanager
- **GA4 Help:** https://support.google.com/analytics
- **Consent Mode:** https://support.google.com/analytics/answer/9976101