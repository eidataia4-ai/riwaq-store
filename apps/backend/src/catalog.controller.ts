import { Controller, Get, Query } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class CatalogController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('categories')
  async categories() {
    return this.prisma.category.findMany({
      where: { isActive: true },
      select: { id: true, name: true, slug: true, description: true, imageUrl: true },
      orderBy: { name: 'asc' },
    });
  }

  @Get('products')
  async products(
    @Query('category') category?: string,
    @Query('q') search?: string,
    @Query('limit') limit?: string,
  ) {
    const parsedLimit = Number.parseInt(limit ?? '24', 10);
    const take = Number.isFinite(parsedLimit) ? Math.min(Math.max(parsedLimit, 1), 60) : 24;
    const term = search?.trim();

    return this.prisma.product.findMany({
      where: {
        isPublished: true,
        ...(category ? { category: { slug: category, isActive: true } } : {}),
        ...(term ? { name: { contains: term, mode: 'insensitive' } } : {}),
      },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        sku: true,
        price: true,
        category: { select: { id: true, name: true, slug: true } },
        images: {
          select: { id: true, url: true, alt: true, sortOrder: true },
          orderBy: { sortOrder: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
      take,
    });
  }
}
