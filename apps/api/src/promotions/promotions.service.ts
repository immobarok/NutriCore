import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DiscountType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateOfferDto,
  CreatePromoCodeDto,
  UpdateOfferDto,
  UpdatePromoCodeDto,
  ValidatePromoCodeDto,
} from './dto';

@Injectable()
export class PromotionsService {
  constructor(private readonly prisma: PrismaService) {}

  // ─── OFFERS ──────────────────────────────────────────────────

  async findAllOffers() {
    const offers = await this.prisma.offer.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        products: {
          include: {
            product: {
              select: {
                id: true,
                title: true,
                slug: true,
                price: true,
                thumbnailImage: true,
              },
            },
          },
        },
      },
    });

    const now = new Date();

    return offers.map((o) => {
      let status = 'Inactive';
      if (o.isActive) {
        if (now < o.startDate) {
          status = 'Scheduled';
        } else if (now > o.endDate) {
          status = 'Expired';
        } else {
          status = 'Active';
        }
      }

      const formattedValue =
        o.discountType === DiscountType.PERCENTAGE
          ? `${Number(o.discountValue)}%`
          : `$${Number(o.discountValue)}`;

      const productCount = o.products.length;
      const scope =
        productCount === 0
          ? 'All products'
          : `${productCount} product${productCount > 1 ? 's' : ''}`;

      return {
        id: o.id,
        title: o.title,
        description: o.description,
        image: o.image,
        discountType: o.discountType,
        discountValue: Number(o.discountValue),
        formattedValue,
        scope,
        type:
          o.discountType === DiscountType.PERCENTAGE
            ? 'Percentage'
            : 'Fixed amount',
        startDate: o.startDate,
        endDate: o.endDate,
        isActive: o.isActive,
        status,
        products: o.products.map((p) => p.product),
        createdAt: o.createdAt,
        updatedAt: o.updatedAt,
      };
    });
  }

  async findOneOffer(id: string) {
    const offer = await this.prisma.offer.findUnique({
      where: { id },
      include: {
        products: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!offer) {
      throw new NotFoundException(`Offer with ID '${id}' not found`);
    }

    return {
      ...offer,
      discountValue: Number(offer.discountValue),
      products: offer.products.map((p) => p.product),
    };
  }

  async createOffer(dto: CreateOfferDto) {
    const { productIds, ...offerData } = dto;

    const offer = await this.prisma.offer.create({
      data: {
        ...offerData,
        products: productIds?.length
          ? {
              create: productIds.map((productId) => ({ productId })),
            }
          : undefined,
      },
      include: {
        products: {
          include: { product: true },
        },
      },
    });

    return this.findOneOffer(offer.id);
  }

  async updateOffer(id: string, dto: UpdateOfferDto) {
    const existing = await this.prisma.offer.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Offer with ID '${id}' not found`);
    }

    const { productIds, ...offerData } = dto;

    await this.prisma.offer.update({
      where: { id },
      data: {
        ...offerData,
      },
    });

    if (productIds !== undefined) {
      await this.prisma.productOffer.deleteMany({ where: { offerId: id } });
      if (productIds.length) {
        await this.prisma.productOffer.createMany({
          data: productIds.map((productId) => ({
            offerId: id,
            productId,
          })),
        });
      }
    }

    return this.findOneOffer(id);
  }

  async deleteOffer(id: string) {
    const existing = await this.prisma.offer.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Offer with ID '${id}' not found`);
    }

    await this.prisma.offer.delete({ where: { id } });
    return { message: 'Offer deleted successfully' };
  }

  // ─── PROMO CODES ─────────────────────────────────────────────

  async findAllPromoCodes() {
    const promoCodes = await this.prisma.promoCode.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { orders: true } },
      },
    });

    const now = new Date();

    return promoCodes.map((p) => {
      let status = 'Inactive';
      if (p.isActive) {
        if (now < p.startDate) {
          status = 'Scheduled';
        } else if (now > p.endDate) {
          status = 'Expired';
        } else if (p.maxUses && p.usedCount >= p.maxUses) {
          status = 'Maxed out';
        } else {
          status = 'Active';
        }
      }

      const formattedValue =
        p.discountType === DiscountType.PERCENTAGE
          ? `${Number(p.discountValue)}%`
          : `$${Number(p.discountValue)}`;

      return {
        id: p.id,
        title: p.code,
        code: p.code,
        description: p.description,
        type: 'Promo code',
        discountType: p.discountType,
        discountValue: Number(p.discountValue),
        formattedValue,
        minOrderAmount: p.minOrderAmount ? Number(p.minOrderAmount) : null,
        maxUses: p.maxUses,
        usedCount: p.usedCount,
        scope: `${p.usedCount} uses`,
        startDate: p.startDate,
        endDate: p.endDate,
        isActive: p.isActive,
        status,
        ordersCount: p._count.orders,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      };
    });
  }

  async findOnePromoCode(id: string) {
    const promo = await this.prisma.promoCode.findUnique({
      where: { id },
      include: {
        orders: {
          take: 10,
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!promo) {
      throw new NotFoundException(`Promo code with ID '${id}' not found`);
    }

    return {
      ...promo,
      discountValue: Number(promo.discountValue),
      minOrderAmount: promo.minOrderAmount ? Number(promo.minOrderAmount) : null,
    };
  }

  async createPromoCode(dto: CreatePromoCodeDto) {
    const code = dto.code.trim().toUpperCase();

    const existing = await this.prisma.promoCode.findUnique({
      where: { code },
    });

    if (existing) {
      throw new ConflictException(`Promo code '${code}' already exists`);
    }

    return this.prisma.promoCode.create({
      data: {
        ...dto,
        code,
      },
    });
  }

  async updatePromoCode(id: string, dto: UpdatePromoCodeDto) {
    const existing = await this.prisma.promoCode.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Promo code with ID '${id}' not found`);
    }

    let code = existing.code;
    if (dto.code && dto.code.trim().toUpperCase() !== existing.code) {
      code = dto.code.trim().toUpperCase();
      const duplicate = await this.prisma.promoCode.findUnique({
        where: { code },
      });
      if (duplicate) {
        throw new ConflictException(`Promo code '${code}' already exists`);
      }
    }

    return this.prisma.promoCode.update({
      where: { id },
      data: {
        ...dto,
        code,
      },
    });
  }

  async deletePromoCode(id: string) {
    const existing = await this.prisma.promoCode.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Promo code with ID '${id}' not found`);
    }

    await this.prisma.promoCode.delete({ where: { id } });
    return { message: 'Promo code deleted successfully' };
  }

  async validatePromoCode(dto: ValidatePromoCodeDto) {
    const code = dto.code.trim().toUpperCase();
    const promo = await this.prisma.promoCode.findUnique({
      where: { code },
    });

    if (!promo) {
      throw new NotFoundException(`Invalid promo code '${code}'`);
    }

    if (!promo.isActive) {
      throw new BadRequestException('This promo code is no longer active');
    }

    const now = new Date();
    if (now < promo.startDate) {
      throw new BadRequestException('This promo code has not started yet');
    }

    if (now > promo.endDate) {
      throw new BadRequestException('This promo code has expired');
    }

    if (promo.maxUses && promo.usedCount >= promo.maxUses) {
      throw new BadRequestException('This promo code has reached its maximum usage limit');
    }

    const minAmount = promo.minOrderAmount ? Number(promo.minOrderAmount) : 0;
    if (dto.orderAmount < minAmount) {
      throw new BadRequestException(
        `Minimum order amount of $${minAmount.toFixed(2)} required for this coupon`,
      );
    }

    let discountAmount = 0;
    const discountVal = Number(promo.discountValue);

    if (promo.discountType === DiscountType.PERCENTAGE) {
      discountAmount = (dto.orderAmount * discountVal) / 100;
    } else {
      discountAmount = discountVal;
    }

    discountAmount = Math.min(discountAmount, dto.orderAmount);
    discountAmount = Number(discountAmount.toFixed(2));
    const newTotal = Number((dto.orderAmount - discountAmount).toFixed(2));

    return {
      valid: true,
      code: promo.code,
      description: promo.description,
      discountType: promo.discountType,
      discountValue: discountVal,
      discountAmount,
      originalAmount: dto.orderAmount,
      newTotal,
      message: `Coupon applied: saved $${discountAmount.toFixed(2)}`,
    };
  }

  // ─── MARKETING STATS ─────────────────────────────────────────

  async getStats() {
    const now = new Date();

    const [activeOffers, promoCodesCount, scheduledOffers, ordersAgg] =
      await Promise.all([
        this.prisma.offer.count({
          where: {
            isActive: true,
            startDate: { lte: now },
            endDate: { gte: now },
          },
        }),
        this.prisma.promoCode.count({
          where: { isActive: true },
        }),
        this.prisma.offer.count({
          where: {
            isActive: true,
            startDate: { gt: now },
          },
        }),
        this.prisma.order.aggregate({
          _sum: { discount: true },
        }),
      ]);

    const totalDiscountValue = Number(ordersAgg._sum.discount || 0);

    return {
      activeOffers,
      promoCodes: promoCodesCount,
      discountValue: `$${totalDiscountValue.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 1 })}`,
      scheduled: scheduledOffers,
    };
  }
}
