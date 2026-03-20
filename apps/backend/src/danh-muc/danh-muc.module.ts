import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { DanhMucController } from './danh-muc.controller';
import { DanhMucService } from './danh-muc.service';

@Module({
  controllers: [DanhMucController],
  providers: [DanhMucService, PrismaService],
})
export class DanhMucModule {}
