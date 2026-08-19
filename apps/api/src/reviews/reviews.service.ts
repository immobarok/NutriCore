import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateReviewDto,
  ReviewQueryDto,
  UpdateReviewDto,
  VoteReviewDto,
  VoteType,
} from './dto';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  private async recalculateProductRating(productId: string) {
    const agg = await this.prisma.review.aggregate({
      where: { productId },
      _avg: { rating: true },
      _count: { id: true },
    });

    const averageRating = Number(agg._avg.rating?.toFixed(1) || '0');
    const totalReviews = agg._count.id;

    await this.prisma.product.update({
      where: { id: productId },
      data: {
        averageRating,
        totalReviews,
      },
    });
  }

  private formatReview(r: any) {
    if (!r) return null;

    return {
      id: r.id,
      productId: r.productId,
      product: r.product
        ? {
            id: r.product.id,
            title: r.product.title,
            slug: r.product.slug,
            thumbnailImage: r.product.thumbnailImage,
          }
        : null,
      rating: r.rating,
      title: r.title,
      text: r.content,
      content: r.content,
      name: r.authorName,
      authorName: r.authorName,
      authorEmail: r.authorEmail,
      country: r.country || 'US',
      isVerified: r.isVerified,
      helpful: r.helpfulCount,
      helpfulCount: r.helpfulCount,
      unhelpful: r.unhelpfulCount,
      unhelpfulCount: r.unhelpfulCount,
      date: r.createdAt
        ? new Date(r.createdAt).toLocaleDateString('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: '2-digit',
          })
        : '',
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    };
  }

  async create(userId: string | undefined, dto: CreateReviewDto) {
    const product = await this.prisma.product.findFirst({
      where: {
        OR: [{ id: dto.productId }, { slug: dto.productId }],
      },
    });

    if (!product) {
      throw new NotFoundException(
        `Product '${dto.productId}' not found`,
      );
    }

    // Auto-verify if user bought product
    let isVerified = dto.isVerified ?? false;
    if (userId && !isVerified) {
      const purchased = await this.prisma.orderItem.findFirst({
        where: {
          productId: product.id,
          order: { userId },
        },
      });
      if (purchased) {
        isVerified = true;
      }
    }

    const review = await this.prisma.review.create({
      data: {
        productId: product.id,
        userId: userId || undefined,
        rating: dto.rating,
        title: dto.title,
        content: dto.content,
        authorName: dto.authorName,
        authorEmail: dto.authorEmail,
        country: dto.country || 'US',
        isVerified,
      },
      include: {
        product: true,
      },
    });

    await this.recalculateProductRating(product.id);

    return this.formatReview(review);
  }

  async findAll(query?: ReviewQueryDto) {
    const {
      page = 1,
      limit = 15,
      productId,
      productSlug,
      rating,
      isVerified,
      search,
      sortBy = 'createdAt',
      order = 'desc',
    } = query || {};

    const skip = (page - 1) * limit;

    const where: Prisma.ReviewWhereInput = {};

    if (productId) {
      where.productId = productId;
    } else if (productSlug) {
      where.product = { slug: productSlug };
    }

    if (rating) {
      where.rating = rating;
    }

    if (isVerified !== undefined) {
      where.isVerified = isVerified;
    }

    if (search && search.trim()) {
      const s = search.trim();
      where.OR = [
        { title: { contains: s, mode: 'insensitive' } },
        { content: { contains: s, mode: 'insensitive' } },
        { authorName: { contains: s, mode: 'insensitive' } },
        { product: { title: { contains: s, mode: 'insensitive' } } },
      ];
    }

    const orderBy: Prisma.ReviewOrderByWithRelationInput = {
      [sortBy]: order,
    };

    const [total, reviews] = await Promise.all([
      this.prisma.review.count({ where }),
      this.prisma.review.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          product: true,
          user: true,
        },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: reviews.map((r) => this.formatReview(r)),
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

  async findByProduct(idOrSlug: string, query?: ReviewQueryDto) {
    const product = await this.prisma.product.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
    });

    if (!product) {
      throw new NotFoundException(`Product '${idOrSlug}' not found`);
    }

    const { page = 1, limit = 10, rating, search, sortBy = 'createdAt', order = 'desc' } =
      query || {};
    const skip = (page - 1) * limit;

    const where: Prisma.ReviewWhereInput = {
      productId: product.id,
      ...(rating && { rating }),
      ...(search && {
        OR: [
          { content: { contains: search, mode: 'insensitive' } },
          { title: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [total, reviews, starCounts] = await Promise.all([
      this.prisma.review.count({ where }),
      this.prisma.review.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: order },
      }),
      this.prisma.review.groupBy({
        by: ['rating'],
        where: { productId: product.id },
        _count: { id: true },
      }),
    ]);

    const starMap: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let totalAllRatings = 0;

    for (const sc of starCounts) {
      starMap[sc.rating] = sc._count.id;
      totalAllRatings += sc._count.id;
    }

    const ratingDistribution = [5, 4, 3, 2, 1].map((stars) => {
      const count = starMap[stars] || 0;
      const percentage =
        totalAllRatings > 0
          ? Number(((count / totalAllRatings) * 100).toFixed(1))
          : 0;
      return {
        stars,
        count,
        percentage,
      };
    });

    return {
      data: reviews.map((r) => this.formatReview(r)),
      ratingDistribution,
      averageRating: product.averageRating,
      totalReviews: product.totalReviews,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const review = await this.prisma.review.findUnique({
      where: { id },
      include: { product: true, user: true },
    });

    if (!review) {
      throw new NotFoundException(`Review with ID '${id}' not found`);
    }

    return this.formatReview(review);
  }

  async update(id: string, dto: UpdateReviewDto) {
    const existing = await this.prisma.review.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Review with ID '${id}' not found`);
    }

    const updated = await this.prisma.review.update({
      where: { id },
      data: {
        ...(dto.rating && { rating: dto.rating }),
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.content !== undefined && { content: dto.content }),
        ...(dto.isVerified !== undefined && { isVerified: dto.isVerified }),
      },
      include: { product: true },
    });

    if (dto.rating && dto.rating !== existing.rating) {
      await this.recalculateProductRating(existing.productId);
    }

    return this.formatReview(updated);
  }

  async vote(id: string, dto: VoteReviewDto) {
    const existing = await this.prisma.review.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Review with ID '${id}' not found`);
    }

    const updated = await this.prisma.review.update({
      where: { id },
      data: {
        ...(dto.type === VoteType.HELPFUL && {
          helpfulCount: { increment: 1 },
        }),
        ...(dto.type === VoteType.UNHELPFUL && {
          unhelpfulCount: { increment: 1 },
        }),
      },
      include: { product: true },
    });

    return this.formatReview(updated);
  }

  async remove(id: string) {
    const existing = await this.prisma.review.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Review with ID '${id}' not found`);
    }

    await this.prisma.review.delete({ where: { id } });
    await this.recalculateProductRating(existing.productId);

    return { message: 'Review deleted successfully' };
  }

  async getStats() {
    const [totalReviews, verifiedCount, avgAgg, votesAgg] = await Promise.all([
      this.prisma.review.count(),
      this.prisma.review.count({ where: { isVerified: true } }),
      this.prisma.review.aggregate({
        _avg: { rating: true },
      }),
      this.prisma.review.aggregate({
        _sum: { helpfulCount: true },
      }),
    ]);

    const averageRating = Number(avgAgg._avg.rating?.toFixed(1) || '0');
    const verifiedPercentage =
      totalReviews > 0
        ? `${Math.round((verifiedCount / totalReviews) * 100)}%`
        : '0%';

    const helpfulVotes = Number(votesAgg._sum.helpfulCount || 0);

    return {
      totalReviews,
      averageRating,
      verifiedPercentage,
      helpfulVotes,
    };
  }
}
