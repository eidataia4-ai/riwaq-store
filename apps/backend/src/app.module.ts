import { Module } from '@nestjs/common';
import { CatalogController } from './catalog.controller';
import { HealthController } from './health.controller';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [HealthController, CatalogController],
})
export class AppModule {}
