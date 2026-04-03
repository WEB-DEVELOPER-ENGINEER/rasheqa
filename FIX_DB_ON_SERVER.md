# Fix Database on VPS Server

## Option 1: Quick Fix - Update Existing Prices

If you want to keep existing orders and just fix the prices:

```bash
# SSH into server
ssh root@srv1200574
cd /var/www/rasheqa

# Pull latest code
git pull origin main

# Install dependencies (if needed)
npm install

# Run the conversion script to convert piastres to EGP
npx tsx scripts/convert-prices-to-egp.ts

# Then set correct prices
npx tsx scripts/set-correct-prices.ts

# Restart application
pm2 restart rasheqa
```

---

## Option 2: Fresh Start - Drop and Recreate Database

If you want to start fresh with clean data:

```bash
# SSH into server
ssh root@srv1200574
cd /var/www/rasheqa

# Pull latest code
git pull origin main
npm install

# IMPORTANT: Stop the application first to release database connections
pm2 stop rasheqa

# Backup current database (optional but recommended)
pg_dump -U rasheqa_user rasheqa > backup_$(date +%Y%m%d_%H%M%S).sql

# Drop and recreate database
psql -U postgres << EOF
DROP DATABASE IF EXISTS rasheqa;
CREATE DATABASE rasheqa OWNER rasheqa_user;
EOF

# Apply schema
npx prisma db push

# Seed database with correct prices
npx tsx scripts/seed.ts

# Restart application
pm2 restart rasheqa
```

---

## Option 3: SQL Direct Fix (Fastest)

If scripts don't work, use SQL directly:

```bash
ssh root@srv1200574
cd /var/www/rasheqa

# Connect to the rasheqa database directly
psql -U rasheqa_user -d rasheqa
```

Now you're in the PostgreSQL prompt. Run these SQL commands:

```sql
-- Convert existing prices from piastres to EGP (divide by 100)
UPDATE products SET 
  price_amount = price_amount / 100,
  compare_at_price = CASE WHEN compare_at_price IS NOT NULL THEN compare_at_price / 100 ELSE NULL END
WHERE price_amount > 1000;

UPDATE orders SET 
  total = total / 100,
  subtotal = subtotal / 100,
  discount = discount / 100
WHERE total > 1000;

-- Set correct prices for products
UPDATE products SET price_amount = 500, compare_at_price = 800 WHERE name_ar = 'كتيب القرنفل للتنحيف';
UPDATE products SET price_amount = 1000, compare_at_price = 1500 WHERE name_ar = 'الحمية السلوكية';
UPDATE products SET price_amount = 1000, compare_at_price = 1400 WHERE name_ar = 'تكميم بلا تكميم';
UPDATE products SET price_amount = 400, compare_at_price = 700 WHERE name_ar = 'حمية الطوارئ';
UPDATE products SET price_amount = 650, compare_at_price = 900 WHERE name_ar = 'الحمية المائية';

-- Verify the changes
SELECT name_ar, price_amount, compare_at_price FROM products WHERE is_active = true;
```

Exit psql with `\q`, then:

```bash
# Restart application
pm2 restart rasheqa
```

---

## Verify Everything Works

After fixing, test:

1. Visit: https://rasheqa.shop
2. Check product prices on homepage
3. Click on a product - verify price shows correctly
4. Go to checkout - verify price shows correctly
5. Check payment instructions page

Prices should show as whole numbers without decimals:
- ✅ "500 جنيه" 
- ❌ "٥٠٠٫٠٠ جنيه"

---

## What Changed in the System

The price system now works like this:

### Database Storage
- Prices stored in **EGP directly** (not piastres)
- Example: 500 (means 500 EGP)

### Display
- No conversion needed
- Shows as: "500 جنيه"

### Admin Panel
- Enter prices in EGP: **500**
- Saves as: **500**
- No multiplication by 100

---

## Troubleshooting

### If prices still show as 0:
```bash
# Check database values
psql -U rasheqa_user -d rasheqa -c "SELECT name_ar, price_amount FROM products LIMIT 5;"
```

### If prices show huge numbers (like 50000):
```bash
# They're still in piastres, convert them:
npx tsx scripts/convert-prices-to-egp.ts
```

### If application won't start:
```bash
# Check logs
pm2 logs rasheqa --lines 50

# Restart
pm2 restart rasheqa
```

---

## Recommended: Option 2 (Fresh Start)

For cleanest result, I recommend **Option 2** - drop and recreate the database. This ensures:
- ✅ Clean schema
- ✅ Correct prices from the start
- ✅ No conversion issues
- ✅ Fresh admin user

The seed script now has correct prices in EGP format.
