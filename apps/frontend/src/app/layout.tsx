import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Quản lý thi trắc nghiệm',
  description: 'Phần quản lý cho hệ thống thi trắc nghiệm trực tuyến trong trường học',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
