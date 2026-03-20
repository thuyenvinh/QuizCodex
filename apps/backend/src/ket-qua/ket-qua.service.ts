import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { ChamTuLuanDto } from './ket-qua.dto';

@Injectable()
export class KetQuaService {
  constructor(private readonly prisma: PrismaService) {}

  async chamTuLuan(ma_luot_thi: bigint, ma_giao_vien_cham: bigint, dto: ChamTuLuanDto) {
    const luot_thi = await this.prisma.luotThi.findUnique({
      where: { ma_luot_thi },
      include: { ket_qua_cham_trac_nghiem: true },
    });
    if (!luot_thi) throw new NotFoundException('Không tìm thấy lượt thi.');

    const ket_qua_tu_luan = await this.prisma.ketQuaChamTuLuan.upsert({
      where: { ma_luot_thi },
      update: { diem_tu_luan: dto.diem_tu_luan, nhan_xet: dto.nhan_xet, ma_giao_vien_cham },
      create: { ma_luot_thi, ma_giao_vien_cham, diem_tu_luan: dto.diem_tu_luan, nhan_xet: dto.nhan_xet },
    });

    const diem_trac_nghiem = Number(luot_thi.ket_qua_cham_trac_nghiem?.diem_trac_nghiem ?? 0);
    const diem_tong_hop = diem_trac_nghiem + dto.diem_tu_luan;

    await this.prisma.ketQuaTongHop.upsert({
      where: { ma_ket_qua_tong_hop: ma_luot_thi },
      update: { diem_tu_luan: dto.diem_tu_luan, diem_tong_hop, cap_nhat_luc: new Date() },
      create: {
        ma_ket_qua_tong_hop: ma_luot_thi,
        ma_ky_thi: luot_thi.ma_ky_thi,
        ma_hoc_sinh: luot_thi.ma_hoc_sinh,
        ma_luot_thi,
        diem_trac_nghiem,
        diem_tu_luan: dto.diem_tu_luan,
        diem_tong_hop,
        la_ket_qua_cuoi: true,
      },
    });

    return ket_qua_tu_luan;
  }

  ketQuaTheoHocSinh(ma_hoc_sinh: bigint) {
    return this.prisma.ketQuaTongHop.findMany({
      where: { ma_hoc_sinh },
      include: { ky_thi: true, luot_thi: true },
      orderBy: { cap_nhat_luc: 'desc' },
    });
  }

  ketQuaTheoLop(ma_lop_hoc: bigint) {
    return this.prisma.ketQuaTongHop.findMany({
      where: { hoc_sinh: { ma_lop_hoc } },
      include: { hoc_sinh: true, ky_thi: true },
    });
  }

  thongKePhoDiem(ma_ky_thi: bigint) {
    return this.prisma.$queryRaw`
      select width_bucket(cast(diem_tong_hop as numeric), 0, 10, 5) as nhom_diem, count(*)::int as so_luong
      from ket_qua_tong_hop
      where ma_ky_thi = ${ma_ky_thi} and la_ket_qua_cuoi = true
      group by nhom_diem
      order by nhom_diem
    `;
  }

  tyLeDungSaiCauHoi(ma_ky_thi: bigint) {
    return this.prisma.$queryRaw`
      select ctdt.ma_cau_hoi, count(case when ctl.la_dung = true then 1 end)::int as so_lan_dung,
             count(case when ctl.la_dung = false then 1 end)::int as so_lan_sai
      from cau_hoi_de_thi ctdt
      left join cau_tra_loi ctl on ctl.ma_cau_hoi_de_thi = ctdt.ma_cau_hoi_de_thi
      left join de_thi dt on dt.ma_de_thi = ctdt.ma_de_thi
      where dt.ma_ky_thi = ${ma_ky_thi}
      group by ctdt.ma_cau_hoi
      order by ctdt.ma_cau_hoi
    `;
  }
}
