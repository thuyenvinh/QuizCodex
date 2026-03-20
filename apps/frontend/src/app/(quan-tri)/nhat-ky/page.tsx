import { BangDonGian } from '@/components/bang-don-gian';
import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

export default function TrangNhatKy() {
  const du_lieu = [
    { thoi_gian: '2026-03-20 08:00', nguoi_dung: 'admin', hanh_dong: 'dang_nhap', noi_dung: 'Đăng nhập thành công' },
    { thoi_gian: '2026-03-20 08:15', nguoi_dung: 'admin', hanh_dong: 'tao_ky_thi', noi_dung: 'Tạo kỳ thi Giữa kỳ 1 Toán 10A1' },
    { thoi_gian: '2026-03-20 10:30', nguoi_dung: 'hoa', hanh_dong: 'cham_tu_luan', noi_dung: 'Chấm lượt thi 5' },
  ];
  return (
    <GiaoDienQuanTri tieu_de="Nhật ký hệ thống" mo_ta="Theo dõi các thao tác đăng nhập, import/export Excel, tạo kỳ thi, chấm bài và các thay đổi nghiệp vụ quan trọng.">
      <KhungDuLieu tieu_de="Nhật ký thao tác">
        <BangDonGian cot={[{ tieu_de: 'Thời gian', khoa: 'thoi_gian' }, { tieu_de: 'Người dùng', khoa: 'nguoi_dung' }, { tieu_de: 'Hành động', khoa: 'hanh_dong' }, { tieu_de: 'Nội dung', khoa: 'noi_dung' }]} du_lieu={du_lieu} />
      </KhungDuLieu>
    </GiaoDienQuanTri>
  );
}
