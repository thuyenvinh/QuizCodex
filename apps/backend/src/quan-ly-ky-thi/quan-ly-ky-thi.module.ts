import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { QuanLyKyThiController } from './quan-ly-ky-thi.controller';
import { QuanLyKyThiService } from './quan-ly-ky-thi.service';

@Module({
  controllers: [QuanLyKyThiController],
  providers: [QuanLyKyThiService, PrismaService],
})
export class QuanLyKyThiModule {}
