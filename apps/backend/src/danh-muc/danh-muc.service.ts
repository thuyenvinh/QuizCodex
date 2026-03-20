import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { TruyVanDanhMucDto } from './danh-muc.dto';

const CAU_HINH_DANH_MUC: Record<string, { delegate: keyof PrismaService; truong_tim_kiem: string[] }> = {
  nam_hoc: { delegate: 'namHoc', truong_tim_kiem: ['ten_nam_hoc'] },
  hoc_ky: { delegate: 'hocKy', truong_tim_kiem: ['ten_hoc_ky'] },
  mon_hoc: { delegate: 'monHoc', truong_tim_kiem: ['ten_mon_hoc', 'ma'] },
  phan_mon: { delegate: 'phanMon', truong_tim_kiem: ['ten_phan_mon'] },
  khoi_lop: { delegate: 'khoiLop', truong_tim_kiem: ['ten_khoi_lop'] },
  lop_hoc: { delegate: 'lopHoc', truong_tim_kiem: ['ten_lop_hoc'] },
  giao_vien: { delegate: 'giaoVien', truong_tim_kiem: ['ho_ten', 'ma_giao_vien_noi_bo'] },
  hoc_sinh: { delegate: 'hocSinh', truong_tim_kiem: ['ho_ten', 'ma_hoc_sinh_noi_bo'] },
  chu_de: { delegate: 'chuDe', truong_tim_kiem: ['ten_chu_de'] },
  muc_do_nhan_thuc: { delegate: 'mucDoNhanThuc', truong_tim_kiem: ['ten_muc_do_nhan_thuc'] },
  loai_cau_hoi: { delegate: 'loaiCauHoi', truong_tim_kiem: ['ten_loai_cau_hoi'] },
};

@Injectable()
export class DanhMucService {
  constructor(private readonly prisma: PrismaService) {}

  layDelegate(ten_danh_muc: string) {
    const cau_hinh = CAU_HINH_DANH_MUC[ten_danh_muc];
    if (!cau_hinh) {
      throw new BadRequestException(`Danh mục ${ten_danh_muc} chưa được hỗ trợ.`);
    }
    return cau_hinh;
  }

  async danhSach(ten_danh_muc: string, truy_van: TruyVanDanhMucDto) {
    const { delegate, truong_tim_kiem } = this.layDelegate(ten_danh_muc);
    const where = truy_van.tim_kiem
      ? {
          OR: truong_tim_kiem.map((truong) => ({ [truong]: { contains: truy_van.tim_kiem, mode: 'insensitive' } })),
        }
      : {};

    const model = (this.prisma as any)[delegate] as any;
    const [du_lieu, tong_so] = await Promise.all([
      model.findMany({
        where,
        skip: ((truy_van.trang ?? 1) - 1) * (truy_van.kich_thuoc_trang ?? 10),
        take: truy_van.kich_thuoc_trang ?? 10,
        orderBy: { [truong_tim_kiem[0]]: 'asc' },
      }),
      model.count({ where }),
    ]);

    return { du_lieu, phan_trang: { tong_so, trang: truy_van.trang ?? 1, kich_thuoc_trang: truy_van.kich_thuoc_trang ?? 10 } };
  }

  async chiTiet(ten_danh_muc: string, ma: bigint) {
    const { delegate } = this.layDelegate(ten_danh_muc);
    const model = (this.prisma as any)[delegate] as any;
    return model.findFirstOrThrow({ where: { [`ma_${ten_danh_muc}`]: ma } });
  }

  async tao(ten_danh_muc: string, du_lieu: Record<string, unknown>) {
    const { delegate } = this.layDelegate(ten_danh_muc);
    return ((this.prisma as any)[delegate] as any).create({ data: du_lieu });
  }

  async capNhat(ten_danh_muc: string, ma: bigint, du_lieu: Record<string, unknown>) {
    const { delegate } = this.layDelegate(ten_danh_muc);
    const maTruong = `ma_${ten_danh_muc}`;
    return ((this.prisma as any)[delegate] as any).update({ where: { [maTruong]: ma }, data: du_lieu });
  }

  async xoa(ten_danh_muc: string, ma: bigint) {
    const { delegate } = this.layDelegate(ten_danh_muc);
    const maTruong = `ma_${ten_danh_muc}`;
    return ((this.prisma as any)[delegate] as any).delete({ where: { [maTruong]: ma } });
  }
}
