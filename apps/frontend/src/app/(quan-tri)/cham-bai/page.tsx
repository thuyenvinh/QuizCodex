import { BangDonGian } from '@/components/bang-don-gian';
import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

export default function TrangChamBai() {
  const du_lieu = [
    { hoc_sinh: 'Học sinh 1', ky_thi: 'Giữa kỳ 1 Toán 10A1', tep: 'luot_thi_1_toan.pdf', trang_thai: 'Đã chấm' },
    { hoc_sinh: 'Học sinh 17', ky_thi: 'Thực hành Python 11A1', tep: 'luot_thi_5_python.zip', trang_thai: 'Chờ chấm' },
  ];
  return (
    <GiaoDienQuanTri tieu_de="Chấm bài tự luận" mo_ta="Xem danh sách bài nộp tự luận, mở tệp bài làm, nhập điểm và nhận xét, sau đó cập nhật kết quả tổng hợp.">
      <KhungDuLieu tieu_de="Danh sách bài chờ chấm">
        <BangDonGian cot={[{ tieu_de: 'Học sinh', khoa: 'hoc_sinh' }, { tieu_de: 'Kỳ thi', khoa: 'ky_thi' }, { tieu_de: 'Tệp bài làm', khoa: 'tep' }, { tieu_de: 'Trạng thái', khoa: 'trang_thai' }]} du_lieu={du_lieu} />
      </KhungDuLieu>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <KhungDuLieu tieu_de="Phiếu chấm tự luận">
          <div className="space-y-4">
            <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Điểm tự luận" />
            <textarea className="min-h-40 w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Nhận xét của giáo viên chấm" />
            <button className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white">Lưu kết quả chấm</button>
          </div>
        </KhungDuLieu>
        <KhungDuLieu tieu_de="Tệp bài làm và lịch sử chấm">
          <ul className="space-y-3 text-sm text-slate-600">
            <li>• Tải tệp bài làm: luot_thi_5_python.zip</li>
            <li>• Điểm trắc nghiệm hiện tại: 3.0</li>
            <li>• Kết quả tổng hợp sẽ cập nhật ngay sau khi lưu điểm tự luận.</li>
          </ul>
        </KhungDuLieu>
      </div>
    </GiaoDienQuanTri>
  );
}
