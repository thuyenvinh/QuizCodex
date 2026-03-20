import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

export default function TrangExcel() {
  return (
    <GiaoDienQuanTri tieu_de="Import / Export Excel" mo_ta="Quản lý nhập học sinh, giáo viên, lớp học, câu hỏi; xuất kết quả, thống kê; theo dõi nhật ký và tải tệp lỗi.">
      <div className="grid gap-6 lg:grid-cols-2">
        <KhungDuLieu tieu_de="Import dữ liệu">
          <div className="space-y-4 text-sm text-slate-600">
            <div className="rounded-xl border border-dashed border-slate-300 p-6">Kéo thả hoặc chọn tệp Excel để import.</div>
            <div className="grid gap-3 md:grid-cols-2">
              <button className="rounded-xl border border-slate-300 px-4 py-3">Tải mẫu học sinh</button>
              <button className="rounded-xl border border-slate-300 px-4 py-3">Tải mẫu câu hỏi</button>
            </div>
            <p>Hệ thống sẽ kiểm tra từng dòng, hiển thị lỗi rõ ràng và cho phép tải tệp lỗi để sửa.</p>
          </div>
        </KhungDuLieu>
        <KhungDuLieu tieu_de="Export dữ liệu">
          <div className="space-y-3 text-sm text-slate-600">
            <button className="w-full rounded-xl border border-slate-300 px-4 py-3 text-left">Export kết quả theo lớp</button>
            <button className="w-full rounded-xl border border-slate-300 px-4 py-3 text-left">Export thống kê dashboard</button>
            <button className="w-full rounded-xl border border-slate-300 px-4 py-3 text-left">Export ngân hàng câu hỏi</button>
          </div>
        </KhungDuLieu>
      </div>
    </GiaoDienQuanTri>
  );
}
