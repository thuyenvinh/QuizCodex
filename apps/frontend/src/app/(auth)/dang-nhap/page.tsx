export default function TrangDangNhap() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-[1.2fr_0.8fr]">
        <div className="bg-gradient-to-br from-blue-700 to-slate-900 p-10 text-white">
          <p className="text-sm uppercase tracking-[0.4em] text-blue-100">QuizCodex</p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight">Hệ thống quản lý thi trắc nghiệm trực tuyến trong trường học</h1>
          <p className="mt-4 max-w-xl text-sm text-blue-100">
            Hỗ trợ quản lý danh mục, ngân hàng câu hỏi, kỳ thi, import/export Excel, chấm tự luận và báo cáo tập trung.
          </p>
        </div>
        <div className="p-10">
          <h2 className="text-2xl font-semibold text-slate-900">Đăng nhập quản trị</h2>
          <p className="mt-2 text-sm text-slate-500">Sử dụng tài khoản quản trị hoặc giáo viên/cán bộ khảo thí đã được phân quyền.</p>
          <form className="mt-8 space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700">Tên đăng nhập</span>
              <input className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-0 focus:border-blue-500" defaultValue="admin" />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700">Mật khẩu</span>
              <input type="password" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-0 focus:border-blue-500" defaultValue="Admin@123" />
            </label>
            <button type="submit" className="w-full rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700">
              Đăng nhập
            </button>
          </form>
          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-medium text-slate-900">Tài khoản mẫu</p>
            <p>Quản trị: admin / Admin@123</p>
            <p>Giáo viên: gv.nguyenmai / Admin@123</p>
          </div>
        </div>
      </section>
    </main>
  );
}
