import { BangDonGian } from '@/components/bang-don-gian';
import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

export default function TrangMauCauTrucDe() {
  const du_lieu = [
    { ten: 'Mẫu Toán 45 phút', mon_hoc: 'Toán học', tong_so_cau: 10, so_lan_thi: 2 },
    { ten: 'Mẫu Tin học 60 phút', mon_hoc: 'Tin học', tong_so_cau: 8, so_lan_thi: 1 },
  ];
  return (
    <GiaoDienQuanTri tieu_de="Quản lý mẫu cấu trúc đề" mo_ta="Cấu hình tỷ lệ trắc nghiệm/tự luận, mức độ nhận thức, thời gian làm bài, số lần thi tối đa và quy tắc xáo trộn đề.">
      <KhungDuLieu tieu_de="Mẫu cấu trúc đề" hanh_dong={<button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white">Tạo mẫu</button>}>
        <BangDonGian cot={[{ tieu_de: 'Tên mẫu', khoa: 'ten' }, { tieu_de: 'Môn học', khoa: 'mon_hoc' }, { tieu_de: 'Tổng số câu', khoa: 'tong_so_cau' }, { tieu_de: 'Số lần thi tối đa', khoa: 'so_lan_thi' }]} du_lieu={du_lieu} />
      </KhungDuLieu>
    </GiaoDienQuanTri>
  );
}
