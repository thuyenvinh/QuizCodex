import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './common/prisma.service';
import { DashboardModule } from './dashboard/dashboard.module';
import { DanhMucModule } from './danh-muc/danh-muc.module';
import { QuanLyCauHoiModule } from './quan-ly-cau-hoi/quan-ly-cau-hoi.module';
import { QuanLyKyThiModule } from './quan-ly-ky-thi/quan-ly-ky-thi.module';
import { KetQuaModule } from './ket-qua/ket-qua.module';
import { ExcelModule } from './excel/excel.module';
import { NhatKyModule } from './nhat-ky/nhat-ky.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    DashboardModule,
    DanhMucModule,
    QuanLyCauHoiModule,
    QuanLyKyThiModule,
    KetQuaModule,
    ExcelModule,
    NhatKyModule,
  ],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
