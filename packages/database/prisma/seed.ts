import { PrismaClient, gioi_tinh, ket_qua_cuoi_enum, loai_cau_hoi_enum, trang_thai_chung, trang_thai_export_enum, trang_thai_import_enum, trang_thai_ky_thi_enum, trang_thai_luot_thi_enum } from '@prisma/client';

const prisma = new PrismaClient();
const mat_khau_mac_dinh = '$2b$10$Vudr4M2Q5bM8ec8Qj4TIc.FQ7ttYVOlJawVSxGInxjeRGna43EIBa'; // Admin@123

async function main() {
  await prisma.nhatKyHeThong.deleteMany();
  await prisma.nhatKyXuatExcel.deleteMany();
  await prisma.nhatKyNhapExcel.deleteMany();
  await prisma.ketQuaTongHop.deleteMany();
  await prisma.ketQuaChamTuLuan.deleteMany();
  await prisma.ketQuaChamTracNghiem.deleteMany();
  await prisma.tepTuLuan.deleteMany();
  await prisma.cauTraLoi.deleteMany();
  await prisma.luotThi.deleteMany();
  await prisma.thiSinhKyThi.deleteMany();
  await prisma.cauHoiDeThi.deleteMany();
  await prisma.deThi.deleteMany();
  await prisma.kyThi.deleteMany();
  await prisma.chiTietMauCauTrucDe.deleteMany();
  await prisma.mauCauTrucDe.deleteMany();
  await prisma.tepDinhKemCauHoi.deleteMany();
  await prisma.luaChonCauHoi.deleteMany();
  await prisma.cauHoi.deleteMany();
  await prisma.loaiCauHoi.deleteMany();
  await prisma.mucDoNhanThuc.deleteMany();
  await prisma.chuDe.deleteMany();
  await prisma.hocSinh.deleteMany();
  await prisma.giaoVien.deleteMany();
  await prisma.lopHoc.deleteMany();
  await prisma.khoiLop.deleteMany();
  await prisma.phanMon.deleteMany();
  await prisma.monHoc.deleteMany();
  await prisma.hocKy.deleteMany();
  await prisma.namHoc.deleteMany();
  await prisma.nguoiDungVaiTro.deleteMany();
  await prisma.vaiTro.deleteMany();
  await prisma.nguoiDung.deleteMany();

  await prisma.vaiTro.createMany({
    data: [
      { ma_vai_tro: 1n, ma: 'quan_tri_he_thong', ten_vai_tro: 'Quản trị hệ thống', la_quan_tri_he_thong: true },
      { ma_vai_tro: 2n, ma: 'giao_vien', ten_vai_tro: 'Giáo viên' },
      { ma_vai_tro: 3n, ma: 'can_bo_khao_thi', ten_vai_tro: 'Cán bộ khảo thí' },
    ],
  });

  const nguoiDungData = [
    { ma_nguoi_dung: 1n, ten_dang_nhap: 'admin', ho_ten: 'Quản trị hệ thống', email: 'admin@truonghoc.vn' },
    { ma_nguoi_dung: 2n, ten_dang_nhap: 'gv.nguyenmai', ho_ten: 'Nguyễn Thị Mai', email: 'mai@truonghoc.vn' },
    { ma_nguoi_dung: 3n, ten_dang_nhap: 'gv.tranlam', ho_ten: 'Trần Văn Lâm', email: 'lam@truonghoc.vn' },
    { ma_nguoi_dung: 4n, ten_dang_nhap: 'gv.lehoa', ho_ten: 'Lê Thu Hòa', email: 'hoa@truonghoc.vn' },
    ...Array.from({ length: 20 }, (_, index) => ({
      ma_nguoi_dung: BigInt(index + 10),
      ten_dang_nhap: `hs${String(index + 1).padStart(2, '0')}`,
      ho_ten: `Học sinh ${index + 1}`,
      email: `hs${String(index + 1).padStart(2, '0')}@truonghoc.vn`,
    })),
  ];

  await prisma.nguoiDung.createMany({
    data: nguoiDungData.map((item) => ({
      ...item,
      mat_khau_bam: mat_khau_mac_dinh,
      trang_thai: trang_thai_chung.HOAT_DONG,
    })),
  });

  await prisma.nguoiDungVaiTro.createMany({
    data: [
      { ma_nguoi_dung_vai_tro: 1n, ma_nguoi_dung: 1n, ma_vai_tro: 1n },
      { ma_nguoi_dung_vai_tro: 2n, ma_nguoi_dung: 2n, ma_vai_tro: 2n },
      { ma_nguoi_dung_vai_tro: 3n, ma_nguoi_dung: 3n, ma_vai_tro: 2n },
      { ma_nguoi_dung_vai_tro: 4n, ma_nguoi_dung: 4n, ma_vai_tro: 3n },
    ],
  });

  await prisma.namHoc.createMany({
    data: [
      { ma_nam_hoc: 1n, ten_nam_hoc: '2024-2025', ngay_bat_dau: new Date('2024-09-01'), ngay_ket_thuc: new Date('2025-05-31') },
      { ma_nam_hoc: 2n, ten_nam_hoc: '2025-2026', ngay_bat_dau: new Date('2025-09-01'), ngay_ket_thuc: new Date('2026-05-31'), la_hien_hanh: true },
    ],
  });

  await prisma.hocKy.createMany({
    data: [
      { ma_hoc_ky: 1n, ma_nam_hoc: 2n, ten_hoc_ky: 'Học kỳ 1', thu_tu_hoc_ky: 1, ngay_bat_dau: new Date('2025-09-01'), ngay_ket_thuc: new Date('2026-01-10') },
      { ma_hoc_ky: 2n, ma_nam_hoc: 2n, ten_hoc_ky: 'Học kỳ 2', thu_tu_hoc_ky: 2, ngay_bat_dau: new Date('2026-01-15'), ngay_ket_thuc: new Date('2026-05-31') },
    ],
  });

  await prisma.monHoc.createMany({
    data: [
      { ma_mon_hoc: 1n, ma: 'TOAN', ten_mon_hoc: 'Toán học' },
      { ma_mon_hoc: 2n, ma: 'NGUVAN', ten_mon_hoc: 'Ngữ văn' },
      { ma_mon_hoc: 3n, ma: 'TINHOC', ten_mon_hoc: 'Tin học' },
    ],
  });

  await prisma.phanMon.createMany({
    data: [
      { ma_phan_mon: 1n, ma_mon_hoc: 1n, ten_phan_mon: 'Đại số', thu_tu_hien_thi: 1 },
      { ma_phan_mon: 2n, ma_mon_hoc: 1n, ten_phan_mon: 'Hình học', thu_tu_hien_thi: 2 },
      { ma_phan_mon: 3n, ma_mon_hoc: 3n, ten_phan_mon: 'Lập trình Python', thu_tu_hien_thi: 1 },
    ],
  });

  await prisma.khoiLop.createMany({
    data: [
      { ma_khoi_lop: 1n, ten_khoi_lop: 'Khối 10', cap_hoc: 'THPT', thu_tu_hien_thi: 10 },
      { ma_khoi_lop: 2n, ten_khoi_lop: 'Khối 11', cap_hoc: 'THPT', thu_tu_hien_thi: 11 },
      { ma_khoi_lop: 3n, ten_khoi_lop: 'Khối 12', cap_hoc: 'THPT', thu_tu_hien_thi: 12 },
    ],
  });

  await prisma.giaoVien.createMany({
    data: [
      { ma_giao_vien: 1n, ma_nguoi_dung: 2n, ma_giao_vien_noi_bo: 'GV001', ho_ten: 'Nguyễn Thị Mai', email: 'mai@truonghoc.vn', gioi_tinh: gioi_tinh.NU, chuyen_mon: 'Toán học' },
      { ma_giao_vien: 2n, ma_nguoi_dung: 3n, ma_giao_vien_noi_bo: 'GV002', ho_ten: 'Trần Văn Lâm', email: 'lam@truonghoc.vn', gioi_tinh: gioi_tinh.NAM, chuyen_mon: 'Ngữ văn' },
      { ma_giao_vien: 3n, ma_nguoi_dung: 4n, ma_giao_vien_noi_bo: 'GV003', ho_ten: 'Lê Thu Hòa', email: 'hoa@truonghoc.vn', gioi_tinh: gioi_tinh.NU, chuyen_mon: 'Tin học' },
    ],
  });

  await prisma.lopHoc.createMany({
    data: [
      { ma_lop_hoc: 1n, ma_nam_hoc: 2n, ma_khoi_lop: 1n, ten_lop_hoc: '10A1', ma_giao_vien_chu_nhiem: 1n, si_so_du_kien: 10 },
      { ma_lop_hoc: 2n, ma_nam_hoc: 2n, ma_khoi_lop: 1n, ten_lop_hoc: '10A2', ma_giao_vien_chu_nhiem: 2n, si_so_du_kien: 10 },
      { ma_lop_hoc: 3n, ma_nam_hoc: 2n, ma_khoi_lop: 2n, ten_lop_hoc: '11A1', ma_giao_vien_chu_nhiem: 3n, si_so_du_kien: 8 },
    ],
  });

  await prisma.hocSinh.createMany({
    data: Array.from({ length: 20 }, (_, index) => ({
      ma_hoc_sinh: BigInt(index + 1),
      ma_nguoi_dung: BigInt(index + 10),
      ma_hoc_sinh_noi_bo: `HS${String(index + 1).padStart(3, '0')}`,
      ho_ten: `Học sinh ${index + 1}`,
      email: `hs${String(index + 1).padStart(2, '0')}@truonghoc.vn`,
      gioi_tinh: index % 2 === 0 ? gioi_tinh.NAM : gioi_tinh.NU,
      ma_lop_hoc: index < 8 ? 1n : index < 16 ? 2n : 3n,
    })),
  });

  await prisma.chuDe.createMany({
    data: [
      { ma_chu_de: 1n, ma_mon_hoc: 1n, ten_chu_de: 'Hàm số bậc nhất' },
      { ma_chu_de: 2n, ma_mon_hoc: 1n, ten_chu_de: 'Tam giác' },
      { ma_chu_de: 3n, ma_mon_hoc: 2n, ten_chu_de: 'Nghị luận xã hội' },
      { ma_chu_de: 4n, ma_mon_hoc: 3n, ten_chu_de: 'Biến và kiểu dữ liệu' },
      { ma_chu_de: 5n, ma_mon_hoc: 3n, ten_chu_de: 'Cấu trúc lặp' },
    ],
  });

  await prisma.mucDoNhanThuc.createMany({
    data: [
      { ma_muc_do_nhan_thuc: 1n, ten_muc_do_nhan_thuc: 'Nhận biết', he_so_diem: 1, thu_tu_hien_thi: 1 },
      { ma_muc_do_nhan_thuc: 2n, ten_muc_do_nhan_thuc: 'Thông hiểu', he_so_diem: 1.25, thu_tu_hien_thi: 2 },
      { ma_muc_do_nhan_thuc: 3n, ten_muc_do_nhan_thuc: 'Vận dụng', he_so_diem: 1.5, thu_tu_hien_thi: 3 },
    ],
  });

  await prisma.loaiCauHoi.createMany({
    data: [
      { ma_loai_cau_hoi: 1n, ten_loai_cau_hoi: 'Trắc nghiệm một đáp án', ma_he_thong: loai_cau_hoi_enum.TRAC_NGHIEM },
      { ma_loai_cau_hoi: 2n, ten_loai_cau_hoi: 'Tự luận nộp file', ma_he_thong: loai_cau_hoi_enum.TU_LUAN },
    ],
  });

  const cauHoiData = Array.from({ length: 24 }, (_, index) => {
    const ma = BigInt(index + 1);
    const laTuLuan = index % 6 === 5;
    return {
      ma_cau_hoi: ma,
      ma_mon_hoc: index < 12 ? 1n : index < 18 ? 2n : 3n,
      ma_phan_mon: index < 6 ? 1n : index < 12 ? 2n : index >= 18 ? 3n : null,
      ma_chu_de: index < 6 ? 1n : index < 12 ? 2n : index < 18 ? 3n : index < 21 ? 4n : 5n,
      ma_muc_do_nhan_thuc: BigInt((index % 3) + 1),
      ma_loai_cau_hoi: laTuLuan ? 2n : 1n,
      ma_giao_vien_tao: index < 12 ? 1n : index < 18 ? 2n : 3n,
      noi_dung_cau_hoi: laTuLuan ? `Trình bày cách giải chi tiết cho câu tự luận số ${index + 1}.` : `Câu hỏi trắc nghiệm số ${index + 1}: chọn đáp án đúng nhất.`,
      huong_dan_lam_bai: laTuLuan ? 'Viết lời giải vào tệp PDF rồi tải lên.' : 'Chọn một đáp án đúng.',
      dap_an_tu_luan_goi_y: laTuLuan ? 'Đáp án gợi ý và thang điểm chi tiết.' : null,
      diem_mac_dinh: laTuLuan ? 2 : 0.5,
      do_kho_uoc_tinh: (index % 3) + 1,
    };
  });
  await prisma.cauHoi.createMany({ data: cauHoiData });

  const luaChonData = cauHoiData
    .filter((item) => item.ma_loai_cau_hoi === 1n)
    .flatMap((item) =>
      ['A', 'B', 'C', 'D'].map((ky_hieu, idx) => ({
        ma_lua_chon_cau_hoi: BigInt(Number(item.ma_cau_hoi) * 10 + idx + 1),
        ma_cau_hoi: item.ma_cau_hoi,
        ky_hieu_lua_chon: ky_hieu,
        noi_dung_lua_chon: `Lựa chọn ${ky_hieu} cho câu ${item.ma_cau_hoi}`,
        la_dap_an_dung: idx === 1,
        thu_tu_hien_thi: idx + 1,
      })),
    );
  await prisma.luaChonCauHoi.createMany({ data: luaChonData });

  await prisma.tepDinhKemCauHoi.createMany({
    data: [
      { ma_tep_dinh_kem_cau_hoi: 1n, ma_cau_hoi: 6n, ten_tep: 'huong_dan_tu_luan_6.pdf', duong_dan_tep: '/du-lieu/cau-hoi/huong_dan_tu_luan_6.pdf', loai_tep: 'application/pdf', kich_thuoc_byte: 125000 },
      { ma_tep_dinh_kem_cau_hoi: 2n, ma_cau_hoi: 12n, ten_tep: 'hinh_ve_hinh_hoc.png', duong_dan_tep: '/du-lieu/cau-hoi/hinh_ve_hinh_hoc.png', loai_tep: 'image/png', kich_thuoc_byte: 82000 },
      { ma_tep_dinh_kem_cau_hoi: 3n, ma_cau_hoi: 24n, ten_tep: 'de_bai_python.pdf', duong_dan_tep: '/du-lieu/cau-hoi/de_bai_python.pdf', loai_tep: 'application/pdf', kich_thuoc_byte: 148000 },
    ],
  });

  await prisma.mauCauTrucDe.createMany({
    data: [
      {
        ma_mau_cau_truc_de: 1n,
        ten_mau_cau_truc_de: 'Mẫu Toán 45 phút',
        ma_mon_hoc: 1n,
        tong_so_cau: 10,
        tong_diem: 10,
        thoi_gian_lam_bai_phut: 45,
        ty_le_trac_nghiem: 70,
        ty_le_tu_luan: 30,
        so_lan_thi_toi_da: 2,
        cach_lay_ket_qua_cuoi: ket_qua_cuoi_enum.CAO_NHAT,
      },
      {
        ma_mau_cau_truc_de: 2n,
        ten_mau_cau_truc_de: 'Mẫu Tin học 60 phút',
        ma_mon_hoc: 3n,
        tong_so_cau: 8,
        tong_diem: 10,
        thoi_gian_lam_bai_phut: 60,
        ty_le_trac_nghiem: 50,
        ty_le_tu_luan: 50,
        so_lan_thi_toi_da: 1,
        cach_lay_ket_qua_cuoi: ket_qua_cuoi_enum.MOI_NHAT,
      },
    ],
  });

  await prisma.chiTietMauCauTrucDe.createMany({
    data: [
      { ma_chi_tiet_mau_cau_truc_de: 1n, ma_mau_cau_truc_de: 1n, ma_phan_mon: 1n, ma_muc_do_nhan_thuc: 1n, ma_loai_cau_hoi: 1n, so_cau: 4, tong_diem: 2, ty_le_phan_tram: 20 },
      { ma_chi_tiet_mau_cau_truc_de: 2n, ma_mau_cau_truc_de: 1n, ma_phan_mon: 2n, ma_muc_do_nhan_thuc: 2n, ma_loai_cau_hoi: 1n, so_cau: 3, tong_diem: 3, ty_le_phan_tram: 30 },
      { ma_chi_tiet_mau_cau_truc_de: 3n, ma_mau_cau_truc_de: 1n, ma_muc_do_nhan_thuc: 3n, ma_loai_cau_hoi: 2n, so_cau: 3, tong_diem: 5, ty_le_phan_tram: 50 },
      { ma_chi_tiet_mau_cau_truc_de: 4n, ma_mau_cau_truc_de: 2n, ma_phan_mon: 3n, ma_muc_do_nhan_thuc: 1n, ma_loai_cau_hoi: 1n, so_cau: 4, tong_diem: 4, ty_le_phan_tram: 40 },
      { ma_chi_tiet_mau_cau_truc_de: 5n, ma_mau_cau_truc_de: 2n, ma_phan_mon: 3n, ma_muc_do_nhan_thuc: 3n, ma_loai_cau_hoi: 2n, so_cau: 4, tong_diem: 6, ty_le_phan_tram: 60 },
    ],
  });

  await prisma.kyThi.createMany({
    data: [
      {
        ma_ky_thi: 1n,
        ten_ky_thi: 'Giữa kỳ 1 Toán 10A1',
        ma_nam_hoc: 2n,
        ma_hoc_ky: 1n,
        ma_mon_hoc: 1n,
        ma_lop_hoc: 1n,
        ma_mau_cau_truc_de: 1n,
        ma_giao_vien_tao: 1n,
        thoi_gian_mo: new Date('2026-03-21T01:00:00Z'),
        thoi_gian_dong: new Date('2026-03-28T16:00:00Z'),
        thoi_gian_lam_bai_phut: 45,
        so_lan_thi_toi_da: 2,
        trang_thai: trang_thai_ky_thi_enum.DANG_MO,
      },
      {
        ma_ky_thi: 2n,
        ten_ky_thi: 'Thực hành Python 11A1',
        ma_nam_hoc: 2n,
        ma_hoc_ky: 2n,
        ma_mon_hoc: 3n,
        ma_lop_hoc: 3n,
        ma_mau_cau_truc_de: 2n,
        ma_giao_vien_tao: 3n,
        thoi_gian_mo: new Date('2026-03-22T01:00:00Z'),
        thoi_gian_dong: new Date('2026-03-30T16:00:00Z'),
        thoi_gian_lam_bai_phut: 60,
        so_lan_thi_toi_da: 1,
        cach_lay_ket_qua_cuoi: ket_qua_cuoi_enum.MOI_NHAT,
        trang_thai: trang_thai_ky_thi_enum.SAP_DIEN_RA,
      },
    ],
  });

  await prisma.deThi.createMany({
    data: [
      { ma_de_thi: 1n, ma_ky_thi: 1n, ma_de: 'TOAN-10A1-01', ten_de_thi: 'Đề Toán mã 01', thu_tu_de: 1, tong_so_cau: 10, tong_diem: 10 },
      { ma_de_thi: 2n, ma_ky_thi: 2n, ma_de: 'TIN-11A1-01', ten_de_thi: 'Đề Tin học mã 01', thu_tu_de: 1, tong_so_cau: 8, tong_diem: 10 },
    ],
  });

  await prisma.cauHoiDeThi.createMany({
    data: [
      ...Array.from({ length: 10 }, (_, index) => ({
        ma_cau_hoi_de_thi: BigInt(index + 1),
        ma_de_thi: 1n,
        ma_cau_hoi: BigInt(index + 1),
        thu_tu_cau: index + 1,
        diem_cau_hoi: index < 7 ? 0.5 : 2,
        bat_buoc_cham_tay: index >= 7,
      })),
      ...Array.from({ length: 8 }, (_, index) => ({
        ma_cau_hoi_de_thi: BigInt(index + 20),
        ma_de_thi: 2n,
        ma_cau_hoi: BigInt(index + 17),
        thu_tu_cau: index + 1,
        diem_cau_hoi: index < 4 ? 1 : 1.5,
        bat_buoc_cham_tay: index >= 4,
      })),
    ],
  });

  await prisma.thiSinhKyThi.createMany({
    data: [
      ...Array.from({ length: 8 }, (_, index) => ({
        ma_thi_sinh_ky_thi: BigInt(index + 1),
        ma_ky_thi: 1n,
        ma_hoc_sinh: BigInt(index + 1),
        ma_lop_hoc: 1n,
        co_mat: index < 6,
      })),
      ...Array.from({ length: 4 }, (_, index) => ({
        ma_thi_sinh_ky_thi: BigInt(index + 20),
        ma_ky_thi: 2n,
        ma_hoc_sinh: BigInt(index + 17),
        ma_lop_hoc: 3n,
        co_mat: index < 2,
      })),
    ],
  });

  await prisma.luotThi.createMany({
    data: [
      { ma_luot_thi: 1n, ma_ky_thi: 1n, ma_thi_sinh_ky_thi: 1n, ma_hoc_sinh: 1n, ma_de_thi: 1n, lan_thi: 1, thoi_gian_bat_dau: new Date('2026-03-21T01:15:00Z'), thoi_gian_nop_bai: new Date('2026-03-21T01:58:00Z'), trang_thai: trang_thai_luot_thi_enum.DA_NOP, dia_chi_ip: '10.10.1.11' },
      { ma_luot_thi: 2n, ma_ky_thi: 1n, ma_thi_sinh_ky_thi: 2n, ma_hoc_sinh: 2n, ma_de_thi: 1n, lan_thi: 1, thoi_gian_bat_dau: new Date('2026-03-21T01:20:00Z'), thoi_gian_nop_bai: new Date('2026-03-21T01:59:00Z'), trang_thai: trang_thai_luot_thi_enum.DA_NOP, dia_chi_ip: '10.10.1.12' },
      { ma_luot_thi: 3n, ma_ky_thi: 1n, ma_thi_sinh_ky_thi: 2n, ma_hoc_sinh: 2n, ma_de_thi: 1n, lan_thi: 2, thoi_gian_bat_dau: new Date('2026-03-23T03:20:00Z'), thoi_gian_nop_bai: new Date('2026-03-23T04:01:00Z'), trang_thai: trang_thai_luot_thi_enum.DA_NOP, dia_chi_ip: '10.10.1.12' },
      { ma_luot_thi: 4n, ma_ky_thi: 1n, ma_thi_sinh_ky_thi: 3n, ma_hoc_sinh: 3n, ma_de_thi: 1n, lan_thi: 1, thoi_gian_bat_dau: new Date('2026-03-21T01:30:00Z'), trang_thai: trang_thai_luot_thi_enum.DANG_LAM_BAI, dia_chi_ip: '10.10.1.13' },
      { ma_luot_thi: 5n, ma_ky_thi: 2n, ma_thi_sinh_ky_thi: 20n, ma_hoc_sinh: 17n, ma_de_thi: 2n, lan_thi: 1, thoi_gian_bat_dau: new Date('2026-03-22T02:00:00Z'), thoi_gian_nop_bai: new Date('2026-03-22T02:50:00Z'), trang_thai: trang_thai_luot_thi_enum.DA_NOP, dia_chi_ip: '10.10.2.17' },
    ],
  });

  const cauTraLoiData = [
    ...Array.from({ length: 10 }, (_, idx) => ({
      ma_cau_tra_loi: BigInt(idx + 1),
      ma_luot_thi: 1n,
      ma_cau_hoi_de_thi: BigInt(idx + 1),
      ma_lua_chon_cau_hoi: idx < 7 ? BigInt((idx + 1) * 10 + (idx % 2 === 0 ? 2 : 1)) : null,
      noi_dung_tra_loi_ngan: idx >= 7 ? `Bài giải ngắn cho câu ${idx + 1}` : null,
      la_dung: idx < 7 ? idx % 2 === 0 : null,
      diem_dat_duoc: idx < 7 ? (idx % 2 === 0 ? 0.5 : 0) : null,
    })),
    ...Array.from({ length: 10 }, (_, idx) => ({
      ma_cau_tra_loi: BigInt(idx + 20),
      ma_luot_thi: 2n,
      ma_cau_hoi_de_thi: BigInt(idx + 1),
      ma_lua_chon_cau_hoi: idx < 7 ? BigInt((idx + 1) * 10 + 2) : null,
      noi_dung_tra_loi_ngan: idx >= 7 ? `Học sinh 2 - lần 1 - câu ${idx + 1}` : null,
      la_dung: idx < 7 ? true : null,
      diem_dat_duoc: idx < 7 ? 0.5 : null,
    })),
    ...Array.from({ length: 10 }, (_, idx) => ({
      ma_cau_tra_loi: BigInt(idx + 40),
      ma_luot_thi: 3n,
      ma_cau_hoi_de_thi: BigInt(idx + 1),
      ma_lua_chon_cau_hoi: idx < 7 ? BigInt((idx + 1) * 10 + 2) : null,
      noi_dung_tra_loi_ngan: idx >= 7 ? `Học sinh 2 - lần 2 - câu ${idx + 1}` : null,
      la_dung: idx < 7 ? true : null,
      diem_dat_duoc: idx < 7 ? 0.5 : null,
    })),
    ...Array.from({ length: 8 }, (_, idx) => ({
      ma_cau_tra_loi: BigInt(idx + 60),
      ma_luot_thi: 5n,
      ma_cau_hoi_de_thi: BigInt(idx + 20),
      ma_lua_chon_cau_hoi: idx < 4 ? BigInt((idx + 17) * 10 + 2) : null,
      noi_dung_tra_loi_ngan: idx >= 4 ? `Mã nguồn Python cho câu ${idx + 1}` : null,
      la_dung: idx < 4 ? idx !== 1 : null,
      diem_dat_duoc: idx < 4 ? (idx !== 1 ? 1 : 0) : null,
    })),
  ];
  await prisma.cauTraLoi.createMany({ data: cauTraLoiData });

  await prisma.tepTuLuan.createMany({
    data: [
      { ma_tep_tu_luan: 1n, ma_luot_thi: 1n, ten_tep_goc: 'hoc_sinh_1_toan.pdf', ten_tep_luu: 'luot_thi_1_toan.pdf', duong_dan_tep: '/du-lieu/bai-tu-luan/luot_thi_1_toan.pdf', kich_thuoc_byte: 315000, loai_tep: 'application/pdf' },
      { ma_tep_tu_luan: 2n, ma_luot_thi: 3n, ten_tep_goc: 'hoc_sinh_2_lan2_toan.pdf', ten_tep_luu: 'luot_thi_3_toan.pdf', duong_dan_tep: '/du-lieu/bai-tu-luan/luot_thi_3_toan.pdf', kich_thuoc_byte: 420000, loai_tep: 'application/pdf' },
      { ma_tep_tu_luan: 3n, ma_luot_thi: 5n, ten_tep_goc: 'python_essay_17.zip', ten_tep_luu: 'luot_thi_5_python.zip', duong_dan_tep: '/du-lieu/bai-tu-luan/luot_thi_5_python.zip', kich_thuoc_byte: 612000, loai_tep: 'application/zip' },
    ],
  });

  await prisma.ketQuaChamTracNghiem.createMany({
    data: [
      { ma_ket_qua_cham_trac_nghiem: 1n, ma_luot_thi: 1n, so_cau_dung: 4, so_cau_sai: 3, so_cau_bo_trong: 0, diem_trac_nghiem: 2 },
      { ma_ket_qua_cham_trac_nghiem: 2n, ma_luot_thi: 2n, so_cau_dung: 7, so_cau_sai: 0, so_cau_bo_trong: 0, diem_trac_nghiem: 3.5 },
      { ma_ket_qua_cham_trac_nghiem: 3n, ma_luot_thi: 3n, so_cau_dung: 7, so_cau_sai: 0, so_cau_bo_trong: 0, diem_trac_nghiem: 3.5 },
      { ma_ket_qua_cham_trac_nghiem: 4n, ma_luot_thi: 5n, so_cau_dung: 3, so_cau_sai: 1, so_cau_bo_trong: 0, diem_trac_nghiem: 3 },
    ],
  });

  await prisma.ketQuaChamTuLuan.createMany({
    data: [
      { ma_ket_qua_cham_tu_luan: 1n, ma_luot_thi: 1n, ma_giao_vien_cham: 1n, diem_tu_luan: 4.5, nhan_xet: 'Trình bày tương đối tốt, cần chặt chẽ hơn.' },
      { ma_ket_qua_cham_tu_luan: 2n, ma_luot_thi: 3n, ma_giao_vien_cham: 1n, diem_tu_luan: 5, nhan_xet: 'Bài làm đầy đủ, lập luận rõ ràng.' },
      { ma_ket_qua_cham_tu_luan: 3n, ma_luot_thi: 5n, ma_giao_vien_cham: 3n, diem_tu_luan: 5.5, nhan_xet: 'Mã nguồn chạy đúng yêu cầu, cần tối ưu thêm.' },
    ],
  });

  await prisma.ketQuaTongHop.createMany({
    data: [
      { ma_ket_qua_tong_hop: 1n, ma_ky_thi: 1n, ma_hoc_sinh: 1n, ma_luot_thi: 1n, diem_trac_nghiem: 2, diem_tu_luan: 4.5, diem_tong_hop: 6.5, xep_loai: 'Đạt', la_ket_qua_cuoi: true },
      { ma_ket_qua_tong_hop: 2n, ma_ky_thi: 1n, ma_hoc_sinh: 2n, ma_luot_thi: 2n, diem_trac_nghiem: 3.5, diem_tu_luan: 0, diem_tong_hop: 3.5, xep_loai: 'Chưa đạt', la_ket_qua_cuoi: false },
      { ma_ket_qua_tong_hop: 3n, ma_ky_thi: 1n, ma_hoc_sinh: 2n, ma_luot_thi: 3n, diem_trac_nghiem: 3.5, diem_tu_luan: 5, diem_tong_hop: 8.5, xep_loai: 'Tốt', la_ket_qua_cuoi: true },
      { ma_ket_qua_tong_hop: 4n, ma_ky_thi: 2n, ma_hoc_sinh: 17n, ma_luot_thi: 5n, diem_trac_nghiem: 3, diem_tu_luan: 5.5, diem_tong_hop: 8.5, xep_loai: 'Tốt', la_ket_qua_cuoi: true },
    ],
  });

  await prisma.nhatKyNhapExcel.createMany({
    data: [
      { ma_nhat_ky_nhap_excel: 1n, ten_tap_tin: 'hoc_sinh_10a1.xlsx', loai_du_lieu: 'hoc_sinh', tong_so_dong: 20, so_dong_hop_le: 20, so_dong_loi: 0, trang_thai: trang_thai_import_enum.THANH_CONG, ma_nguoi_dung_thuc_hien: 1n },
      { ma_nhat_ky_nhap_excel: 2n, ten_tap_tin: 'cau_hoi_toan.xlsx', loai_du_lieu: 'cau_hoi', tong_so_dong: 25, so_dong_hop_le: 24, so_dong_loi: 1, duong_dan_tap_tin_loi: '/du-lieu/import-loi/cau_hoi_toan_loi.xlsx', trang_thai: trang_thai_import_enum.MOT_PHAN, noi_dung_loi_tom_tat: '1 dòng thiếu mức độ nhận thức', ma_nguoi_dung_thuc_hien: 1n },
    ],
  });

  await prisma.nhatKyXuatExcel.createMany({
    data: [
      { ma_nhat_ky_xuat_excel: 1n, ten_tap_tin: 'ket_qua_toan_10a1.xlsx', loai_du_lieu: 'ket_qua', so_ban_ghi: 8, bo_loc_ap_dung: 'ky_thi=1', duong_dan_tap_tin: '/du-lieu/xuat/ket_qua_toan_10a1.xlsx', trang_thai: trang_thai_export_enum.THANH_CONG, ma_nguoi_dung_thuc_hien: 1n },
      { ma_nhat_ky_xuat_excel: 2n, ten_tap_tin: 'thong_ke_dashboard.xlsx', loai_du_lieu: 'bao_cao', so_ban_ghi: 6, bo_loc_ap_dung: 'thoi_gian=thang_03_2026', duong_dan_tap_tin: '/du-lieu/xuat/thong_ke_dashboard.xlsx', trang_thai: trang_thai_export_enum.THANH_CONG, ma_nguoi_dung_thuc_hien: 4n },
    ],
  });

  await prisma.nhatKyHeThong.createMany({
    data: [
      { ma_nhat_ky_he_thong: 1n, ma_nguoi_dung: 1n, hanh_dong: 'dang_nhap', doi_tuong_tac_dong: 'nguoi_dung', ma_doi_tuong: '1', noi_dung: 'Đăng nhập quản trị thành công', dia_chi_ip: '127.0.0.1' },
      { ma_nhat_ky_he_thong: 2n, ma_nguoi_dung: 1n, hanh_dong: 'tao_ky_thi', doi_tuong_tac_dong: 'ky_thi', ma_doi_tuong: '1', noi_dung: 'Tạo kỳ thi Giữa kỳ 1 Toán 10A1', dia_chi_ip: '127.0.0.1' },
      { ma_nhat_ky_he_thong: 3n, ma_nguoi_dung: 4n, hanh_dong: 'cham_tu_luan', doi_tuong_tac_dong: 'luot_thi', ma_doi_tuong: '5', noi_dung: 'Chấm bài tự luận lượt thi 5', dia_chi_ip: '127.0.0.1' },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
