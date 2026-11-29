import { Body, Controller, Delete, Get, Headers, Param, Patch, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { createHash, timingSafeEqual } from 'crypto';
import { PrismaService } from './prisma/prisma.service';

const digest = (value: string) => createHash('sha256').update(value).digest();

@Controller('admin')
export class AdminController {
  constructor(private readonly prisma: PrismaService) {}

  private authorize(key?: string) {
    const expected = process.env.ADMIN_PASSWORD || '';
    if (!key || expected.length < 32) throw new UnauthorizedException('مفتاح الإدارة غير مضبوط أو غير صحيح.');
    const a = digest(key);
    const b = digest(expected);
    if (!timingSafeEqual(a, b)) throw new UnauthorizedException('مفتاح الإدارة غير صحيح.');
  }

  @Get('overview')
  async overview(@Headers('x-admin-key') key: string) {
    this.authorize(key);
    const [products, vendors, activeVendors, categories, publishedProducts, suspendedVendors, customers, activeCustomers] = await Promise.all([
      this.prisma.product.count({ where: { isDeleted: false } }),
      this.prisma.vendor.count(),
      this.prisma.vendor.count({ where: { status: 'ACTIVE' } }),
      this.prisma.category.count({ where: { isActive: true } }),
      this.prisma.product.count({ where: { isPublished: true, isDeleted: false } }),
      this.prisma.vendor.count({ where: { status: 'SUSPENDED' } }),
      this.prisma.user.count({ where: { role: 'CUSTOMER' } }),
      this.prisma.user.count({ where: { role: 'CUSTOMER', isActive: true } }),
    ]);
    return { products, vendors, activeVendors, categories, publishedProducts, suspendedVendors, customers, activeCustomers };
  }

  @Get('users')
  async users(@Headers('x-admin-key') key: string) {
    this.authorize(key);
    return this.prisma.user.findMany({
      where: { role: 'CUSTOMER' },
      select: { id: true, name: true, email: true, phone: true, role: true, isActive: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
      take: 250,
    });
  }

  @Get('vendors')
  async vendors(@Headers('x-admin-key') key: string) {
    this.authorize(key);
    return this.prisma.vendor.findMany({
      select: { id: true, name: true, email: true, phone: true, slug: true, status: true, createdAt: true, _count: { select: { products: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Get('products')
  async products(@Headers('x-admin-key') key: string) {
    this.authorize(key);
    return this.prisma.product.findMany({
      where: { isDeleted: false },
      include: { category: { select: { id: true, name: true } }, vendor: { select: { id: true, name: true, email: true } }, images: { orderBy: { sortOrder: 'asc' }, take: 1 } },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
  }

  @Patch('vendors/:id/status')
  async setVendorStatus(@Headers('x-admin-key') key: string, @Param('id') id: string, @Body() body: any) {
    this.authorize(key);
    const status = body?.status;
    if (!['ACTIVE', 'SUSPENDED'].includes(status)) throw new NotFoundException('حالة البائع غير صحيحة.');
    const vendor = await this.prisma.vendor.findUnique({ where: { id }, select: { id: true } });
    if (!vendor) throw new NotFoundException('البائع غير موجود.');
    return this.prisma.vendor.update({ where: { id }, data: { status }, select: { id: true, name: true, status: true } });
  }

  @Patch('products/:id/publish')
  async setProductPublished(@Headers('x-admin-key') key: string, @Param('id') id: string, @Body() body: any) {
    this.authorize(key);
    if (typeof body?.isPublished !== 'boolean') throw new NotFoundException('قيمة النشر غير صحيحة.');
    const product = await this.prisma.product.findFirst({ where: { id, isDeleted: false }, select: { id: true } });
    if (!product) throw new NotFoundException('المنتج غير موجود.');
    return this.prisma.product.update({ where: { id }, data: { isPublished: body.isPublished }, select: { id: true, name: true, isPublished: true } });
  }

  @Delete('products/:id')
  async deleteProduct(@Headers('x-admin-key') key: string, @Param('id') id: string) {
    this.authorize(key);
    const product = await this.prisma.product.findFirst({ where: { id, isDeleted: false }, select: { id: true, name: true } });
    if (!product) throw new NotFoundException('الإعلان غير موجود أو محذوف بالفعل.');
    await this.prisma.product.update({ where: { id }, data: { isDeleted: true, isPublished: false } });
    return { id: product.id, name: product.name, deleted: true };
  }
}
