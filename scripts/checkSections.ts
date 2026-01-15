import { prisma } from '@/lib/db';

async function main() {
  const sections = await prisma.section.findMany({ take: 5 });
  console.log('Sections:', sections.length);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(() => prisma.$disconnect());
