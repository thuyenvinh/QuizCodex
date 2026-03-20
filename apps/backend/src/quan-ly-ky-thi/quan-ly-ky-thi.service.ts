import { Injectable, NotFoundException } from '@nestjs/common';
import { trang_thai_chung, trang_thai_luot_thi_enum } from '@prisma/client';
import { PrismaService } from '../common/prisma.service';
import { CapNhatTrangThaiKyThiDto, GanThiSinhDto, SinhDeThiDto, TaoKyThiDto } from './quan-ly-ky-thi.dto';

@Injectable()
export class QuanLyKyThiService {
  constructor(private readonly prisma: PrismaService) {}

  danhSach() {
    return this.prisma.kyThi.findMany({
      include: {
        nam_hoc: true,
        hoc_ky: true,
        mon_hoc: true,
        lop_hoc: true,
        mau_cau_truc_de: true,
        thi_sinh_ky_thi: true,
      },
      orderBy: { ma_ky_thi: 'desc' },
    });
  }

  tao(dto: TaoKyThiDto, ma_giao_vien_tao: bigint) {
    return this.prisma.kyThi.create({
      data: {
        ten_ky_thi: dto.ten_ky_thi,
        ma_nam_hoc: BigInt(dto.ma_nam_hoc),
        ma_hoc_ky: BigInt(dto.ma_hoc_ky),
        ma_mon_hoc: BigInt(dto.ma_mon_hoc),
        ma_lop_hoc: BigInt(dto.ma_lop_hoc),
        ma_mau_cau_truc_de: BigInt(dto.ma_mau_cau_truc_de),
        ma_giao_vien_tao,
        thoi_gian_mo: new Date(dto.thoi_gian_mo),
        thoi_gian_dong: new Date(dto.thoi_gian_dong),
        thoi_gian_lam_bai_phut: dto.thoi_gian_lam_bai_phut,
        so_lan_thi_toi_da: dto.so_lan_thi_toi_da,
        cach_lay_ket_qua_cuoi: dto.cach_lay_ket_qua_cuoi,
        cho_phep_xem_lai: dto.cho_phep_xem_lai ?? true,
      },
    });
  }

  async ganThiSinh(ma_ky_thi: bigint, dto: GanThiSinhDto) {
    const ky_thi = await this.prisma.kyThi.findUnique({ where: { ma_ky_thi } });
    if (!ky_thi) throw new NotFoundException('Không tìm thấy kỳ thi.');

    await this.prisma.thiSinhKyThi.deleteMany({ where: { ma_ky_thi } });
    return this.prisma.thiSinhKyThi.createMany({
      data: dto.ma_hoc_sinh.map((ma_hoc_sinh) => ({ ma_ky_thi, ma_hoc_sinh: BigInt(ma_hoc_sinh), ma_lop_hoc: ky_thi.ma_lop_hoc })),
    });
  }

  async sinhDeThi(ma_ky_thi: bigint, dto: SinhDeThiDto) {
    const ky_thi = await this.prisma.kyThi.findUnique({ where: { ma_ky_thi }, include: { mau_cau_truc_de: true } });
    if (!ky_thi) throw new NotFoundException('Không tìm thấy kỳ thi.');

    const ngan_hang = await this.prisma.cauHoi.findMany({ where: { ma_mon_hoc: ky_thi.ma_mon_hoc, trang_thai: trang_thai_chung.HOAT_DONG } });
    const tong_so_cau = ky_thi.mau_cau_truc_de.tong_so_cau;

    for (let i = 0; i < dto.so_de_can_tao; i += 1) {
      const de_thi = await this.prisma.deThi.create({
        data: {
          ma_ky_thi,
          ma_de: `${ky_thi.ma_ky_thi}-${String(i + 1).padStart(2, '0')}`,
          ten_de_thi: `Đề thi số ${i + 1}`,
          thu_tu_de: i + 1,
          tong_so_cau,
          tong_diem: ky_thi.mau_cau_truc_de.tong_diem,
        },
      });

      const duoc_chon = ngan_hang.slice(i, i + tong_so_cau);
      await this.prisma.cauHoiDeThi.createMany({
        data: duoc_chon.map((cau_hoi, index) => ({
          ma_de_thi: de_thi.ma_de_thi,
          ma_cau_hoi: cau_hoi.ma_cau_hoi,
          thu_tu_cau: index + 1,
          diem_cau_hoi: cau_hoi.diem_mac_dinh,
          bat_buoc_cham_tay: cau_hoi.ma_loai_cau_hoi === 2n,
        })),
      });
    }

    return { thong_bao: 'Sinh đề thi thành công.' };
  }

  capNhatTrangThai(ma_ky_thi: bigint, dto: CapNhatTrangThaiKyThiDto) {
    return this.prisma.kyThi.update({ where: { ma_ky_thi }, data: { trang_thai: dto.trang_thai } });
  }

  danhSachChamTuLuan() {
    return this.prisma.luotThi.findMany({
      where: { trang_thai: trang_thai_luot_thi_enum.DA_NOP, tep_tu_luan: { some: {} } },
      include: { hoc_sinh: true, ky_thi: true, tep_tu_luan: true, ket_qua_cham_tu_luan: true },
    });
  }
}
