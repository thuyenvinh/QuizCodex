import { Injectable } from '@nestjs/common';
import ExcelJS from 'exceljs';
import { trang_thai_export_enum, trang_thai_import_enum } from '@prisma/client';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class ExcelService {
  constructor(private readonly prisma: PrismaService) {}

  async taoTapTinCauHoi(du_lieu: Array<Record<string, any>>) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Cau hoi');
    worksheet.columns = [
      { header: 'Mã câu hỏi', key: 'ma_cau_hoi', width: 15 },
      { header: 'Môn học', key: 'mon_hoc', width: 20 },
      { header: 'Loại câu hỏi', key: 'loai_cau_hoi', width: 25 },
      { header: 'Nội dung', key: 'noi_dung_cau_hoi', width: 50 },
      { header: 'Đáp án đúng', key: 'dap_an_dung', width: 20 },
    ];

    du_lieu.forEach((item) => {
      worksheet.addRow({
        ma_cau_hoi: item.ma_cau_hoi.toString(),
        mon_hoc: item.mon_hoc.ten_mon_hoc,
        loai_cau_hoi: item.loai_cau_hoi.ten_loai_cau_hoi,
        noi_dung_cau_hoi: item.noi_dung_cau_hoi,
        dap_an_dung: item.lua_chon_cau_hoi.find((lua_chon: any) => lua_chon.la_dap_an_dung)?.ky_hieu_lua_chon ?? 'Tự luận',
      });
    });

    return workbook.xlsx.writeBuffer();
  }

  async nhapTuBuffer(loai_du_lieu: 'hoc_sinh' | 'giao_vien' | 'lop_hoc' | 'cau_hoi', tep: Buffer, ma_nguoi_dung_thuc_hien?: bigint) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(tep);
    const worksheet = workbook.worksheets[0];
    const dong_tieu_de = worksheet.getRow(1).values as Array<string>;
    const tieu_de = dong_tieu_de.slice(1).map((item) => String(item));
    const du_lieu = worksheet.getRows(2, worksheet.rowCount - 1) ?? [];
    let so_dong_hop_le = 0;
    const loi: string[] = [];

    for (const dong of du_lieu) {
      const ban_ghi: Record<string, string> = {};
      tieu_de.forEach((cot, index) => {
        ban_ghi[cot] = String(dong.getCell(index + 1).text ?? '').trim();
      });

      try {
        if (loai_du_lieu === 'hoc_sinh') {
          if (!ban_ghi.ma_hoc_sinh_noi_bo || !ban_ghi.ho_ten || !ban_ghi.ma_lop_hoc) throw new Error('Thiếu cột bắt buộc');
          await this.prisma.hocSinh.create({ data: { ma_hoc_sinh_noi_bo: ban_ghi.ma_hoc_sinh_noi_bo, ho_ten: ban_ghi.ho_ten, email: ban_ghi.email || null, ma_lop_hoc: BigInt(ban_ghi.ma_lop_hoc) } });
        }
        if (loai_du_lieu === 'giao_vien') {
          if (!ban_ghi.ma_giao_vien_noi_bo || !ban_ghi.ho_ten) throw new Error('Thiếu cột bắt buộc');
          const nguoi_dung = await this.prisma.nguoiDung.create({
            data: {
              ten_dang_nhap: ban_ghi.ten_dang_nhap || ban_ghi.ma_giao_vien_noi_bo.toLowerCase(),
              mat_khau_bam: '$2b$10$Vudr4M2Q5bM8ec8Qj4TIc.FQ7ttYVOlJawVSxGInxjeRGna43EIBa',
              ho_ten: ban_ghi.ho_ten,
              email: ban_ghi.email || null,
            },
          });
          await this.prisma.giaoVien.create({ data: { ma_nguoi_dung: nguoi_dung.ma_nguoi_dung, ma_giao_vien_noi_bo: ban_ghi.ma_giao_vien_noi_bo, ho_ten: ban_ghi.ho_ten, email: ban_ghi.email || null } });
        }
        if (loai_du_lieu === 'lop_hoc') {
          if (!ban_ghi.ten_lop_hoc || !ban_ghi.ma_nam_hoc || !ban_ghi.ma_khoi_lop) throw new Error('Thiếu cột bắt buộc');
          await this.prisma.lopHoc.create({ data: { ten_lop_hoc: ban_ghi.ten_lop_hoc, ma_nam_hoc: BigInt(ban_ghi.ma_nam_hoc), ma_khoi_lop: BigInt(ban_ghi.ma_khoi_lop) } });
        }
        if (loai_du_lieu === 'cau_hoi') {
          if (!ban_ghi.ma_mon_hoc || !ban_ghi.ma_muc_do_nhan_thuc || !ban_ghi.ma_loai_cau_hoi || !ban_ghi.noi_dung_cau_hoi) throw new Error('Thiếu cột bắt buộc');
          await this.prisma.cauHoi.create({ data: { ma_mon_hoc: BigInt(ban_ghi.ma_mon_hoc), ma_muc_do_nhan_thuc: BigInt(ban_ghi.ma_muc_do_nhan_thuc), ma_loai_cau_hoi: BigInt(ban_ghi.ma_loai_cau_hoi), noi_dung_cau_hoi: ban_ghi.noi_dung_cau_hoi, diem_mac_dinh: Number(ban_ghi.diem_mac_dinh || 1) } });
        }
        so_dong_hop_le += 1;
      } catch (error) {
        loi.push(`Dòng ${dong.number}: ${(error as Error).message}`);
      }
    }

    await this.prisma.nhatKyNhapExcel.create({
      data: {
        ten_tap_tin: `${loai_du_lieu}.xlsx`,
        loai_du_lieu,
        tong_so_dong: du_lieu.length,
        so_dong_hop_le,
        so_dong_loi: loi.length,
        trang_thai: loi.length === 0 ? trang_thai_import_enum.THANH_CONG : so_dong_hop_le > 0 ? trang_thai_import_enum.MOT_PHAN : trang_thai_import_enum.CO_LOI,
        noi_dung_loi_tom_tat: loi.slice(0, 5).join('; '),
        ma_nguoi_dung_thuc_hien,
      },
    });

    return { tong_so_dong: du_lieu.length, so_dong_hop_le, so_dong_loi: loi.length, loi };
  }

  async taoMauNhapHocSinh() {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Mau hoc sinh');
    worksheet.addRow(['ma_hoc_sinh_noi_bo', 'ho_ten', 'email', 'ma_lop_hoc']);
    worksheet.addRow(['HS021', 'Nguyễn Văn Mới', 'hs021@truonghoc.vn', '1']);
    return workbook.xlsx.writeBuffer();
  }

  async ghiNhatKyXuat(loai_du_lieu: string, ten_tap_tin: string, so_ban_ghi: number, ma_nguoi_dung_thuc_hien?: bigint) {
    await this.prisma.nhatKyXuatExcel.create({
      data: { loai_du_lieu, ten_tap_tin, so_ban_ghi, trang_thai: trang_thai_export_enum.THANH_CONG, ma_nguoi_dung_thuc_hien },
    });
  }
}
