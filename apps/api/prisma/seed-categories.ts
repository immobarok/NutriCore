import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding Categories...');

  const categories = [
    { name: 'Gut Health', slug: 'gut-health', description: 'Products related to digestive health.' },
    { name: 'Cognitive Energy', slug: 'cognitive-energy', description: 'Mental focus and energy.' },
    { name: 'Nutrition', slug: 'nutrition', description: 'Vitamins and daily nutrition.' },
    { name: 'Recovery', slug: 'recovery', description: 'Post-workout and bodily recovery.' }
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    console.log(`✅ Category seeded: ${cat.name}`);
  }

  console.log('🎉 Category seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
