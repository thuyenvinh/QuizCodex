# Kiến trúc phần quản lý

## 1. Mô hình triển khai
- **Frontend**: Next.js App Router + TypeScript + Tailwind CSS.
- **Backend**: NestJS + JWT + RBAC + Prisma.
- **Cơ sở dữ liệu**: PostgreSQL, dùng schema Prisma bám sát tên bảng/cột tiếng Việt không dấu.
- **Import / Export**: ExcelJS.

## 2. Tổ chức mã nguồn
- `apps/frontend`: giao diện quản trị, layout quản trị, các màn hình quản lý.
- `apps/backend`: API quản trị, xác thực, phân quyền, dashboard, CRUD, báo cáo.
- `packages/database`: schema Prisma, seed dữ liệu mẫu.

## 3. Các luồng trọng tâm đã được khởi tạo
1. Đăng nhập quản trị bằng JWT.
2. Dashboard tổng hợp số liệu.
3. CRUD danh mục qua API động.
4. Quản lý ngân hàng câu hỏi, tạo/xóa/cập nhật và xuất Excel.
5. Quản lý kỳ thi, gán thí sinh, sinh đề thi.
6. Chấm tự luận và cập nhật kết quả tổng hợp.
7. Theo dõi nhật ký import/export và nhật ký hệ thống.
