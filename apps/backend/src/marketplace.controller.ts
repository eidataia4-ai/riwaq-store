import { Body, Controller, Get, Headers, Post, BadRequestException, UnauthorizedException, ConflictException } from '@nestjs/common';
import { createHash, randomBytes } from 'crypto';
import { PrismaService } from './prisma/prisma.service';

const hashKey = (value: string) => createHash('sha256').update(value).digest('hex');
const slugify = (value: string) => value.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 55) || 'item';
const restrictedListingPattern = /(?:\b(?:firearm|gun|ammunition|weapon|knife|taser|pepper spray|narcotic|drug|cannabis|marijuana|alcohol|tobacco|vape|betting|casino|gambling)\b|سلاح|أسلحة|ذخيرة|مخدرات|كحول|خمور|تبغ|سجائر|مراهنات|قمار)/i;

@Controller()
export class MarketplaceController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('products')
  async products() {
    return this.prisma.product.findMany({
      where: { isPublished: true, isDeleted: false, OR: [{ vendorId: null }, { vendor: { status: 'ACTIVE' } }] },
      include: { category: true, images: { orderBy: { sortOrder: 'asc' } }, vendor: { select: { id: true, name: true, slug: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Get('categories')
  async categories() {
    return this.prisma.category.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
  }

  // Seller accounts are activated immediately. The API key is shown only once.
  @Post('vendors/register')
  async registerVendor(@Body() body: any) {
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim().toLowerCase();
    if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestException('أدخل اسم متجر وبريدًا إلكترونيًا صحيحًا.');
    }
    const existing = await this.prisma.vendor.findUnique({ where: { email } });
    if (existing) throw new ConflictException('هذا البريد مسجل بالفعل.');
    const apiKey = randomBytes(32).toString('hex');
    const baseSlug = slugify(name);
    const vendor = await this.prisma.vendor.create({
      data: {
        name,
        email,
        phone: body?.phone ? String(body.phone).slice(0, 30) : null,
        slug: baseSlug + '-' + randomBytes(3).toString('hex'),
        apiKeyHash: hashKey(apiKey),
        status: 'ACTIVE',
      },
      select: { id: true, name: true, slug: true, email: true, status: true, createdAt: true },
    });
    return { vendor, apiKey, message: 'حساب البائع مفعل فورًا. احتفظ بمفتاح البائع في مكان آمن؛ لن يظهر مرة أخرى.' };
  }

  // Any active seller can publish directly. No owner approval step.
  @Post('vendors/products')
  async createProduct(@Headers('x-vendor-key') apiKey: string, @Body() body: any) {
    if (!apiKey) throw new UnauthorizedException('مفتاح البائع مطلوب.');
    const vendor = await this.prisma.vendor.findFirst({ where: { apiKeyHash: hashKey(apiKey), status: 'ACTIVE' } });
    if (!vendor) throw new UnauthorizedException('مفتاح البائع غير صحيح أو الحساب موقوف.');

    const name = String(body?.name || '').trim();
    const categoryId = String(body?.categoryId || '').trim();
    const price = Number(body?.price);
    if (name.length < 2 || name.length > 180 || !categoryId || !Number.isFinite(price) || price <= 0) {
      throw new BadRequestException('أدخل اسم المنتج والقسم وسعرًا صحيحًا أكبر من صفر.');
    }
    const category = await this.prisma.category.findUnique({ where: { id: categoryId } });
    if (!category || !category.isActive) throw new BadRequestException('القسم غير متاح.');
    const listingText = [name, String(body?.description || ''), category.name].join(' ');
    if (restrictedListingPattern.test(listingText)) {
      throw new BadRequestException('هذا النوع من المنتجات غير مسموح بعرضه على المنصة.');
    }
    const slug = slugify(name) + '-' + randomBytes(4).toString('hex');
    const sku = 'NV-' + randomBytes(6).toString('hex').toUpperCase();
    const imageUrls = Array.isArray(body?.images) ? body.images.slice(0, 8).filter((v: unknown) => typeof v === 'string' && /^https:\/\//i.test(v)) : [];
    return this.prisma.product.create({
      data: {
        name,
        slug,
        sku,
        description: body?.description ? String(body.description).slice(0, 5000) : null,
        price,
        categoryId,
        vendorId: vendor.id,
        isPublished: true,
        images: { create: imageUrls.map((url: string, index: number) => ({ url, sortOrder: index })) },
      },
      include: { category: true, images: true, vendor: { select: { id: true, name: true, slug: true } } },
    });
  }
}
