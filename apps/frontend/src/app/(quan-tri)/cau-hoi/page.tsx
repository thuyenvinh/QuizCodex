import { BangDonGian } from '@/components/bang-don-gian';
import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

export default function TrangCauHoi() {
  const du_lieu = [
    { ma: '1', mon_hoc: 'Toán học', loai: 'Trắc nghiệm', muc_do: 'Nhận biết', trang_thai: 'Hoạt động' },
    { ma: '6', mon_hoc: 'Toán học', loai: 'Tự luận', muc_do: 'Vận dụng', trang_thai: 'Hoạt động' },
    { ma: '24', mon_hoc: 'Tin học', loai: 'Tự luận', muc_do: 'Vận dụng', trang_thai: 'Hoạt động' },
  ];

  return (
    <GiaoDienQuanTri tieu_de="Quản lý ngân hàng câu hỏi" mo_ta="Quản lý câu hỏi theo môn học, phân môn, chủ đề, mức độ nhận thức và loại câu hỏi; hỗ trợ tìm kiếm, lọc, import/export Excel.">
      <KhungDuLieu tieu_de="Bộ lọc và thao tác nhanh" hanh_dong={<div className="flex gap-2"><button className="rounded-xl border border-slate-300 px-4 py-2 text-sm">Import Excel</button><button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white">Thêm câu hỏi</button></div>}>
        <div className="grid gap-3 lg:grid-cols-5">
          <input className="rounded-xl border border-slate-300 px-4 py-3" placeholder="Tìm theo nội dung câu hỏi" />
          <select className="rounded-xl border border-slate-300 px-4 py-3"><option>Môn học</option></select>
          <select className="rounded-xl border border-slate-300 px-4 py-3"><option>Phân môn</option></select>
          <select className="rounded-xl border border-slate-300 px-4 py-3"><option>Mức độ</option></select>
          <select className="rounded-xl border border-slate-300 px-4 py-3"><option>Loại câu hỏi</option></select>
        </div>
      </KhungDuLieu>
      <div className="mt-6">
        <KhungDuLieu tieu_de="Danh sách câu hỏi">
          <BangDonGian cot={[{ tieu_de: 'Mã', khoa: 'ma' }, { tieu_de: 'Môn học', khoa: 'mon_hoc' }, { tieu_de: 'Loại', khoa: 'loai' }, { tieu_de: 'Mức độ', khoa: 'muc_do' }, { tieu_de: 'Trạng thái', khoa: 'trang_thai' }]} du_lieu={du_lieu} />
        </KhungDuLieu>
      </div>
    </GiaoDienQuanTri>
  );
}
