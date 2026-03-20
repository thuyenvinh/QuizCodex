import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { NhatKyController } from './nhat-ky.controller';
import { NhatKyService } from './nhat-ky.service';

@Module({
  controllers: [NhatKyController],
  providers: [NhatKyService, PrismaService],
})
export class NhatKyModule {}
