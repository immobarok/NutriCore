import 'dotenv/config';
import * as dotenv from 'dotenv';
dotenv.config({ path: ['env.local', '.env'] });

import { PrismaPg } from '@prisma/adapter-pg';
import { DiscountType, OrderStatus, PaymentStatus, PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting full NutriCore database seed...');

  const SALT_ROUNDS = 10;
  const adminPasswordHash = await bcrypt.hash('Admin123!', SALT_ROUNDS);
  const userPasswordHash = await bcrypt.hash('Password123!', SALT_ROUNDS);

  // ── 1. Create Users ──────────────────────────────────────────
  console.log('👤 Creating users...');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@seed.com' },
    update: {
      password: adminPasswordHash,
      role: UserRole.ADMIN,
      isVerified: true,
    },
    create: {
      email: 'admin@seed.com',
      password: adminPasswordHash,
      firstName: 'Admin',
      lastName: 'Seed',
      role: UserRole.ADMIN,
      isVerified: true,
      verifiedAt: new Date(),
    },
  });

  const arif = await prisma.user.upsert({
    where: { email: 'arif@example.com' },
    update: { role: UserRole.ADMIN },
    create: {
      email: 'arif@example.com',
      password: adminPasswordHash,
      firstName: 'Arif',
      lastName: 'Rahman',
      role: UserRole.ADMIN,
      isVerified: true,
      verifiedAt: new Date(),
    },
  });

  const maya = await prisma.user.upsert({
    where: { email: 'maya@example.com' },
    update: {},
    create: {
      email: 'maya@example.com',
      password: userPasswordHash,
      firstName: 'Maya',
      lastName: 'Thompson',
      role: UserRole.USER,
      isVerified: true,
      verifiedAt: new Date(),
      addresses: {
        create: [
          {
            label: 'Home',
            street: '742 Evergreen Terrace',
            city: 'Springfield',
            state: 'OR',
            zip: '97477',
            country: 'US',
            isDefault: true,
          },
          {
            label: 'Work',
            street: '100 Silicon Ave, Suite 400',
            city: 'Portland',
            state: 'OR',
            zip: '97201',
            country: 'US',
            isDefault: false,
          },
        ],
      },
    },
  });

  const nora = await prisma.user.upsert({
    where: { email: 'nora@example.com' },
    update: {},
    create: {
      email: 'nora@example.com',
      password: userPasswordHash,
      firstName: 'Nora',
      lastName: 'Wilson',
      role: UserRole.USER,
      isVerified: true,
      verifiedAt: new Date(),
      addresses: {
        create: [
          {
            label: 'Home',
            street: '512 Ocean Drive',
            city: 'Santa Monica',
            state: 'CA',
            zip: '90401',
            country: 'US',
            isDefault: true,
          },
        ],
      },
    },
  });

  console.log(`✅ Users created: ${admin.email}, ${arif.email}, ${maya.email}, ${nora.email}`);

  // ── 2. Create Categories ────────────────────────────────────
  console.log('📦 Creating categories...');

  const catGut = await prisma.category.upsert({
    where: { slug: 'gut-health' },
    update: {},
    create: {
      name: 'Gut Health',
      slug: 'gut-health',
      description: 'Probiotic and synbiotic formulas designed for digestive, gut barrier, and whole-body health.',
      image: '/images/banner-1.png',
    },
  });

  const catNutrition = await prisma.category.upsert({
    where: { slug: 'nutrition' },
    update: {},
    create: {
      name: 'Nutrition',
      slug: 'nutrition',
      description: 'Precision multivitamins and essential daily micronutrient formulations.',
      image: '/images/banner-1.png',
    },
  });

  const catPediatric = await prisma.category.upsert({
    where: { slug: 'pediatric' },
    update: {},
    create: {
      name: 'Pediatric',
      slug: 'pediatric',
      description: 'Clinically studied synbiotic nutrition for children and teens.',
      image: '/images/banner-1.png',
    },
  });

  const catCognitive = await prisma.category.upsert({
    where: { slug: 'cognitive' },
    update: {},
    create: {
      name: 'Cognitive',
      slug: 'cognitive',
      description: 'Nootropic and adaptogenic formulas for focus and mental clarity.',
      image: '/images/banner-1.png',
    },
  });

  const catBundles = await prisma.category.upsert({
    where: { slug: 'bundles' },
    update: {},
    create: {
      name: 'Bundles',
      slug: 'bundles',
      description: 'Complete health protocols and bundled wellness systems.',
      image: '/images/banner-1.png',
    },
  });

  console.log('✅ Categories created');

  // ── 3. Create Products ──────────────────────────────────────
  console.log('💊 Creating products...');

  // DS-01 Daily Synbiotic
  const ds01 = await prisma.product.upsert({
    where: { slug: 'ds-01' },
    update: {},
    create: {
      slug: 'ds-01',
      title: 'DS-01® Daily Synbiotic',
      badge: 'BESTSELLER',
      shortDescription: '24-Strain Probiotic + Prebiotic formulated for gastrointestinal and whole-body health.',
      description: 'Formulated with 24 clinically and scientifically studied probiotic strains and non-fermenting prebiotic outer capsule to support digestive, gut barrier, heart, and skin health.',
      price: 49.99,
      compareAtPrice: 59.99,
      priceNote: 'per month',
      stock: 350,
      categoryId: catGut.id,
      thumbnailImage: '/images/banner-1.png',
      thumbnailVideo: '/videos/ds-01.webm',
      averageRating: 4.9,
      totalReviews: 12450,
      tags: ['Probiotic', 'Gut Health', 'Best Seller'],
      howToUse: 'Take 2 capsules daily on an empty stomach with a glass of water. Store in a cool, dry place away from direct sunlight.',
      isActive: true,
      images: {
        create: [
          { url: '/images/banner-1.png', alt: 'DS-01 Daily Synbiotic Bottle', order: 0 },
          { url: '/images/banner-1.png', alt: 'DS-01 Capsule Close Up', order: 1 },
          { url: '/images/banner-1.png', alt: 'DS-01 Packaging', order: 2 },
        ],
      },
      benefits: {
        create: [
          { title: 'Supports smooth, easy digestion & bloating relief', description: 'Clinically shown to ease gastrointestinal discomfort and promote healthy transit time.', icon: 'ShieldCheck' },
          { title: 'Reinforces gut barrier integrity and nutrient absorption', description: 'Maintains healthy tight junction proteins in the intestinal lining.', icon: 'Layers3' },
          { title: 'Promotes healthy skin and cardiovascular wellness', description: 'Supports systemic balance affecting skin clarity and heart health.', icon: 'Sparkles' },
          { title: 'Dermatological support for clear, radiant skin', description: 'Gut-skin axis support through targeted strain bio-actives.', icon: 'Activity' },
        ],
      },
      ingredients: {
        create: [
          { name: 'Digestive / Gut Immunity Probiotic Blend', description: '16 specific strains including Bifidobacterium and Lactobacillus designed for GI regularity and barrier health.', activationTimeline: 'Days 1-7' },
          { name: 'Dermatological Probiotic Blend', description: '5 clinically validated strains supporting cellular turnover and skin clarity.', activationTimeline: 'Days 14-30' },
          { name: 'Cardiovascular Probiotic Blend', description: 'Targeted strains promoting healthy cholesterol balance and vascular tone.', activationTimeline: 'Days 30-60' },
          { name: 'Microbiota-Accessible Prebiotic Outer Capsule', description: 'Concentrated polyphenolic complex derived from Indian pomegranate.', activationTimeline: 'Immediate release' },
        ],
      },
      timeBasedBenefits: {
        create: [
          { weekLabel: 'Week 1', title: 'Digestive Ease & Bloating Relief', description: 'Probiotic strains take residence, calming digestion and reducing bloating after meals.', order: 0 },
          { weekLabel: 'Week 2', title: 'Regularity & Smooth Transit', description: 'Reinforced gut transit time and consistent, comfortable daily elimination.', order: 1 },
          { weekLabel: 'Week 3', title: 'Gut Barrier Reinforcement', description: 'Strengthened intestinal mucosal lining supports nutrient uptake and vitality.', order: 2 },
          { weekLabel: 'Week 4+', title: 'Whole-Body Systemic Vitality', description: 'Enhanced skin radiance, sustained energy, and balanced immune response.', order: 3 },
        ],
      },
      additionalDescriptions: {
        create: [
          { icon: 'ShieldCheck', title: 'ViaCap® Technology', description: 'Patented 2-in-1 nested capsule protects live bacteria from harsh stomach acid for 100% survivability.' },
          { icon: 'Sparkles', title: '24 Studied Strains', description: '53.6 billion AFU of precision-studied human-derived strains.' },
          { icon: 'Leaf', title: 'Sustainable Refills', description: 'Reusable glass jar with monthly compostable refill pouches.' },
        ],
      },
    },
  });

  // Comparison Table for DS-01
  const ds01Comp = await prisma.productComparison.create({
    data: { productId: ds01.id },
  });

  const compSeed = await prisma.productComparisonCompetitor.create({
    data: { comparisonId: ds01Comp.id, name: 'NutriCore DS-01®', order: 0 },
  });
  const compStd = await prisma.productComparisonCompetitor.create({
    data: { comparisonId: ds01Comp.id, name: 'Standard Probiotics', order: 1 },
  });
  const compFood = await prisma.productComparisonCompetitor.create({
    data: { comparisonId: ds01Comp.id, name: 'Fermented Foods', order: 2 },
  });

  const feat1 = await prisma.productComparisonFeature.create({
    data: { comparisonId: ds01Comp.id, name: '100% Stomach Acid Survivability (ViaCap®)', order: 0 },
  });
  const feat2 = await prisma.productComparisonFeature.create({
    data: { comparisonId: ds01Comp.id, name: '24 Clinically Studied Human Strains', order: 1 },
  });
  const feat3 = await prisma.productComparisonFeature.create({
    data: { comparisonId: ds01Comp.id, name: 'Non-Fermenting Prebiotic Protection', order: 2 },
  });
  const feat4 = await prisma.productComparisonFeature.create({
    data: { comparisonId: ds01Comp.id, name: 'Whole-Body Health (Skin + Heart + Gut)', order: 3 },
  });

  await prisma.productComparisonValue.createMany({
    data: [
      { featureId: feat1.id, competitorId: compSeed.id, hasFeature: true },
      { featureId: feat1.id, competitorId: compStd.id, hasFeature: false },
      { featureId: feat1.id, competitorId: compFood.id, hasFeature: false },

      { featureId: feat2.id, competitorId: compSeed.id, hasFeature: true },
      { featureId: feat2.id, competitorId: compStd.id, hasFeature: false },
      { featureId: feat2.id, competitorId: compFood.id, hasFeature: false },

      { featureId: feat3.id, competitorId: compSeed.id, hasFeature: true },
      { featureId: feat3.id, competitorId: compStd.id, hasFeature: false },
      { featureId: feat3.id, competitorId: compFood.id, hasFeature: false },

      { featureId: feat4.id, competitorId: compSeed.id, hasFeature: true },
      { featureId: feat4.id, competitorId: compStd.id, hasFeature: false },
      { featureId: feat4.id, competitorId: compFood.id, hasFeature: false },
    ],
  });

  // DM-02 Daily Multivitamin
  const dm02 = await prisma.product.upsert({
    where: { slug: 'dm-02' },
    update: {},
    create: {
      slug: 'dm-02',
      title: 'DM-02™ Daily Multivitamin',
      badge: 'NEW',
      shortDescription: 'Cellular Energy & Immune Support with bioavailable micronutrients.',
      description: 'A comprehensive daily micronutrient formula featuring bioavailable vitamins, essential minerals, and antioxidant botanicals.',
      price: 54.99,
      compareAtPrice: 64.99,
      priceNote: 'per month',
      stock: 220,
      categoryId: catNutrition.id,
      thumbnailImage: '/images/banner-1.png',
      thumbnailVideo: '/videos/ds-01.webm',
      averageRating: 4.8,
      totalReviews: 3820,
      tags: ['Multivitamin', 'Energy', 'New'],
      isActive: true,
      benefits: {
        create: [
          { title: 'Enhances natural mitochondrial cellular energy', description: 'Active coenzyme B-complex for fatigue relief.', icon: 'Zap' },
          { title: 'Bioavailable active folate, B12, and vitamin D3', description: 'Methylated forms for maximum biological uptake.', icon: 'CheckCircle2' },
          { title: 'Supports daily immune system resilience', description: 'Chelated zinc, selenium, and elderberry bio-actives.', icon: 'ShieldCheck' },
        ],
      },
    },
  });

  // PDS-08 Pediatric Synbiotic
  const pds08 = await prisma.product.upsert({
    where: { slug: 'pds-08' },
    update: {},
    create: {
      slug: 'pds-08',
      title: 'PDS-08® Pediatric Synbiotic',
      badge: 'CLINICALLY STUDIED',
      shortDescription: 'Formulated for kids + teens (ages 3-17) with 9 probiotic strains and prebiotic fiber.',
      description: 'Pediatric-studied synbiotic containing 9 clinically documented probiotic strains with 6 grams of soluble fiber per serving to support digestive regularity and skin health in growing children.',
      price: 39.99,
      compareAtPrice: 45.00,
      priceNote: 'per month',
      stock: 180,
      categoryId: catPediatric.id,
      thumbnailImage: '/images/banner-1.png',
      thumbnailVideo: '/videos/ds-01.webm',
      averageRating: 4.9,
      totalReviews: 5110,
      tags: ['Pediatric', 'Gut Health', 'Kids'],
      isActive: true,
      benefits: {
        create: [
          { title: 'Supports daily bowel regularity without cramping', description: 'Gentle on pediatric digestive systems.', icon: 'Smile' },
          { title: 'Promotes respiratory and immune health', description: 'Clinically tested strains for school-age vitality.', icon: 'ShieldCheck' },
        ],
      },
    },
  });

  // VS-01 Vaginal Synbiotic
  const vs01 = await prisma.product.upsert({
    where: { slug: 'vs-01' },
    update: {},
    create: {
      slug: 'vs-01',
      title: 'VS-01™ Vaginal Synbiotic',
      badge: 'POPULAR',
      shortDescription: 'Formulated with 3 clinically studied lactobacilli strains to support a healthy vaginal microbiome.',
      description: 'Targeted synbiotic formula designed specifically for female vaginal microbiome balance, pH optimization, and urogenital comfort.',
      price: 44.99,
      compareAtPrice: 52.00,
      priceNote: 'per month',
      stock: 195,
      categoryId: catGut.id,
      thumbnailImage: '/images/banner-1.png',
      thumbnailVideo: '/videos/ds-01.webm',
      averageRating: 4.9,
      totalReviews: 4290,
      tags: ["Women's Health", 'Synbiotic'],
      isActive: true,
      benefits: {
        create: [
          { title: 'Optimizes healthy vaginal pH and microflora balance', description: 'Prevents dysbiosis and supports lactobacilli dominance.', icon: 'Heart' },
          { title: 'Reduces occasional odor and discomfort', description: 'Clinically validated lactobacilli strain combination.', icon: 'Sparkles' },
        ],
      },
    },
  });

  // Gut Reset Bundle
  const gutReset = await prisma.product.upsert({
    where: { slug: 'gut-reset' },
    update: {},
    create: {
      slug: 'gut-reset',
      title: 'NutriCore Daily Gut Reset',
      badge: 'BUNDLE',
      shortDescription: 'Complete 30-day gut health reset bundle combining synbiotics and targeted botanical extracts.',
      description: 'Our complete gut protocol combining DS-01® Synbiotic with digestive enzymes and soothing gut mucosa botanicals for rapid relief.',
      price: 59.99,
      compareAtPrice: 75.00,
      priceNote: 'one-time',
      stock: 90,
      categoryId: catBundles.id,
      thumbnailImage: '/images/banner-1.png',
      thumbnailVideo: '/videos/ds-01.webm',
      averageRating: 4.8,
      totalReviews: 2150,
      tags: ['Bundle', 'Gut Health', 'Reset'],
      isActive: true,
    },
  });

  // Cognitive Flow
  const cognitiveFlow = await prisma.product.upsert({
    where: { slug: 'cognitive-flow' },
    update: {},
    create: {
      slug: 'cognitive-flow',
      title: 'NutriCore Cognitive Flow',
      badge: 'NEW',
      shortDescription: 'Nootropic supplement formulated for focus, mental clarity, and stress management.',
      description: 'Scientifically formulated with adaptogens, mushroom extracts, and L-theanine to sharpen focus and support calm concentration.',
      price: 49.99,
      compareAtPrice: 59.99,
      priceNote: 'per month',
      stock: 140,
      categoryId: catCognitive.id,
      thumbnailImage: '/images/banner-1.png',
      thumbnailVideo: '/videos/ds-01.webm',
      averageRating: 4.7,
      totalReviews: 1840,
      tags: ['Cognitive', 'Focus', 'Energy'],
      isActive: true,
    },
  });

  console.log('✅ Products seeded with rich content blocks and comparison matrices');

  // ── 4. Create Reviews ───────────────────────────────────────
  console.log('⭐ Creating reviews...');

  const reviewsData = [
    {
      productId: ds01.id,
      rating: 5,
      title: 'Remarkable difference in digestion',
      authorName: 'Kathy',
      country: 'US',
      isVerified: true,
      helpfulCount: 42,
      content: "Although I feel 'lighter' in my belly since beginning the supplement, my husband has a much more noticeable improvement. He usually has to 'run' to the bathroom, but that seems to have lessened a great deal.",
    },
    {
      productId: ds01.id,
      rating: 5,
      title: 'Bloating gone in days',
      authorName: 'Si',
      country: 'US',
      isVerified: true,
      helpfulCount: 28,
      content: 'I felt amazing after one dose. My bloating was gone and my energy returned quickly.',
    },
    {
      productId: ds01.id,
      rating: 5,
      title: 'My favorite probiotic for my whole family!',
      authorName: 'Aly',
      country: 'US',
      isVerified: true,
      helpfulCount: 19,
      content: 'My favorite probiotic for my whole family!! High quality, zero stomach irritation, and top shelf scientific backing.',
    },
    {
      productId: ds01.id,
      rating: 5,
      title: 'Transformed my wellness routine',
      authorName: 'Marisa M.',
      country: 'US',
      isVerified: true,
      helpfulCount: 35,
      content: "I absolutely LOVE NutriCore products and have been a loyal customer for a few years now. The synbiotic has truly changed my body to feel at its most optimal state!",
    },
    {
      productId: ds01.id,
      rating: 5,
      title: 'Life changing relief for IBS symptoms',
      authorName: 'Brendan R.',
      country: 'US',
      isVerified: true,
      helpfulCount: 64,
      content: "I've been taking DS-01 for IBS for about 4 years now, and I genuinely could not do without it. When I started taking it I remember thinking 'wow is this what feeling normal is like'.",
    },
    {
      productId: dm02.id,
      rating: 5,
      title: 'Clean energy without crash',
      authorName: 'Maya Thompson',
      country: 'US',
      isVerified: true,
      helpfulCount: 15,
      content: 'Clean energy without crash. I take it every morning with breakfast and feel sharp throughout the day.',
    },
    {
      productId: vs01.id,
      rating: 5,
      title: 'Gentle and consistent balance',
      authorName: 'Nora Wilson',
      country: 'US',
      isVerified: true,
      helpfulCount: 12,
      content: 'Gentle and consistent. Noticeable improvement in daily comfort and natural balance.',
    },
  ];

  for (const rev of reviewsData) {
    await prisma.review.create({
      data: rev,
    });
  }

  console.log('✅ Reviews seeded');

  // ── 5. Create Promo Codes & Offers ──────────────────────────
  console.log('🏷️ Creating promo codes and marketing campaigns...');

  const now = new Date();
  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1);

  const promoFocus = await prisma.promoCode.upsert({
    where: { code: 'FOCUS20' },
    update: {},
    create: {
      code: 'FOCUS20',
      description: '20% off your entire routine',
      discountType: DiscountType.PERCENTAGE,
      discountValue: 20,
      minOrderAmount: 40,
      maxUses: 500,
      usedCount: 142,
      startDate: new Date('2026-01-01'),
      endDate: nextMonth,
      isActive: true,
    },
  });

  await prisma.promoCode.upsert({
    where: { code: 'WELCOME10' },
    update: {},
    create: {
      code: 'WELCOME10',
      description: '10% off for first-time subscribers',
      discountType: DiscountType.PERCENTAGE,
      discountValue: 10,
      minOrderAmount: 30,
      maxUses: 1000,
      usedCount: 88,
      startDate: new Date('2026-01-01'),
      endDate: nextMonth,
      isActive: true,
    },
  });

  const offerSummer = await prisma.offer.create({
    data: {
      title: 'Summer Sale',
      description: '20% off all synbiotic subscriptions',
      discountType: DiscountType.PERCENTAGE,
      discountValue: 20,
      startDate: new Date('2026-01-01'),
      endDate: nextMonth,
      isActive: true,
      products: {
        create: [
          { productId: ds01.id },
          { productId: dm02.id },
          { productId: vs01.id },
        ],
      },
    },
  });

  console.log('✅ Promo codes and offers seeded');

  // ── 6. Create Sample Orders & Payments ──────────────────────
  console.log('🛒 Creating sample orders & payments...');

  const sampleAddress = {
    name: 'Maya Thompson',
    street: '742 Evergreen Terrace',
    city: 'Springfield',
    state: 'OR',
    zip: '97477',
    country: 'US',
  };

  const ord1 = await prisma.order.upsert({
    where: { orderNumber: 'ORD-2026-1048' },
    update: {},
    create: {
      orderNumber: 'ORD-2026-1048',
      userId: maya.id,
      status: OrderStatus.PROCESSING,
      shippingAddress: sampleAddress,
      billingAddress: sampleAddress,
      subtotal: 184.00,
      discount: 0,
      shipping: 0,
      tax: 0,
      total: 184.00,
      fulfillmentNote: 'Standard express dispatch',
      items: {
        create: [
          {
            productId: ds01.id,
            quantity: 2,
            unitPrice: 49.99,
            totalPrice: 99.98,
            delivery: 'Monthly subscription',
          },
          {
            productId: dm02.id,
            quantity: 1,
            unitPrice: 54.99,
            totalPrice: 54.99,
            delivery: 'Monthly subscription',
          },
        ],
      },
      payment: {
        create: {
          amount: 184.00,
          status: PaymentStatus.COMPLETED,
          provider: 'Stripe',
          transactionId: 'txn_92834',
          paidAt: new Date(),
        },
      },
    },
  });

  const ord2 = await prisma.order.upsert({
    where: { orderNumber: 'ORD-2026-1047' },
    update: {},
    create: {
      orderNumber: 'ORD-2026-1047',
      guestEmail: 'leo@example.com',
      guestName: 'Leo Vance',
      status: OrderStatus.PENDING,
      shippingAddress: {
        name: 'Leo Vance',
        street: '124 Pine Street',
        city: 'Seattle',
        state: 'WA',
        zip: '98101',
        country: 'US',
      },
      billingAddress: {
        name: 'Leo Vance',
        street: '124 Pine Street',
        city: 'Seattle',
        state: 'WA',
        zip: '98101',
        country: 'US',
      },
      subtotal: 92.00,
      discount: 0,
      shipping: 0,
      tax: 0,
      total: 92.00,
      items: {
        create: [
          {
            productId: vs01.id,
            quantity: 2,
            unitPrice: 44.99,
            totalPrice: 89.98,
            delivery: 'Monthly subscription',
          },
        ],
      },
      payment: {
        create: {
          amount: 92.00,
          status: PaymentStatus.PENDING,
          provider: 'PayPal',
          transactionId: 'Pending capture',
        },
      },
    },
  });

  const ord3 = await prisma.order.upsert({
    where: { orderNumber: 'ORD-2026-1041' },
    update: {},
    create: {
      orderNumber: 'ORD-2026-1041',
      userId: nora.id,
      status: OrderStatus.DELIVERED,
      shippingAddress: sampleAddress,
      billingAddress: sampleAddress,
      subtotal: 64.00,
      discount: 0,
      shipping: 0,
      tax: 0,
      total: 64.00,
      trackingNumber: 'TRK-USPS-8291481',
      fulfillmentNote: 'Delivered to front porch',
      items: {
        create: [
          {
            productId: ds01.id,
            quantity: 1,
            unitPrice: 49.99,
            totalPrice: 49.99,
            delivery: 'Monthly subscription',
          },
        ],
      },
      payment: {
        create: {
          amount: 64.00,
          status: PaymentStatus.COMPLETED,
          provider: 'Stripe',
          transactionId: 'txn_92812',
          paidAt: new Date('2026-02-10'),
        },
      },
    },
  });

  console.log('✅ Orders and payments seeded');

  console.log('\n🎉 NutriCore Database Seed Completed Successfully!');
  console.log('──────────────────────────────────────────────────');
  console.log('🔐 Admin Login:');
  console.log('   Email:    admin@seed.com');
  console.log('   Password: Admin123!');
  console.log('──────────────────────────────────────────────────');
  console.log('👤 Customer Login:');
  console.log('   Email:    maya@example.com');
  console.log('   Password: Password123!');
  console.log('──────────────────────────────────────────────────');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });