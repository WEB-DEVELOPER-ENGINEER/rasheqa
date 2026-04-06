import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function updateFunnelVisuals() {
  console.log('Updating existing funnels with new visual fields...');

  try {
    // Get all funnels
    const funnels = await prisma.productFunnel.findMany();

    console.log(`Found ${funnels.length} funnels to update`);

    for (const funnel of funnels) {
      // Update funnel with default values for new fields
      await prisma.productFunnel.update({
        where: { id: funnel.id },
        data: {
          visualsSubtitle: funnel.visualsSubtitle || null,
          visualsCtaText: funnel.visualsCtaText || 'احصل عليه الآن',
          visualsLayout: funnel.visualsLayout || 'masonry',
          visualsBgColor: funnel.visualsBgColor || 'bg-white',
          // Update visualItems structure if needed
          visualItems: funnel.visualItems
            ? (funnel.visualItems as any[]).map((item: any, index: number) => ({
                id: item.id || `item-${index}`,
                imageUrl: item.imageUrl || '',
                title: item.title || item.caption || '',
                caption: item.caption || '',
                order: item.order || index + 1,
                aspectRatio: item.aspectRatio || '4/3',
              }))
            : [],
        },
      });

      console.log(`✓ Updated funnel: ${funnel.slug}`);
    }

    console.log('\n✅ All funnels updated successfully!');
  } catch (error) {
    console.error('Error updating funnels:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

updateFunnelVisuals();
