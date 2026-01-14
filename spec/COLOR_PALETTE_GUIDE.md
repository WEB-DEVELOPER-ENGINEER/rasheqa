# COLOR PALETTE GUIDE - رشيقة (RASHEQA)

## Brand Colors

### Primary Colors

#### 1. Mint Green (#7DD6A5)
**HEX:** #7DD6A5  
**RGB:** 125, 214, 165  
**HSL:** 150°, 56%, 66%  
**CMYK:** 42%, 0%, 23%, 16%

**Character:**
- Fresh and vibrant
- Healthy and natural
- Energetic and motivating
- Approachable and friendly

**Usage:**
- Primary call-to-action buttons
- Success messages and confirmations
- Product highlights and features
- Icons and interactive elements
- WhatsApp message accents
- Progress indicators
- Achievement badges

**Psychology:**
Mint green evokes feelings of:
- Health and wellness
- Fresh starts and transformation
- Growth and progress
- Safety and reassurance
- Natural and organic approach

**Best Practices:**
- ✅ Use for "Buy Now" buttons
- ✅ Success notifications (payment confirmed)
- ✅ Positive testimonials and reviews
- ✅ Product badges ("New", "Popular")
- ✅ Step completion indicators
- ❌ Avoid for error messages
- ❌ Don't use for text (low contrast on white)

---

#### 2. Ocean Blue (#286CAF)
**HEX:** #286CAF  
**RGB:** 40, 108, 175  
**HSL:** 210°, 63%, 42%  
**CMYK:** 77%, 38%, 0%, 31%

**Character:**
- Professional and trustworthy
- Calm and stable
- Confident and reliable
- Authoritative without being cold

**Usage:**
- Headers and navigation
- Trust badges and security elements
- Information sections
- Secondary CTAs ("Learn More")
- Footer and structural elements
- Admin dashboard primary color
- Professional content sections

**Psychology:**
Ocean blue conveys:
- Trust and credibility
- Professionalism and expertise
- Security and protection
- Stability and reliability
- Knowledge and wisdom

**Best Practices:**
- ✅ Use for headers and titles
- ✅ Trust indicators ("Secure Payment")
- ✅ Professional credentials
- ✅ Navigation and structure
- ✅ Links and interactive text
- ❌ Avoid overuse (can feel cold)
- ❌ Balance with warm Mint Green

---

### Color Combinations

#### Primary Combination: 60-40 Rule
- **60%**: Ocean Blue (#286CAF) - Structure, headers, large sections
- **40%**: Mint Green (#7DD6A5) - Accents, CTAs, highlights
- **Result**: Professional with energetic accents

#### Gradient Combinations

**1. Hero Gradient (Left to Right)**
```css
background: linear-gradient(90deg, #286CAF 0%, #7DD6A5 100%);
```
- Use for: Hero sections, premium cards, special offers

**2. Reverse Gradient (Right to Left)**
```css
background: linear-gradient(90deg, #7DD6A5 0%, #286CAF 100%);
```
- Use for: Alternative sections, testimonials

**3. Radial Gradient (Center Focus)**
```css
background: radial-gradient(circle, #7DD6A5 0%, #286CAF 100%);
```
- Use for: Spotlight elements, featured products

**4. Subtle Background Gradient**
```css
background: linear-gradient(135deg, #F0F9F5 0%, #E8F3F8 100%);
/* 10% opacity tints of primary colors */
```
- Use for: Section backgrounds, subtle differentiation

---

### Secondary Colors

#### Warm Coral (#FB923C)
**RGB:** 251, 146, 60  
**Usage:**
- Limited-time offers
- Urgency indicators
- Sale badges
- Important notifications
- Countdown timers

**When to Use:**
- ✅ "Only 3 left!" messages
- ✅ "50% OFF" badges
- ✅ Flash sale announcements
- ❌ Don't overuse (dilutes urgency)

---

#### Soft Pink (#FCA5A5)
**RGB:** 252, 165, 165  
**Usage:**
- Background tints
- Soft highlights
- Feminine health content
- Testimonial backgrounds
- Decorative elements

---

### Neutral Colors

#### Dark Text (#1F2937)
**RGB:** 31, 41, 55  
**Usage:** Primary text, body copy, headings

#### Medium Gray (#6B7280)
**RGB:** 107, 114, 128  
**Usage:** Secondary text, captions, metadata

#### Light Gray (#F3F4F6)
**RGB:** 243, 244, 246  
**Usage:** Backgrounds, borders, dividers

#### White (#FFFFFF)
**RGB:** 255, 255, 255  
**Usage:** Page backgrounds, cards, clean space

---

### Semantic Colors

#### Success: #7DD6A5 (Mint Green)
- Payment confirmed
- Download link sent
- Order completed
- Verification successful

#### Warning: #F59E0B (Amber)
- Payment pending
- Device warning
- Awaiting confirmation
- Temporary status

#### Error: #EF4444 (Red)
- Payment failed
- Access denied
- Device mismatch
- Invalid input

#### Info: #286CAF (Ocean Blue)
- General information
- Tips and guidance
- Processing status
- Neutral notifications

---

## Color Usage by Context

### Landing Page
```
Hero Section:
- Background: Gradient (#286CAF to #7DD6A5)
- Heading: White
- CTA Button: Mint Green (#7DD6A5) with white text

Features Section:
- Background: White
- Feature Cards: Light gray border, hover → Ocean Blue border
- Icons: Mint Green (#7DD6A5)

Trust Badges:
- Icons: Ocean Blue (#286CAF)
- Background: Light gray (#F3F4F6)

CTA Section:
- Background: Ocean Blue (#286CAF)
- Button: Mint Green (#7DD6A5)
```

### Product Page
```
Product Image:
- Border: Light gray, hover → Mint Green

Price:
- Primary: Ocean Blue (#286CAF), bold
- Original (strikethrough): Medium gray

Add to Cart Button:
- Background: Mint Green (#7DD6A5)
- Text: White
- Hover: Darken 10%

Benefits List:
- Checkmarks: Mint Green (#7DD6A5)
- Text: Dark text (#1F2937)
```

### Checkout Page
```
Progress Indicator:
- Completed: Mint Green (#7DD6A5)
- Current: Ocean Blue (#286CAF)
- Upcoming: Light gray (#F3F4F6)

Security Badges:
- Icons: Ocean Blue (#286CAF)
- Background: Light tint of Ocean Blue (5% opacity)

Payment Button:
- Background: Mint Green (#7DD6A5)
- Text: White
- Border: Darker Mint Green (#5FC994)
```

### Admin Dashboard
```
Sidebar:
- Background: Ocean Blue (#286CAF)
- Active item: Mint Green (#7DD6A5)
- Text: White

Stats Cards:
- Border: Light gray
- Icon background: Mint Green tint (10% opacity)
- Icon: Mint Green (#7DD6A5)

Action Buttons:
- Primary: Mint Green (#7DD6A5)
- Secondary: Ocean Blue (#286CAF)
- Danger: Red (#EF4444)
```

### WhatsApp Messages
```
Emoji Colors:
- ✅ Success: Mint Green context
- 🔒 Security: Ocean Blue context
- ⚠️ Warning: Amber/Orange
- 💚 Heart: Use Mint Green when describing brand

Message Structure:
Use Mint Green and Ocean Blue in emojis/icons where appropriate
```

---

## Accessibility Standards

### Color Contrast Ratios

**Mint Green (#7DD6A5):**
- On white background: **2.3:1** ❌ (Fails WCAG AA for text)
- **Solution:** Only use for buttons, icons, and large text (18pt+)
- For small text, use darker shade: #4AAF7F (4.5:1 ✅)

**Ocean Blue (#286CAF):**
- On white background: **5.1:1** ✅ (Passes WCAG AA for normal text)
- Safe for all text sizes
- Excellent for links and body text

**White on Mint Green:**
- **2.3:1** ❌ (Fails for small text)
- **Solution:** Add dark text shadow or use for large buttons only

**White on Ocean Blue:**
- **5.1:1** ✅ (Passes WCAG AA)
- Safe for all button text and headers

### Accessible Color Pairings

**For Text:**
- ✅ Ocean Blue (#286CAF) on White
- ✅ White on Ocean Blue (#286CAF)
- ✅ Dark Text (#1F2937) on White
- ✅ White on Dark (#1F2937)
- ❌ Mint Green (#7DD6A5) on White (small text)
- ✅ Mint Green (#7DD6A5) on White (large text 18pt+)

**For Buttons:**
- ✅ White text on Mint Green (#7DD6A5) - 18pt+ font
- ✅ White text on Ocean Blue (#286CAF) - Any size
- ✅ Dark text (#1F2937) on Light backgrounds

---

## CSS Variables

### Tailwind Config
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        'brand-mint': {
          50: '#F0FDF7',
          100: '#DCFCE7',
          200: '#B8F5D3',
          300: '#7DD6A5', // Primary Mint Green
          400: '#5FC994',
          500: '#41BC83',
          600: '#2A9D68',
          700: '#1E7E52',
          800: '#166042',
          900: '#124F37',
        },
        'brand-blue': {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#286CAF', // Primary Ocean Blue
          600: '#1F5899',
          700: '#1A4780',
          800: '#163A6A',
          900: '#132F58',
        },
        // Semantic
        'success': '#7DD6A5',
        'warning': '#F59E0B',
        'error': '#EF4444',
        'info': '#286CAF',
      },
    },
  },
}
```

### CSS Custom Properties
```css
:root {
  /* Primary Colors */
  --color-brand-mint: #7DD6A5;
  --color-brand-blue: #286CAF;
  
  /* RGB Values (for opacity) */
  --color-brand-mint-rgb: 125, 214, 165;
  --color-brand-blue-rgb: 40, 108, 175;
  
  /* Secondary Colors */
  --color-coral: #FB923C;
  --color-pink: #FCA5A5;
  
  /* Neutral Colors */
  --color-text-dark: #1F2937;
  --color-text-medium: #6B7280;
  --color-text-light: #9CA3AF;
  --color-background: #FFFFFF;
  --color-background-gray: #F3F4F6;
  
  /* Semantic Colors */
  --color-success: var(--color-brand-mint);
  --color-warning: #F59E0B;
  --color-error: #EF4444;
  --color-info: var(--color-brand-blue);
  
  /* Gradients */
  --gradient-primary: linear-gradient(90deg, var(--color-brand-blue) 0%, var(--color-brand-mint) 100%);
  --gradient-reverse: linear-gradient(90deg, var(--color-brand-mint) 0%, var(--color-brand-blue) 100%);
  --gradient-radial: radial-gradient(circle, var(--color-brand-mint) 0%, var(--color-brand-blue) 100%);
}
```

### Usage Examples
```css
/* Button Styles */
.btn-primary {
  background-color: var(--color-brand-mint);
  color: white;
  border: 2px solid var(--color-brand-mint);
}

.btn-primary:hover {
  background-color: #5FC994; /* Darker mint */
  border-color: #5FC994;
}

.btn-secondary {
  background-color: var(--color-brand-blue);
  color: white;
  border: 2px solid var(--color-brand-blue);
}

/* Gradient Hero */
.hero-gradient {
  background: var(--gradient-primary);
}

/* Semi-transparent overlay */
.overlay-mint {
  background-color: rgba(var(--color-brand-mint-rgb), 0.1);
}

.overlay-blue {
  background-color: rgba(var(--color-brand-blue-rgb), 0.1);
}
```

---

## Color Palettes for Different Moods

### Energetic & Fresh
- **Primary:** Mint Green (70%)
- **Accent:** Ocean Blue (30%)
- **Use for:** Product launches, summer campaigns, quick wins

### Professional & Trustworthy
- **Primary:** Ocean Blue (70%)
- **Accent:** Mint Green (30%)
- **Use for:** About page, credentials, security features

### Balanced & Harmonious
- **Primary:** Ocean Blue (50%)
- **Accent:** Mint Green (50%)
- **Use for:** Homepage, general content, blog

### Urgent & Action-Oriented
- **Primary:** Mint Green (60%)
- **Accent:** Warm Coral (20%)
- **Supporting:** Ocean Blue (20%)
- **Use for:** Sales, limited offers, urgency campaigns

---

## Print Colors (CMYK)

### Mint Green (#7DD6A5)
**CMYK:** C:42% M:0% Y:23% K:16%

### Ocean Blue (#286CAF)
**CMYK:** C:77% M:38% Y:0% K:31%

### Pantone Closest Matches
- **Mint Green:** Pantone 344 C (approximate)
- **Ocean Blue:** Pantone 2945 C (approximate)

**Note:** Always provide RGB/HEX values to printers and request proof before final print.

---

## Color Psychology for Arabic Market

### Mint Green in Egyptian Culture
- ✅ Associated with nature, paradise, renewal
- ✅ Positive connotations with health and freshness
- ✅ Modern and contemporary feel
- ✅ Gender-neutral appeal

### Ocean Blue in Egyptian Culture
- ✅ Trust and stability (like the Mediterranean)
- ✅ Professional and serious (business contexts)
- ✅ Calming and reliable
- ✅ Technology and innovation

### Cultural Considerations
- Avoid pure green (religious associations if too saturated)
- Our mint green is perfect - fresh without being religious
- Blue is universally trusted in MENA region
- Together they create modern, health-focused brand

---

## Testing Checklist

### Before Launch:
- [ ] Test all colors on actual mobile devices (not just desktop)
- [ ] Verify contrast ratios with accessibility tools
- [ ] Check colors in both light and dark environments
- [ ] Print color swatches to see physical appearance
- [ ] Test gradient rendering across browsers
- [ ] Verify WhatsApp message colors display correctly
- [ ] Check color consistency across all brand touchpoints

### Color Accessibility Tools:
- WebAIM Contrast Checker
- Color Oracle (colorblind simulation)
- Chrome DevTools Accessibility
- Lighthouse Accessibility Audit

---

## Quick Reference

### When to Use Mint Green (#7DD6A5):
- Primary CTA buttons
- Success states
- Interactive elements
- Icons and badges
- Progress indicators
- Positive highlights

### When to Use Ocean Blue (#286CAF):
- Headers and titles
- Navigation elements
- Trust badges
- Information sections
- Secondary CTAs
- Structural elements

### When to Use Both (Gradient):
- Hero sections
- Premium features
- Special announcements
- Call-to-action banners
- Featured products

---

## Brand Color Dos and Don'ts

### ✅ DO:
- Use Mint Green for action-oriented elements
- Use Ocean Blue for trust-building sections
- Maintain 60-40 or 50-50 ratio
- Use gradients sparingly for impact
- Test contrast before finalizing designs
- Keep colors consistent across platforms

### ❌ DON'T:
- Use Mint Green for small body text
- Overuse gradients (looks dated)
- Mix primary colors with too many secondaries
- Use low contrast color combinations
- Change colors frequently (confuses brand)
- Use colors from old palette (#10B981, #0D9488)

---

## Update History

**Version 1.0** - January 14, 2026
- Initial color palette established
- Primary colors: Mint Green (#7DD6A5) and Ocean Blue (#286CAF)
- Updated from previous palette (green: #10B981, teal: #0D9488)
- Reason: Better balance between fresh/energetic and professional/trustworthy

---

**For Questions:**
Refer to BRAND_IDENTITY.md for complete brand guidelines.
