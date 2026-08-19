import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DiscountType, OrderStatus, PaymentStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto, OrderQueryDto, UpdateOrderDto } from './dto';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  private async generateOrderNumber(): Promise<string> {
    const year = new Date().getFullYear();
    while (true) {
      const random = Math.floor(1000 + Math.random() * 9000);
      const orderNumber = `ORD-${year}-${random}`;
      const existing = await this.prisma.order.findUnique({
        where: { orderNumber },
      });
      if (!existing) {
        return orderNumber;
      }
    }
  }

  private formatOrder(order: any) {
    if (!order) return null;

    const customerName =
      order.user
        ? [order.user.firstName, order.user.lastName].filter(Boolean).join(' ') ||
          order.user.email
        : order.guestName || (order.shippingAddress as any)?.name || 'Guest';

    const customerEmail =
      order.user?.email || order.guestEmail || 'guest@example.com';

    return {
      id: order.id,
      orderNumber: order.orderNumber,
      customerName,
      customerEmail,
      customerPhone: order.guestPhone,
      isGuest: !order.userId,
      status: order.status,
      paymentStatus: order.payment?.status || PaymentStatus.PENDING,
      paymentProvider: order.payment?.provider || 'Stripe',
      transactionId: order.payment?.transactionId,
      subtotal: Number(order.subtotal),
      discount: Number(order.discount),
      shipping: Number(order.shipping),
      tax: Number(order.tax),
      total: Number(order.total),
      promoCode: order.promoCode?.code,
      shippingAddress: order.shippingAddress,
      billingAddress: order.billingAddress,
      fulfillmentNote: order.fulfillmentNote,
      trackingNumber: order.trackingNumber,
      items: (order.items || []).map((item: any) => ({
        id: item.id,
        productId: item.productId,
        product: item.product?.title || 'Product',
        productSlug: item.product?.slug,
        productImage: item.product?.thumbnailImage,
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice),
        totalPrice: Number(item.totalPrice),
        delivery: item.delivery,
      })),
      payment: order.payment
        ? {
            id: order.payment.id,
            amount: Number(order.payment.amount),
            status: order.payment.status,
            provider: order.payment.provider,
            transactionId: order.payment.transactionId,
            paidAt: order.payment.paidAt,
          }
        : null,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }

  async create(userId: string | undefined, dto: CreateOrderDto) {
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Order must contain at least one item');
    }

    const orderNumber = await this.generateOrderNumber();

    // 1. Fetch products and calculate line items
    let subtotal = 0;
    const orderItemsData: Array<{
      productId: string;
      quantity: number;
      unitPrice: number;
      totalPrice: number;
      delivery: string;
    }> = [];

    for (const item of dto.items) {
      const product = await this.prisma.product.findFirst({
        where: {
          OR: [{ id: item.productId }, { slug: item.productId }],
        },
      });

      if (!product) {
        throw new NotFoundException(
          `Product with ID or slug '${item.productId}' not found`,
        );
      }

      const price = Number(product.price);
      const lineTotal = price * item.quantity;
      subtotal += lineTotal;

      orderItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        unitPrice: price,
        totalPrice: lineTotal,
        delivery: item.delivery || 'Monthly subscription',
      });
    }

    // 2. Validate and apply promo code
    let discount = 0;
    let promoCodeId: string | undefined = undefined;

    if (dto.promoCode && dto.promoCode.trim()) {
      const codeStr = dto.promoCode.trim().toUpperCase();
      const promo = await this.prisma.promoCode.findUnique({
        where: { code: codeStr },
      });

      const now = new Date();
      if (
        promo &&
        promo.isActive &&
        now >= promo.startDate &&
        now <= promo.endDate &&
        (!promo.maxUses || promo.usedCount < promo.maxUses) &&
        (!promo.minOrderAmount || subtotal >= Number(promo.minOrderAmount))
      ) {
        promoCodeId = promo.id;
        if (promo.discountType === DiscountType.PERCENTAGE) {
          discount = (subtotal * Number(promo.discountValue)) / 100;
        } else {
          discount = Number(promo.discountValue);
        }
        discount = Math.min(discount, subtotal);

        // Increment promo uses
        await this.prisma.promoCode.update({
          where: { id: promo.id },
          data: { usedCount: { increment: 1 } },
        });
      }
    }

    const shipping = 0; // Free standard subscription shipping
    const tax = 0;
    const total = Number((subtotal - discount + shipping + tax).toFixed(2));

    // 3. Create the order with items and payment transaction in DB
    const order = await this.prisma.order.create({
      data: {
        orderNumber,
        userId: userId || undefined,
        guestEmail: dto.guestEmail,
        guestName: dto.guestName || dto.shippingAddress.name,
        guestPhone: dto.guestPhone,
        status: OrderStatus.PROCESSING,
        shippingAddress: dto.shippingAddress as any,
        billingAddress: (dto.billingAddress || dto.shippingAddress) as any,
        subtotal,
        discount,
        shipping,
        tax,
        total,
        promoCodeId,
        fulfillmentNote: dto.fulfillmentNote,
        items: {
          create: orderItemsData,
        },
        payment: {
          create: {
            amount: total,
            status: PaymentStatus.COMPLETED,
            provider: dto.paymentProvider || 'Stripe',
            transactionId: `txn_${Math.floor(10000 + Math.random() * 90000)}`,
            paidAt: new Date(),
          },
        },
      },
      include: {
        items: {
          include: { product: true },
        },
        payment: true,
        promoCode: true,
        user: true,
      },
    });

    // 4. Decrement stock
    for (const item of orderItemsData) {
      await this.prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: { decrement: item.quantity },
        },
      });
    }

    // 5. Clear cart if user is authenticated
    if (userId) {
      const cart = await this.prisma.cart.findUnique({ where: { userId } });
      if (cart) {
        await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
      }
    }

    return this.formatOrder(order);
  }

  async findAll(query?: OrderQueryDto) {
    const {
      page = 1,
      limit = 15,
      search,
      status,
      sortBy = 'createdAt',
      order = 'desc',
    } = query || {};

    const skip = (page - 1) * limit;

    const where: Prisma.OrderWhereInput = {};

    if (status) {
      where.status = status;
    }

    if (search && search.trim()) {
      const s = search.trim();
      where.OR = [
        { orderNumber: { contains: s, mode: 'insensitive' } },
        { guestEmail: { contains: s, mode: 'insensitive' } },
        { guestName: { contains: s, mode: 'insensitive' } },
        { user: { email: { contains: s, mode: 'insensitive' } } },
        { user: { firstName: { contains: s, mode: 'insensitive' } } },
        { user: { lastName: { contains: s, mode: 'insensitive' } } },
      ];
    }

    const orderBy: Prisma.OrderOrderByWithRelationInput = {
      [sortBy]: order,
    };

    const [total, orders] = await Promise.all([
      this.prisma.order.count({ where }),
      this.prisma.order.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          items: {
            include: { product: true },
          },
          payment: true,
          promoCode: true,
          user: true,
        },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: orders.map((o) => this.formatOrder(o)),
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

  async findMyOrders(userId: string) {
    const orders = await this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        items: {
          include: { product: true },
        },
        payment: true,
        promoCode: true,
      },
    });

    return orders.map((o) => this.formatOrder(o));
  }

  async findOne(idOrNumber: string) {
    const order = await this.prisma.order.findFirst({
      where: {
        OR: [{ id: idOrNumber }, { orderNumber: idOrNumber }],
      },
      include: {
        items: {
          include: { product: true },
        },
        payment: true,
        promoCode: true,
        user: true,
      },
    });

    if (!order) {
      throw new NotFoundException(`Order '${idOrNumber}' not found`);
    }

    return this.formatOrder(order);
  }

  async update(id: string, dto: UpdateOrderDto) {
    const existing = await this.prisma.order.findUnique({
      where: { id },
      include: { payment: true },
    });

    if (!existing) {
      throw new NotFoundException(`Order with ID '${id}' not found`);
    }

    const data: Prisma.OrderUpdateInput = {
      ...(dto.status && { status: dto.status }),
      ...(dto.trackingNumber !== undefined && {
        trackingNumber: dto.trackingNumber,
      }),
      ...(dto.fulfillmentNote !== undefined && {
        fulfillmentNote: dto.fulfillmentNote,
      }),
    };

    if (dto.paymentStatus && existing.payment) {
      await this.prisma.payment.update({
        where: { id: existing.payment.id },
        data: { status: dto.paymentStatus },
      });
    }

    const updated = await this.prisma.order.update({
      where: { id },
      data,
      include: {
        items: {
          include: { product: true },
        },
        payment: true,
        promoCode: true,
        user: true,
      },
    });

    return this.formatOrder(updated);
  }

  async remove(id: string) {
    const existing = await this.prisma.order.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Order with ID '${id}' not found`);
    }

    await this.prisma.order.delete({ where: { id } });
    return { message: 'Order deleted successfully' };
  }

  async getStats() {
    const [totalOrders, pending, processing, shipped, delivered, agg] =
      await Promise.all([
        this.prisma.order.count(),
        this.prisma.order.count({ where: { status: OrderStatus.PENDING } }),
        this.prisma.order.count({ where: { status: OrderStatus.PROCESSING } }),
        this.prisma.order.count({ where: { status: OrderStatus.SHIPPED } }),
        this.prisma.order.count({ where: { status: OrderStatus.DELIVERED } }),
        this.prisma.order.aggregate({
          _sum: { total: true },
          _avg: { total: true },
        }),
      ]);

    const totalRevenue = Number(agg._sum.total || 0);
    const avgOrderValue = Number((agg._avg.total || 0).toFixed(2));

    return {
      totalOrders,
      pending,
      processing,
      shipped,
      delivered,
      totalRevenue,
      avgOrderValue,
    };
  }
}
