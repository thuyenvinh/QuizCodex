import { BangDonGian } from '@/components/bang-don-gian';
import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

export default function TrangThiSinhKyThi() {
  const du_lieu = [
    { hoc_sinh: 'Học sinh 1', lop: '10A1', trang_thai: 'Đã gán', co_mat: 'Có mặt' },
    { hoc_sinh: 'Học sinh 2', lop: '10A1', trang_thai: 'Đã gán', co_mat: 'Có mặt' },
    { hoc_sinh: 'Học sinh 7', lop: '10A1', trang_thai: 'Đã gán', co_mat: 'Chưa thi' },
  ];
  return (
    <GiaoDienQuanTri tieu_de="Danh sách thí sinh dự thi" mo_ta="Chọn học sinh từ lớp học, thêm/bớt khỏi kỳ thi, cập nhật tình trạng có mặt và theo dõi lượt thi phát sinh.">
      <KhungDuLieu tieu_de="Thí sinh kỳ thi" hanh_dong={<button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white">Gán thí sinh</button>}>
        <BangDonGian cot={[{ tieu_de: 'Học sinh', khoa: 'hoc_sinh' }, { tieu_de: 'Lớp', khoa: 'lop' }, { tieu_de: 'Trạng thái', khoa: 'trang_thai' }, { tieu_de: 'Điểm danh', khoa: 'co_mat' }]} du_lieu={du_lieu} />
      </KhungDuLieu>
    </GiaoDienQuanTri>
  );
}
