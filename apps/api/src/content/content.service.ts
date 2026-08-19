import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContentService {
  constructor(private readonly prisma: PrismaService) {}

  async getBlocksSummary() {
    const [
      benefitsCount,
      ingredientsCount,
      timeBenefitsCount,
      comparisonCount,
      additionalDescriptionsCount,
      comparisonValuesCount,
    ] = await Promise.all([
      this.prisma.productBenefit.count(),
      this.prisma.ingredient.count(),
      this.prisma.timeBasedBenefit.count(),
      this.prisma.productComparison.count(),
      this.prisma.additionalDescription.count(),
      this.prisma.productComparisonValue.count(),
    ]);

    const blocks = [
      {
        title: 'Benefits',
        model: 'ProductBenefit',
        count: `${benefitsCount} blocks`,
        detail: 'Icon + text',
        total: benefitsCount,
      },
      {
        title: 'Ingredients',
        model: 'Ingredient',
        count: `${ingredientsCount} blocks`,
        detail: 'Molecule + timeline',
        total: ingredientsCount,
      },
      {
        title: 'Time benefits',
        model: 'TimeBasedBenefit',
        count: `${timeBenefitsCount} blocks`,
        detail: 'Sortable',
        total: timeBenefitsCount,
      },
      {
        title: 'Comparison',
        model: 'ProductComparison',
        count: `${comparisonCount} tables`,
        detail: 'Feature matrix',
        total: comparisonCount,
      },
      {
        title: 'Additional descriptions',
        model: 'AdditionalDescription',
        count: `${additionalDescriptionsCount} blocks`,
        detail: 'Icon cards',
        total: additionalDescriptionsCount,
      },
    ];

    return {
      metrics: {
        benefitBlocks: benefitsCount,
        ingredients: ingredientsCount,
        timelineCards: timeBenefitsCount,
        comparisonValues: comparisonValuesCount,
      },
      blocks,
    };
  }
}
