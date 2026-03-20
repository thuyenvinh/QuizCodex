import { BangDonGian } from '@/components/bang-don-gian';
import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

export default function TrangKetQua() {
  const du_lieu = [
    { hoc_sinh: 'Học sinh 1', ky_thi: 'Giữa kỳ 1 Toán 10A1', diem: '6.5', xep_loai: 'Đạt' },
    { hoc_sinh: 'Học sinh 2', ky_thi: 'Giữa kỳ 1 Toán 10A1', diem: '8.5', xep_loai: 'Tốt' },
    { hoc_sinh: 'Học sinh 17', ky_thi: 'Thực hành Python 11A1', diem: '8.5', xep_loai: 'Tốt' },
  ];
  return (
    <GiaoDienQuanTri tieu_de="Kết quả và báo cáo" mo_ta="Theo dõi kết quả theo học sinh, lớp, môn học; xem lịch sử nhiều lượt thi; xuất Excel và đọc các thống kê phổ điểm, tỷ lệ đúng/sai câu hỏi.">
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <KhungDuLieu tieu_de="Kết quả tổng hợp" hanh_dong={<button className="rounded-xl border border-slate-300 px-4 py-2 text-sm">Export kết quả</button>}>
          <BangDonGian cot={[{ tieu_de: 'Học sinh', khoa: 'hoc_sinh' }, { tieu_de: 'Kỳ thi', khoa: 'ky_thi' }, { tieu_de: 'Điểm', khoa: 'diem' }, { tieu_de: 'Xếp loại', khoa: 'xep_loai' }]} du_lieu={du_lieu} />
        </KhungDuLieu>
        <KhungDuLieu tieu_de="Báo cáo nhanh">
          <ul className="space-y-3 text-sm text-slate-600">
            <li>• Phổ điểm kỳ thi Toán 10A1 tập trung ở nhóm 6-8 điểm.</li>
            <li>• Câu hỏi số 3 có tỷ lệ sai cao cần xem xét điều chỉnh.</li>
            <li>• Học sinh 2 đã thi 2 lần và hệ thống lấy kết quả cao nhất.</li>
          </ul>
        </KhungDuLieu>
      </div>
    </GiaoDienQuanTri>
  );
}
