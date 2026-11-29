import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { PrismaModule } from './prisma/prisma.module';
import { MarketplaceController } from './marketplace.controller';

@Module({
  imports: [PrismaModule],
  controllers: [HealthController, MarketplaceController],
})
export class AppModule {}
