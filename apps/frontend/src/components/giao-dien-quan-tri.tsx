'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, BookOpen, ClipboardCheck, FileSpreadsheet, LayoutDashboard, Logs, School2, Users } from 'lucide-react';
import { clsx } from 'clsx';

const menu = [
  { href: '/dashboard', nhan: 'Dashboard', icon: LayoutDashboard },
  { href: '/danh-muc/nam-hoc', nhan: 'Danh mục', icon: School2 },
  { href: '/cau-hoi', nhan: 'Ngân hàng câu hỏi', icon: BookOpen },
  { href: '/mau-cau-truc-de', nhan: 'Mẫu cấu trúc đề', icon: ClipboardCheck },
  { href: '/ky-thi', nhan: 'Kỳ thi', icon: Users },
  { href: '/ket-qua', nhan: 'Kết quả & báo cáo', icon: BarChart3 },
  { href: '/excel', nhan: 'Import / Export Excel', icon: FileSpreadsheet },
  { href: '/nhat-ky', nhan: 'Nhật ký', icon: Logs },
];

export function GiaoDienQuanTri({ tieu_de, mo_ta, children }: { tieu_de: string; mo_ta: string; children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-72 flex-col border-r border-slate-200 bg-slate-900 p-6 text-white lg:flex">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">QuizCodex</p>
            <h1 className="mt-2 text-2xl font-semibold">Quản lý thi trực tuyến</h1>
          </div>
          <nav className="mt-8 space-y-2">
            {menu.map((muc) => {
              const Icon = muc.icon;
              const dang_chon = pathname.startsWith(muc.href);
              return (
                <Link key={muc.href} href={muc.href} className={clsx('flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition', dang_chon ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800')}>
                  <Icon className="h-4 w-4" />
                  {muc.nhan}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="flex-1 p-6 lg:p-8">
          <header className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Trang quản trị / {tieu_de}</p>
                <h2 className="mt-1 text-3xl font-semibold text-slate-900">{tieu_de}</h2>
                <p className="mt-2 max-w-3xl text-sm text-slate-500">{mo_ta}</p>
              </div>
              <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                Xin chào, <span className="font-semibold text-slate-900">Quản trị hệ thống</span>
              </div>
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}
