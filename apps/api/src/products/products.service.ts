import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const {
      images,
      benefits,
      ingredients,
      timeBasedBenefits,
      ...productData
    } = createProductDto;

    return this.prisma.product.create({
      data: {
        ...productData,
        images: {
          create: images || [],
        },
        benefits: {
          create: benefits || [],
        },
        ingredients: {
          create: ingredients || [],
        },
        timeBasedBenefits: {
          create: timeBasedBenefits || [],
        },
      },
      include: {
        category: true,
        images: true,
        benefits: true,
        ingredients: true,
        timeBasedBenefits: true,
      },
    });
  }

  async findAll() {
    return this.prisma.product.findMany({
      include: {
        category: true,
        images: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOneBySlug(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        images: true,
        benefits: true,
        ingredients: true,
        timeBasedBenefits: true,
      },
    });

    if (!product) {
      throw new NotFoundException(`Product with slug ${slug} not found`);
    }

    return product;
  }
}
