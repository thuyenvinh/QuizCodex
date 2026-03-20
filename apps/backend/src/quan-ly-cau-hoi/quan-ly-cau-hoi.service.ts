import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { ExcelService } from '../excel/excel.service';
import { TaoCauHoiDto, TruyVanCauHoiDto } from './quan-ly-cau-hoi.dto';

@Injectable()
export class QuanLyCauHoiService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly excelService: ExcelService,
  ) {}

  async danhSach(truy_van: TruyVanCauHoiDto) {
    const where = {
      ...(truy_van.tim_kiem
        ? {
            noi_dung_cau_hoi: {
              contains: truy_van.tim_kiem,
              mode: 'insensitive' as const,
            },
          }
        : {}),
      ...(truy_van.ma_mon_hoc ? { ma_mon_hoc: BigInt(truy_van.ma_mon_hoc) } : {}),
      ...(truy_van.ma_loai_cau_hoi ? { ma_loai_cau_hoi: BigInt(truy_van.ma_loai_cau_hoi) } : {}),
    };

    const [du_lieu, tong_so] = await Promise.all([
      this.prisma.cauHoi.findMany({
        where,
        include: {
          mon_hoc: true,
          phan_mon: true,
          chu_de: true,
          muc_do_nhan_thuc: true,
          loai_cau_hoi: true,
          lua_chon_cau_hoi: true,
        },
        skip: ((truy_van.trang ?? 1) - 1) * (truy_van.kich_thuoc_trang ?? 10),
        take: truy_van.kich_thuoc_trang ?? 10,
        orderBy: { ma_cau_hoi: 'desc' },
      }),
      this.prisma.cauHoi.count({ where }),
    ]);

    return { du_lieu, phan_trang: { tong_so, trang: truy_van.trang ?? 1, kich_thuoc_trang: truy_van.kich_thuoc_trang ?? 10 } };
  }

  async tao(dto: TaoCauHoiDto, ma_giao_vien_tao?: bigint) {
    return this.prisma.cauHoi.create({
      data: {
        ma_mon_hoc: BigInt(dto.ma_mon_hoc),
        ma_phan_mon: dto.ma_phan_mon ? BigInt(dto.ma_phan_mon) : null,
        ma_chu_de: dto.ma_chu_de ? BigInt(dto.ma_chu_de) : null,
        ma_muc_do_nhan_thuc: BigInt(dto.ma_muc_do_nhan_thuc),
        ma_loai_cau_hoi: BigInt(dto.ma_loai_cau_hoi),
        ma_giao_vien_tao,
        noi_dung_cau_hoi: dto.noi_dung_cau_hoi,
        huong_dan_lam_bai: dto.huong_dan_lam_bai,
        dap_an_tu_luan_goi_y: dto.dap_an_tu_luan_goi_y,
        diem_mac_dinh: dto.diem_mac_dinh,
        lua_chon_cau_hoi: dto.lua_chon.length
          ? { createMany: { data: dto.lua_chon.map((item, index) => ({ ...item, thu_tu_hien_thi: index + 1 })) } }
          : undefined,
      },
      include: { lua_chon_cau_hoi: true },
    });
  }

  async capNhat(ma_cau_hoi: bigint, dto: TaoCauHoiDto) {
    await this.prisma.luaChonCauHoi.deleteMany({ where: { ma_cau_hoi } });
    return this.prisma.cauHoi.update({
      where: { ma_cau_hoi },
      data: {
        ma_mon_hoc: BigInt(dto.ma_mon_hoc),
        ma_phan_mon: dto.ma_phan_mon ? BigInt(dto.ma_phan_mon) : null,
        ma_chu_de: dto.ma_chu_de ? BigInt(dto.ma_chu_de) : null,
        ma_muc_do_nhan_thuc: BigInt(dto.ma_muc_do_nhan_thuc),
        ma_loai_cau_hoi: BigInt(dto.ma_loai_cau_hoi),
        noi_dung_cau_hoi: dto.noi_dung_cau_hoi,
        huong_dan_lam_bai: dto.huong_dan_lam_bai,
        dap_an_tu_luan_goi_y: dto.dap_an_tu_luan_goi_y,
        diem_mac_dinh: dto.diem_mac_dinh,
        lua_chon_cau_hoi: dto.lua_chon.length
          ? { createMany: { data: dto.lua_chon.map((item, index) => ({ ...item, thu_tu_hien_thi: index + 1 })) } }
          : undefined,
      },
      include: { lua_chon_cau_hoi: true },
    });
  }

  async xoa(ma_cau_hoi: bigint) {
    await this.prisma.luaChonCauHoi.deleteMany({ where: { ma_cau_hoi } });
    return this.prisma.cauHoi.delete({ where: { ma_cau_hoi } });
  }

  async xuatExcel() {
    const du_lieu = await this.prisma.cauHoi.findMany({ include: { mon_hoc: true, lua_chon_cau_hoi: true, loai_cau_hoi: true } });
    return this.excelService.taoTapTinCauHoi(du_lieu);
  }
}
