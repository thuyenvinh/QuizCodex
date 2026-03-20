import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class NhatKyService {
  constructor(private readonly prisma: PrismaService) {}

  nhatKyHeThong() {
    return this.prisma.nhatKyHeThong.findMany({ include: { nguoi_dung: true }, orderBy: { thoi_gian_thuc_hien: 'desc' } });
  }

  nhatKyNhapExcel() {
    return this.prisma.nhatKyNhapExcel.findMany({ orderBy: { thuc_hien_luc: 'desc' } });
  }

  nhatKyXuatExcel() {
    return this.prisma.nhatKyXuatExcel.findMany({ orderBy: { thuc_hien_luc: 'desc' } });
  }
}
