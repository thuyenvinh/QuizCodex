import { BangDonGian } from '@/components/bang-don-gian';
import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

export default function TrangKyThi() {
  const du_lieu = [
    { ten: 'Giữa kỳ 1 Toán 10A1', lop_hoc: '10A1', mon_hoc: 'Toán học', trang_thai: 'Đang mở', thi_sinh: 8 },
    { ten: 'Thực hành Python 11A1', lop_hoc: '11A1', mon_hoc: 'Tin học', trang_thai: 'Sắp diễn ra', thi_sinh: 4 },
  ];
  return (
    <GiaoDienQuanTri tieu_de="Quản lý kỳ thi" mo_ta="Tạo kỳ thi, gán năm học - học kỳ - môn học - lớp học, sinh đề thi, gán thí sinh và điều phối trạng thái kỳ thi.">
      <KhungDuLieu tieu_de="Danh sách kỳ thi" hanh_dong={<button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white">Tạo kỳ thi</button>}>
        <BangDonGian cot={[{ tieu_de: 'Tên kỳ thi', khoa: 'ten' }, { tieu_de: 'Lớp', khoa: 'lop_hoc' }, { tieu_de: 'Môn học', khoa: 'mon_hoc' }, { tieu_de: 'Trạng thái', khoa: 'trang_thai' }, { tieu_de: 'Số thí sinh', khoa: 'thi_sinh' }]} du_lieu={du_lieu} />
      </KhungDuLieu>
    </GiaoDienQuanTri>
  );
}
