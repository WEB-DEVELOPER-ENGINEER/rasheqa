/**
 * Migration Script: Fix Product Prices
 * 
 * This script fixes the price mismatch issue where prices were entered in EGP
 * but stored as if they were in piastres (without conversion).
 * 
 * The issue: Admin form asked for "piastres" but users entered EGP values.
 * The fix: Multiply all current prices by 100 to convert them to actual piastres.
 * 
 * IMPORTANT: Run this script ONLY ONCE after deploying the admin form fix.
 * Running it multiple times will multiply prices incorrectly.
 * 
 * Usage:
 *   npx tsx scripts/fix-product-prices.ts
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🔍 Checking products that need price conversion...\n');

  // Get all products
  const products = await prisma.product.findMany({
    select: {
      id: true,
      slug: true,
      nameAr: true,
      priceAmount: true,
      compareAtPrice: true,
    },
  });

  if (products.length === 0) {
    console.log('✅ No products found in database.');
    return;
  }

  console.log(`Found ${products.length} product(s):\n`);

  // Display current prices
  products.forEach((product, index) => {
    console.log(`${index + 1}. ${product.nameAr} (${product.slug})`);
    console.log(`   Current priceAmount: ${product.priceAmount} → Display: ${(product.priceAmount / 100).toFixed(2)} EGP`);
    if (product.compareAtPrice) {
      console.log(`   Current compareAtPrice: ${product.compareAtPrice} → Display: ${(product.compareAtPrice / 100).toFixed(2)} EGP`);
    }
    console.log('');
  });

  // Ask for confirmation
  console.log('⚠️  WARNING: This will multiply all prices by 100 to convert them to piastres.');
  console.log('⚠️  Only run this if prices are currently displaying incorrectly (too low).\n');
  
  // In a real scenario, you'd want to add a confirmation prompt here
  // For now, we'll add a safety check
  const shouldMigrate = process.argv.includes('--confirm');
  
  if (!shouldMigrate) {
    console.log('❌ Migration cancelled. To run the migration, use:');
    console.log('   npx tsx scripts/fix-product-prices.ts --confirm\n');
    return;
  }

  console.log('🔄 Starting migration...\n');

  // Update each product
  for (const product of products) {
    const newPriceAmount = product.priceAmount * 100;
    const newCompareAtPrice = product.compareAtPrice ? product.compareAtPrice * 100 : null;

    await prisma.product.update({
      where: { id: product.id },
      data: {
        priceAmount: newPriceAmount,
        compareAtPrice: newCompareAtPrice,
      },
    });

    console.log(`✅ Updated: ${product.nameAr}`);
    console.log(`   priceAmount: ${product.priceAmount} → ${newPriceAmount} (displays as ${(newPriceAmount / 100).toFixed(2)} EGP)`);
    if (product.compareAtPrice) {
      console.log(`   compareAtPrice: ${product.compareAtPrice} → ${newCompareAtPrice} (displays as ${(newCompareAtPrice! / 100).toFixed(2)} EGP)`);
    }
    console.log('');
  }

  console.log('✅ Migration completed successfully!\n');
  console.log('📝 Next steps:');
  console.log('   1. Check the admin dashboard to verify prices display correctly');
  console.log('   2. Check the home page to verify prices display correctly');
  console.log('   3. Test creating/editing products with the new form\n');
}

main()
  .catch((error) => {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
