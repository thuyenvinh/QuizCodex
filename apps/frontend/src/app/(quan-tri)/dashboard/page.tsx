import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';
import { TheThongKe } from '@/components/the-thong-ke';
import { du_lieu_mau_dashboard } from '@/lib/api';

export default function TrangDashboard() {
  return (
    <GiaoDienQuanTri tieu_de="Dashboard" mo_ta="Theo dõi nhanh tình hình kỳ thi, số lượng học sinh, câu hỏi và các lượt thi cần xử lý.">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <TheThongKe nhan="Số kỳ thi" gia_tri={du_lieu_mau_dashboard.so_ky_thi} ghi_chu="Bao gồm kỳ thi đang mở, sắp diễn ra và đã đóng." />
        <TheThongKe nhan="Số học sinh" gia_tri={du_lieu_mau_dashboard.so_hoc_sinh} ghi_chu="Tổng số học sinh đang được quản lý trong hệ thống." />
        <TheThongKe nhan="Số giáo viên" gia_tri={du_lieu_mau_dashboard.so_giao_vien} ghi_chu="Bao gồm giáo viên bộ môn và cán bộ khảo thí." />
        <TheThongKe nhan="Số câu hỏi" gia_tri={du_lieu_mau_dashboard.so_cau_hoi} ghi_chu="Tổng số câu hỏi đang hoạt động trong ngân hàng câu hỏi." />
        <TheThongKe nhan="Số lượt thi" gia_tri={du_lieu_mau_dashboard.so_luot_thi} ghi_chu="Tất cả lượt thi phát sinh trong các kỳ thi đã mở." />
        <TheThongKe nhan="Đã thi" gia_tri={du_lieu_mau_dashboard.so_hoc_sinh_da_thi} ghi_chu="Số học sinh đã phát sinh ít nhất một lượt thi." />
        <TheThongKe nhan="Chưa thi" gia_tri={du_lieu_mau_dashboard.so_hoc_sinh_chua_thi} ghi_chu="Số học sinh đã được gán dự thi nhưng chưa vào làm bài." />
      </section>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <KhungDuLieu tieu_de="Công việc ưu tiên hôm nay">
          <ul className="space-y-3 text-sm text-slate-600">
            <li>• Kiểm tra kỳ thi “Giữa kỳ 1 Toán 10A1” đang mở và số thí sinh chưa thi.</li>
            <li>• Chấm 2 bài tự luận môn Tin học đang chờ phê duyệt.</li>
            <li>• Xuất báo cáo kết quả theo lớp để gửi cho tổ chuyên môn.</li>
          </ul>
        </KhungDuLieu>
        <KhungDuLieu tieu_de="Tình trạng hệ thống">
          <div className="space-y-4 text-sm text-slate-600">
            <div className="rounded-xl bg-emerald-50 p-4 text-emerald-700">Kết nối cơ sở dữ liệu ổn định.</div>
            <div className="rounded-xl bg-blue-50 p-4 text-blue-700">Lần import Excel gần nhất: thành công 20/20 dòng.</div>
            <div className="rounded-xl bg-amber-50 p-4 text-amber-700">1 file import câu hỏi cần xử lý dòng lỗi.</div>
          </div>
        </KhungDuLieu>
      </div>
    </GiaoDienQuanTri>
  );
}
