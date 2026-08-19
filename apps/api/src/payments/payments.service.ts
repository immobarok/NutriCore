import { Injectable, NotFoundException } from '@nestjs/common';
import { OrderStatus, PaymentStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { PaymentQueryDto, UpdatePaymentDto } from './dto';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  private formatPayment(payment: any) {
    if (!payment) return null;

    const customerName =
      payment.order?.user
        ? [payment.order.user.firstName, payment.order.user.lastName]
            .filter(Boolean)
            .join(' ') || payment.order.user.email
        : payment.order?.guestName ||
          (payment.order?.shippingAddress as any)?.name ||
          'Guest';

    return {
      id: payment.id,
      orderId: payment.orderId,
      orderNumber: payment.order?.orderNumber || 'N/A',
      customerName,
      provider: payment.provider,
      amount: Number(payment.amount),
      status: payment.status,
      transactionId: payment.transactionId || 'Pending capture',
      paidAt: payment.paidAt,
      createdAt: payment.createdAt,
      updatedAt: payment.updatedAt,
      order: payment.order
        ? {
            id: payment.order.id,
            orderNumber: payment.order.orderNumber,
            total: Number(payment.order.total),
            status: payment.order.status,
          }
        : null,
    };
  }

  async findAll(query?: PaymentQueryDto) {
    const {
      page = 1,
      limit = 15,
      search,
      status,
      provider,
      sortBy = 'createdAt',
      order = 'desc',
    } = query || {};

    const skip = (page - 1) * limit;

    const where: Prisma.PaymentWhereInput = {};

    if (status) {
      where.status = status;
    }

    if (provider) {
      where.provider = { contains: provider, mode: 'insensitive' };
    }

    if (search && search.trim()) {
      const s = search.trim();
      where.OR = [
        { transactionId: { contains: s, mode: 'insensitive' } },
        { order: { orderNumber: { contains: s, mode: 'insensitive' } } },
        { order: { guestEmail: { contains: s, mode: 'insensitive' } } },
        { order: { guestName: { contains: s, mode: 'insensitive' } } },
      ];
    }

    const orderBy: Prisma.PaymentOrderByWithRelationInput = {
      [sortBy]: order,
    };

    const [total, payments] = await Promise.all([
      this.prisma.payment.count({ where }),
      this.prisma.payment.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          order: {
            include: {
              user: true,
            },
          },
        },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: payments.map((p) => this.formatPayment(p)),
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

  async findOne(id: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      include: {
        order: {
          include: {
            user: true,
            items: {
              include: { product: true },
            },
          },
        },
      },
    });

    if (!payment) {
      throw new NotFoundException(`Payment with ID '${id}' not found`);
    }

    return this.formatPayment(payment);
  }

  async update(id: string, dto: UpdatePaymentDto) {
    const existing = await this.prisma.payment.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Payment with ID '${id}' not found`);
    }

    const updated = await this.prisma.payment.update({
      where: { id },
      data: {
        ...(dto.status && { status: dto.status }),
        ...(dto.transactionId && { transactionId: dto.transactionId }),
      },
      include: {
        order: {
          include: { user: true },
        },
      },
    });

    return this.formatPayment(updated);
  }

  async refund(id: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      include: { order: true },
    });

    if (!payment) {
      throw new NotFoundException(`Payment with ID '${id}' not found`);
    }

    const updatedPayment = await this.prisma.payment.update({
      where: { id },
      data: {
        status: PaymentStatus.REFUNDED,
      },
      include: {
        order: {
          include: { user: true },
        },
      },
    });

    if (payment.orderId) {
      await this.prisma.order.update({
        where: { id: payment.orderId },
        data: {
          status: OrderStatus.CANCELLED,
        },
      });
    }

    return this.formatPayment(updatedPayment);
  }

  async getStats() {
    const [totalPayments, completedAgg, pendingAgg, refundedAgg] =
      await Promise.all([
        this.prisma.payment.count(),
        this.prisma.payment.aggregate({
          where: { status: PaymentStatus.COMPLETED },
          _sum: { amount: true },
          _count: { id: true },
        }),
        this.prisma.payment.aggregate({
          where: { status: PaymentStatus.PENDING },
          _sum: { amount: true },
          _count: { id: true },
        }),
        this.prisma.payment.aggregate({
          where: { status: PaymentStatus.REFUNDED },
          _sum: { amount: true },
          _count: { id: true },
        }),
      ]);

    const collected = Number(completedAgg._sum.amount || 0);
    const pending = Number(pendingAgg._sum.amount || 0);
    const refunded = Number(refundedAgg._sum.amount || 0);

    const completedCount = completedAgg._count.id || 0;
    const successRate =
      totalPayments > 0
        ? Number(((completedCount / totalPayments) * 100).toFixed(1))
        : 100;

    return {
      totalPayments,
      collected,
      pending,
      refunded,
      successRate: `${successRate}%`,
    };
  }
}
