import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async thongKeTongQuan() {
    const [so_ky_thi, so_hoc_sinh, so_giao_vien, so_cau_hoi, so_luot_thi] = await Promise.all([
      this.prisma.kyThi.count(),
      this.prisma.hocSinh.count(),
      this.prisma.giaoVien.count(),
      this.prisma.cauHoi.count(),
      this.prisma.luotThi.count(),
    ]);

    const danh_sach_tham_du = await this.prisma.thiSinhKyThi.findMany({
      select: { ma_thi_sinh_ky_thi: true, luot_thi: { select: { ma_luot_thi: true }, take: 1 } },
    });
    const so_hoc_sinh_da_thi = danh_sach_tham_du.filter((item) => item.luot_thi.length > 0).length;

    return {
      so_ky_thi,
      so_hoc_sinh,
      so_giao_vien,
      so_cau_hoi,
      so_luot_thi,
      so_hoc_sinh_da_thi,
      so_hoc_sinh_chua_thi: danh_sach_tham_du.length - so_hoc_sinh_da_thi,
    };
  }
}
