import { BangDonGian } from '@/components/bang-don-gian';
import { GiaoDienQuanTri } from '@/components/giao-dien-quan-tri';
import { KhungDuLieu } from '@/components/khung-du-lieu';

const tieuDe: Record<string, string> = {
  'nam-hoc': 'Năm học',
  'hoc-ky': 'Học kỳ',
  'mon-hoc': 'Môn học',
  'phan-mon': 'Phân môn',
  'khoi-lop': 'Khối lớp',
  'lop-hoc': 'Lớp học',
  'giao-vien': 'Giáo viên',
  'hoc-sinh': 'Học sinh',
  'chu-de': 'Chủ đề',
  'muc-do-nhan-thuc': 'Mức độ nhận thức',
  'loai-cau-hoi': 'Loại câu hỏi',
};

export default async function TrangDanhMuc({ params }: { params: Promise<{ loai: string }> }) {
  const { loai } = await params;
  const nhan = tieuDe[loai] ?? 'Danh mục';
  const du_lieu = [
    { ma: '1', ten: `${nhan} mẫu 1`, ghi_chu: 'Bản ghi đang hoạt động' },
    { ma: '2', ten: `${nhan} mẫu 2`, ghi_chu: 'Phục vụ kỳ thi học kỳ' },
  ];

  return (
    <GiaoDienQuanTri tieu_de={`Quản lý ${nhan.toLowerCase()}`} mo_ta={`Màn hình CRUD cho danh mục ${nhan.toLowerCase()}, có bộ lọc, phân trang, xác nhận xóa và biểu mẫu thêm/sửa.`}>
      <KhungDuLieu
        tieu_de={`Danh sách ${nhan.toLowerCase()}`}
        hanh_dong={<button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white">Thêm mới</button>}
      >
        <div className="mb-4 grid gap-3 md:grid-cols-3">
          <input className="rounded-xl border border-slate-300 px-4 py-3" placeholder={`Tìm kiếm ${nhan.toLowerCase()}...`} />
          <select className="rounded-xl border border-slate-300 px-4 py-3"><option>Trạng thái: Tất cả</option></select>
          <button className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium">Làm mới bộ lọc</button>
        </div>
        <BangDonGian cot={[{ tieu_de: 'Mã', khoa: 'ma' }, { tieu_de: 'Tên', khoa: 'ten' }, { tieu_de: 'Ghi chú', khoa: 'ghi_chu' }]} du_lieu={du_lieu} />
      </KhungDuLieu>
    </GiaoDienQuanTri>
  );
}
