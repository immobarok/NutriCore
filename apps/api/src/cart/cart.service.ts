import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddToCartDto, UpdateCartItemDto } from './dto';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  private async getOrCreateCart(userId?: string, guestSessionId?: string) {
    if (!userId && !guestSessionId) {
      throw new BadRequestException('Must provide userId or guestSessionId');
    }

    if (userId) {
      let cart = await this.prisma.cart.findUnique({
        where: { userId },
      });
      if (!cart) {
        cart = await this.prisma.cart.create({
          data: { userId },
        });
      }
      return cart;
    }

    let cart = await this.prisma.cart.findUnique({
      where: { guestSessionId },
    });
    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { guestSessionId },
      });
    }
    return cart;
  }

  private formatCart(cart: any) {
    if (!cart) return null;

    const items = (cart.items || []).map((item: any) => {
      const price = Number(item.product.price);
      return {
        id: item.id,
        productId: item.productId,
        product: {
          id: item.product.id,
          title: item.product.title,
          slug: item.product.slug,
          badge: item.product.badge,
          shortDescription: item.product.shortDescription,
          price: price,
          compareAtPrice: item.product.compareAtPrice
            ? Number(item.product.compareAtPrice)
            : null,
          thumbnailImage: item.product.thumbnailImage,
          stock: item.product.stock,
        },
        quantity: item.quantity,
        delivery: item.delivery || 'Monthly subscription',
        unitPrice: price,
        totalPrice: price * item.quantity,
      };
    });

    const subtotal = items.reduce(
      (sum: number, item: any) => sum + item.totalPrice,
      0,
    );
    const itemCount = items.reduce(
      (sum: number, item: any) => sum + item.quantity,
      0,
    );

    return {
      id: cart.id,
      userId: cart.userId,
      guestSessionId: cart.guestSessionId,
      itemCount,
      subtotal: Number(subtotal.toFixed(2)),
      items,
      createdAt: cart.createdAt,
      updatedAt: cart.updatedAt,
    };
  }

  async getCart(userId?: string, guestSessionId?: string) {
    if (!userId && !guestSessionId) {
      return {
        id: null,
        itemCount: 0,
        subtotal: 0,
        items: [],
      };
    }

    const cart = await this.getOrCreateCart(userId, guestSessionId);

    const fullCart = await this.prisma.cart.findUnique({
      where: { id: cart.id },
      include: {
        items: {
          include: {
            product: true,
          },
          orderBy: { id: 'asc' },
        },
      },
    });

    return this.formatCart(fullCart);
  }

  async addItem(
    userId: string | undefined,
    guestSessionId: string | undefined,
    dto: AddToCartDto,
  ) {
    // Find product by id or slug
    const product = await this.prisma.product.findFirst({
      where: {
        OR: [{ id: dto.productId }, { slug: dto.productId }],
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const cart = await this.getOrCreateCart(
      userId,
      guestSessionId || dto.guestSessionId,
    );
    const quantity = dto.quantity ?? 1;

    await this.prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId: product.id,
        },
      },
      update: {
        quantity: { increment: quantity },
        delivery: dto.delivery || 'Monthly subscription',
      },
      create: {
        cartId: cart.id,
        productId: product.id,
        quantity,
        delivery: dto.delivery || 'Monthly subscription',
      },
    });

    return this.getCart(userId, guestSessionId || dto.guestSessionId);
  }

  async updateItem(
    userId: string | undefined,
    guestSessionId: string | undefined,
    itemId: string,
    dto: UpdateCartItemDto,
  ) {
    const cart = await this.getOrCreateCart(userId, guestSessionId);

    const item = await this.prisma.cartItem.findFirst({
      where: { id: itemId, cartId: cart.id },
    });

    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    await this.prisma.cartItem.update({
      where: { id: itemId },
      data: {
        quantity: dto.quantity,
        ...(dto.delivery && { delivery: dto.delivery }),
      },
    });

    return this.getCart(userId, guestSessionId);
  }

  async removeItem(
    userId: string | undefined,
    guestSessionId: string | undefined,
    itemId: string,
  ) {
    const cart = await this.getOrCreateCart(userId, guestSessionId);

    const item = await this.prisma.cartItem.findFirst({
      where: { id: itemId, cartId: cart.id },
    });

    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    await this.prisma.cartItem.delete({ where: { id: itemId } });
    return this.getCart(userId, guestSessionId);
  }

  async clearCart(userId?: string, guestSessionId?: string) {
    const cart = await this.getOrCreateCart(userId, guestSessionId);
    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    return this.getCart(userId, guestSessionId);
  }

  async mergeCart(userId: string, guestSessionId: string) {
    const guestCart = await this.prisma.cart.findUnique({
      where: { guestSessionId },
      include: { items: true },
    });

    if (!guestCart || guestCart.items.length === 0) {
      return this.getCart(userId);
    }

    const userCart = await this.getOrCreateCart(userId);

    for (const item of guestCart.items) {
      await this.prisma.cartItem.upsert({
        where: {
          cartId_productId: {
            cartId: userCart.id,
            productId: item.productId,
          },
        },
        update: {
          quantity: { increment: item.quantity },
        },
        create: {
          cartId: userCart.id,
          productId: item.productId,
          quantity: item.quantity,
          delivery: item.delivery,
        },
      });
    }

    await this.prisma.cart.delete({ where: { id: guestCart.id } });
    return this.getCart(userId);
  }
}
