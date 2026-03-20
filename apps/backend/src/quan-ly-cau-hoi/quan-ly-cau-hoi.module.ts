import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { ExcelService } from '../excel/excel.service';
import { QuanLyCauHoiController } from './quan-ly-cau-hoi.controller';
import { QuanLyCauHoiService } from './quan-ly-cau-hoi.service';

@Module({
  controllers: [QuanLyCauHoiController],
  providers: [QuanLyCauHoiService, PrismaService, ExcelService],
})
export class QuanLyCauHoiModule {}
