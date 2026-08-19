import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto, ProductQueryDto, UpdateProductDto } from './dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  private async ensureUniqueSlug(
    baseSlug: string,
    excludeId?: string,
  ): Promise<string> {
    let slug = baseSlug;
    let counter = 1;

    while (true) {
      const existing = await this.prisma.product.findUnique({
        where: { slug },
      });

      if (!existing || existing.id === excludeId) {
        return slug;
      }

      slug = `${baseSlug}-${counter}`;
      counter++;
    }
  }

  async findAll(query?: ProductQueryDto) {
    const {
      page = 1,
      limit = 20,
      search,
      categoryId,
      categorySlug,
      tag,
      isActive,
      sortBy = 'createdAt',
      order = 'desc',
    } = query || {};

    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {};

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    if (categoryId) {
      where.categoryId = categoryId;
    } else if (categorySlug) {
      where.category = { slug: categorySlug };
    }

    if (tag) {
      where.tags = { has: tag };
    }

    if (search && search.trim()) {
      const s = search.trim();
      where.OR = [
        { title: { contains: s, mode: 'insensitive' } },
        { description: { contains: s, mode: 'insensitive' } },
        { shortDescription: { contains: s, mode: 'insensitive' } },
        { badge: { contains: s, mode: 'insensitive' } },
      ];
    }

    const orderBy: Prisma.ProductOrderByWithRelationInput = {
      [sortBy]: order,
    };

    const [total, products] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
          images: {
            orderBy: { order: 'asc' },
          },
          benefits: true,
          offers: {
            include: {
              offer: true,
            },
          },
        },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: products,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async findOne(idOrSlug: string) {
    const product = await this.prisma.product.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
      include: {
        category: true,
        images: {
          orderBy: { order: 'asc' },
        },
        benefits: true,
        ingredients: true,
        timeBasedBenefits: {
          orderBy: { order: 'asc' },
        },
        additionalDescriptions: true,
        comparisonTable: {
          include: {
            competitors: {
              orderBy: { order: 'asc' },
              include: {
                values: true,
              },
            },
            features: {
              orderBy: { order: 'asc' },
              include: {
                values: true,
              },
            },
          },
        },
        reviews: {
          take: 10,
          orderBy: { createdAt: 'desc' },
        },
        offers: {
          include: {
            offer: true,
          },
        },
      },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID or slug '${idOrSlug}' not found`);
    }

    return product;
  }

  async create(dto: CreateProductDto) {
    const {
      images,
      benefits,
      ingredients,
      timeBasedBenefits,
      additionalDescriptions,
      comparisonTable,
      ...productData
    } = dto;

    const baseSlug = productData.slug
      ? this.generateSlug(productData.slug)
      : this.generateSlug(productData.title);
    const slug = await this.ensureUniqueSlug(baseSlug);

    const categoryExists = await this.prisma.category.findUnique({
      where: { id: productData.categoryId },
    });
    if (!categoryExists) {
      throw new BadRequestException(
        `Category with ID '${productData.categoryId}' does not exist`,
      );
    }

    try {
      const product = await this.prisma.product.create({
        data: {
          ...productData,
          slug,
          tags: productData.tags || [],
          images: images?.length
            ? {
                create: images.map((img, idx) => ({
                  url: img.url,
                  alt: img.alt || productData.title,
                  order: img.order ?? idx,
                })),
              }
            : undefined,
          benefits: benefits?.length
            ? {
                create: benefits.map((b) => ({
                  title: b.title,
                  description: b.description,
                  icon: b.icon,
                })),
              }
            : undefined,
          ingredients: ingredients?.length
            ? {
                create: ingredients.map((ing) => ({
                  name: ing.name,
                  description: ing.description,
                  molecularImage: ing.molecularImage,
                  activationTimeline: ing.activationTimeline,
                })),
              }
            : undefined,
          timeBasedBenefits: timeBasedBenefits?.length
            ? {
                create: timeBasedBenefits.map((tb, idx) => ({
                  weekLabel: tb.weekLabel,
                  title: tb.title,
                  description: tb.description,
                  order: tb.order ?? idx,
                })),
              }
            : undefined,
          additionalDescriptions: additionalDescriptions?.length
            ? {
                create: additionalDescriptions.map((ad) => ({
                  icon: ad.icon,
                  title: ad.title,
                  description: ad.description,
                })),
              }
            : undefined,
        },
        include: {
          category: true,
          images: true,
          benefits: true,
          ingredients: true,
          timeBasedBenefits: true,
          additionalDescriptions: true,
        },
      });

      // Handle comparison table if provided
      if (comparisonTable) {
        const createdComp = await this.prisma.productComparison.create({
          data: {
            productId: product.id,
          },
        });

        const createdCompetitors = await Promise.all(
          (comparisonTable.competitors || []).map((comp, idx) =>
            this.prisma.productComparisonCompetitor.create({
              data: {
                comparisonId: createdComp.id,
                name: comp.name,
                logo: comp.logo,
                order: comp.order ?? idx,
              },
            }),
          ),
        );

        const createdFeatures = await Promise.all(
          (comparisonTable.features || []).map((feat, idx) =>
            this.prisma.productComparisonFeature.create({
              data: {
                comparisonId: createdComp.id,
                name: feat.name,
                order: feat.order ?? idx,
              },
            }),
          ),
        );

        if (comparisonTable.values?.length) {
          for (const val of comparisonTable.values) {
            const feature = createdFeatures.find(
              (f) => f.name.toLowerCase() === val.featureName.toLowerCase(),
            );
            const competitor = createdCompetitors.find(
              (c) => c.name.toLowerCase() === val.competitorName.toLowerCase(),
            );
            if (feature && competitor) {
              await this.prisma.productComparisonValue.create({
                data: {
                  featureId: feature.id,
                  competitorId: competitor.id,
                  hasFeature: val.hasFeature,
                },
              });
            }
          }
        }
      }

      return this.findOne(product.id);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('Product with this slug already exists');
        }
      }
      throw error;
    }
  }

  async update(id: string, dto: UpdateProductDto) {
    const existing = await this.prisma.product.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Product with ID '${id}' not found`);
    }

    const {
      images,
      benefits,
      ingredients,
      timeBasedBenefits,
      additionalDescriptions,
      comparisonTable,
      ...productData
    } = dto;

    let slug = existing.slug;
    if (productData.slug && productData.slug !== existing.slug) {
      const baseSlug = this.generateSlug(productData.slug);
      slug = await this.ensureUniqueSlug(baseSlug, id);
    } else if (
      productData.title &&
      productData.title !== existing.title &&
      !productData.slug
    ) {
      const baseSlug = this.generateSlug(productData.title);
      slug = await this.ensureUniqueSlug(baseSlug, id);
    }

    if (productData.categoryId) {
      const categoryExists = await this.prisma.category.findUnique({
        where: { id: productData.categoryId },
      });
      if (!categoryExists) {
        throw new BadRequestException(
          `Category with ID '${productData.categoryId}' does not exist`,
        );
      }
    }

    // Update main product data
    await this.prisma.product.update({
      where: { id },
      data: {
        ...productData,
        slug,
      },
    });

    // Update nested relations if explicitly passed
    if (images !== undefined) {
      await this.prisma.productImage.deleteMany({ where: { productId: id } });
      if (images.length) {
        await this.prisma.productImage.createMany({
          data: images.map((img, idx) => ({
            productId: id,
            url: img.url,
            alt: img.alt || existing.title,
            order: img.order ?? idx,
          })),
        });
      }
    }

    if (benefits !== undefined) {
      await this.prisma.productBenefit.deleteMany({ where: { productId: id } });
      if (benefits.length) {
        await this.prisma.productBenefit.createMany({
          data: benefits.map((b) => ({
            productId: id,
            title: b.title,
            description: b.description,
            icon: b.icon,
          })),
        });
      }
    }

    if (ingredients !== undefined) {
      await this.prisma.ingredient.deleteMany({ where: { productId: id } });
      if (ingredients.length) {
        await this.prisma.ingredient.createMany({
          data: ingredients.map((ing) => ({
            productId: id,
            name: ing.name,
            description: ing.description,
            molecularImage: ing.molecularImage,
            activationTimeline: ing.activationTimeline,
          })),
        });
      }
    }

    if (timeBasedBenefits !== undefined) {
      await this.prisma.timeBasedBenefit.deleteMany({
        where: { productId: id },
      });
      if (timeBasedBenefits.length) {
        await this.prisma.timeBasedBenefit.createMany({
          data: timeBasedBenefits.map((tb, idx) => ({
            productId: id,
            weekLabel: tb.weekLabel,
            title: tb.title,
            description: tb.description,
            order: tb.order ?? idx,
          })),
        });
      }
    }

    if (additionalDescriptions !== undefined) {
      await this.prisma.additionalDescription.deleteMany({
        where: { productId: id },
      });
      if (additionalDescriptions.length) {
        await this.prisma.additionalDescription.createMany({
          data: additionalDescriptions.map((ad) => ({
            productId: id,
            icon: ad.icon,
            title: ad.title,
            description: ad.description,
          })),
        });
      }
    }

    return this.findOne(id);
  }

  async remove(id: string) {
    const existing = await this.prisma.product.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Product with ID '${id}' not found`);
    }

    await this.prisma.product.delete({ where: { id } });
    return { message: 'Product deleted successfully' };
  }

  async getStats() {
    const [totalProducts, activeProducts, lowStockProducts, imagesCount, reviewsAgg] =
      await Promise.all([
        this.prisma.product.count(),
        this.prisma.product.count({ where: { isActive: true } }),
        this.prisma.product.count({ where: { stock: { lt: 10 } } }),
        this.prisma.productImage.count(),
        this.prisma.review.aggregate({
          _avg: { rating: true },
          _count: { id: true },
        }),
      ]);

    return {
      totalProducts,
      activeProducts,
      lowStockProducts,
      mediaAssets: imagesCount,
      averageRating: Number(reviewsAgg._avg.rating?.toFixed(1) || '0'),
      totalReviews: reviewsAgg._count.id,
    };
  }
}
