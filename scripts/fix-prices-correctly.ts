/**
 * Fix Product Prices - Correct Values
 * 
 * This script sets the correct prices for all products.
 * Prices are stored in piastres (1 EGP = 100 piastres).
 * 
 * Usage:
 *   npx tsx scripts/fix-prices-correctly.ts
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Correct prices in EGP
const correctPrices = {
  'hemyet-al-taware': {
    nameAr: 'حمية الطوارئ',
    priceEGP: 400,
    compareAtPriceEGP: 700,
  },
  'al-hemya-al-maiya': {
    nameAr: 'الحمية المائية',
    priceEGP: 650,
    compareAtPriceEGP: 900,
  },
  'takmeem-bila-takmeem': {
    nameAr: 'تكميم بلا تكميم',
    priceEGP: 1000,
    compareAtPriceEGP: 1400,
  },
  'kutayeb-al-qurunful': {
    nameAr: 'كتيب القرنفل للتنحيف',
    priceEGP: 500,
    compareAtPriceEGP: 800,
  },
  'al-hemya-al-solokiya': {
    nameAr: 'الحمية السلوكية',
    priceEGP: 1000,
    compareAtPriceEGP: 1500,
  },
};

async function main() {
  console.log('🔧 Fixing product prices to correct values...\n');

  for (const [slug, data] of Object.entries(correctPrices)) {
    const priceInPiastres = data.priceEGP * 100;
    const compareAtPriceInPiastres = data.compareAtPriceEGP * 100;

    console.log(`📦 ${data.nameAr} (${slug})`);
    console.log(`   Setting price: ${data.priceEGP} EGP (${priceInPiastres} piastres)`);
    console.log(`   Setting compare price: ${data.compareAtPriceEGP} EGP (${compareAtPriceInPiastres} piastres)`);

    try {
      await prisma.product.update({
        where: { slug },
        data: {
          priceAmount: priceInPiastres,
          compareAtPrice: compareAtPriceInPiastres,
        },
      });
      console.log(`   ✅ Updated successfully\n`);
    } catch (error) {
      console.error(`   ❌ Failed to update: ${error}\n`);
    }
  }

  console.log('✅ All prices fixed!\n');
  console.log('📝 Verification:');
  console.log('   1. Visit your website home page');
  console.log('   2. Check that prices display correctly');
  console.log('   3. Go to admin dashboard and verify prices show in EGP');
  console.log('   4. Try editing a product to confirm the form works\n');
}

main()
  .catch((error) => {
    console.error('❌ Error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
