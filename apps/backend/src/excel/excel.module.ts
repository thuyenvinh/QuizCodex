import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { ExcelController } from './excel.controller';
import { ExcelService } from './excel.service';

@Module({
  controllers: [ExcelController],
  providers: [ExcelService, PrismaService],
  exports: [ExcelService],
})
export class ExcelModule {}
