import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import {
  CreateUserDto,
  UpdateUserDto,
  UserQueryDto,
  CreateAddressDto,
  UpdateAddressDto,
} from './dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinary: CloudinaryService,
  ) {}

  async findAll(query: UserQueryDto) {
    const {
      page = 1,
      limit = 15,
      search,
      role,
      sortBy = 'createdAt',
      order = 'desc',
    } = query;

    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {};

    if (role) {
      where.role = role;
    }

    if (search && search.trim()) {
      const s = search.trim();
      where.OR = [
        { email: { contains: s, mode: 'insensitive' } },
        { firstName: { contains: s, mode: 'insensitive' } },
        { lastName: { contains: s, mode: 'insensitive' } },
      ];
    }

    const orderBy: Prisma.UserOrderByWithRelationInput = {
      [sortBy]: order,
    };

    const [total, users] = await Promise.all([
      this.prisma.user.count({ where }),
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          avatar: true,
          role: true,
          isVerified: true,
          verifiedAt: true,
          createdAt: true,
          updatedAt: true,
          _count: {
            select: {
              orders: true,
              addresses: true,
              reviews: true,
            },
          },
          addresses: {
            where: { isDefault: true },
            take: 1,
          },
        },
      }),
    ]);

    const formattedUsers = users.map((u) => {
      const defaultAddr = u.addresses[0];
      const addressString = defaultAddr
        ? `${defaultAddr.city}, ${defaultAddr.state || defaultAddr.country}`
        : u._count.addresses > 0
          ? `${u._count.addresses} address${u._count.addresses > 1 ? 'es' : ''}`
          : 'No address';

      return {
        id: u.id,
        email: u.email,
        firstName: u.firstName,
        lastName: u.lastName,
        name: [u.firstName, u.lastName].filter(Boolean).join(' ') || u.email,
        avatar: u.avatar,
        role: u.role,
        isVerified: u.isVerified,
        verifiedAt: u.verifiedAt,
        ordersCount: u._count.orders,
        addressesCount: u._count.addresses,
        reviewsCount: u._count.reviews,
        primaryAddress: addressString,
        createdAt: u.createdAt,
        updatedAt: u.updatedAt,
      };
    });

    const totalPages = Math.ceil(total / limit);

    return {
      data: formattedUsers,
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
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        addresses: {
          orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
        },
        orders: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: {
            items: {
              include: {
                product: {
                  select: {
                    id: true,
                    title: true,
                    slug: true,
                    thumbnailImage: true,
                  },
                },
              },
            },
            payment: true,
          },
        },
        reviews: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: {
            product: {
              select: {
                id: true,
                title: true,
                slug: true,
              },
            },
          },
        },
        _count: {
          select: {
            orders: true,
            addresses: true,
            reviews: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const { password: _, ...safeUser } = user;
    return {
      ...safeUser,
      name: [user.firstName, user.lastName].filter(Boolean).join(' ') || user.email,
    };
  }

  async create(dto: CreateUserDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existing) {
      throw new BadRequestException('User with this email already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(dto.password, salt);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        firstName: dto.firstName,
        lastName: dto.lastName,
        role: dto.role,
        avatar: dto.avatar,
        isVerified: true,
        verifiedAt: new Date(),
      },
    });

    const { password: _, ...safeUser } = user;
    return safeUser;
  }

  async update(id: string, dto: UpdateUserDto) {
    const existing = await this.prisma.user.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    if (dto.email && dto.email !== existing.email) {
      const emailTaken = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });
      if (emailTaken) {
        throw new BadRequestException('Email already in use');
      }
    }

    const data: Prisma.UserUpdateInput = {
      email: dto.email,
      firstName: dto.firstName,
      lastName: dto.lastName,
      role: dto.role,
      avatar: dto.avatar,
      isVerified: dto.isVerified,
    };

    if (dto.password) {
      const salt = await bcrypt.genSalt(10);
      data.password = await bcrypt.hash(dto.password, salt);
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data,
    });

    const { password: _, ...safeUser } = updated;
    return {
      ...safeUser,
      name: [updated.firstName, updated.lastName].filter(Boolean).join(' ') || updated.email,
    };
  }

  async remove(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    await this.prisma.user.delete({ where: { id } });
    return { message: 'User deleted successfully' };
  }

  async uploadAvatar(id: string, file: Express.Multer.File) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const result = await this.cloudinary.uploadFile(file, 'avatars');

    const updated = await this.prisma.user.update({
      where: { id },
      data: { avatar: result.secure_url },
    });

    return {
      url: result.secure_url,
      user: {
        id: updated.id,
        email: updated.email,
        avatar: updated.avatar,
      },
    };
  }

  // ── Address Sub-Resource ────────────────────────────────────

  async getAddresses(userId: string) {
    return this.prisma.address.findMany({
      where: { userId },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async addAddress(userId: string, dto: CreateAddressDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    if (dto.isDefault) {
      await this.prisma.address.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    const count = await this.prisma.address.count({ where: { userId } });

    return this.prisma.address.create({
      data: {
        userId,
        label: dto.label || 'Home',
        street: dto.street,
        city: dto.city,
        state: dto.state,
        zip: dto.zip,
        country: dto.country || 'US',
        isDefault: dto.isDefault ?? count === 0,
      },
    });
  }

  async updateAddress(userId: string, addressId: string, dto: UpdateAddressDto) {
    const address = await this.prisma.address.findFirst({
      where: { id: addressId, userId },
    });

    if (!address) {
      throw new NotFoundException('Address not found for this user');
    }

    if (dto.isDefault) {
      await this.prisma.address.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return this.prisma.address.update({
      where: { id: addressId },
      data: {
        label: dto.label,
        street: dto.street,
        city: dto.city,
        state: dto.state,
        zip: dto.zip,
        country: dto.country,
        isDefault: dto.isDefault,
      },
    });
  }

  async deleteAddress(userId: string, addressId: string) {
    const address = await this.prisma.address.findFirst({
      where: { id: addressId, userId },
    });

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    await this.prisma.address.delete({ where: { id: addressId } });
    return { message: 'Address deleted successfully' };
  }

  async getStats() {
    const [totalUsers, admins, addresses, carts] = await Promise.all([
      this.prisma.user.count({ where: { role: 'USER' } }),
      this.prisma.user.count({ where: { role: 'ADMIN' } }),
      this.prisma.address.count(),
      this.prisma.cart.count(),
    ]);

    return {
      totalUsers,
      admins,
      savedAddresses: addresses,
      activeCarts: carts,
    };
  }
}
