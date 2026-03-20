# QuizCodex - Phần quản lý hệ thống thi trắc nghiệm

## 1. Mục tiêu
Dự án này triển khai phần **quản lý** cho hệ thống web thi trắc nghiệm trực tuyến trong trường học, theo hướng dễ triển khai, dễ mở rộng và bám sát nghiệp vụ thực tế.

## 2. Stack kỹ thuật
- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS.
- **Backend**: NestJS 10 + TypeScript.
- **ORM**: Prisma.
- **Database**: PostgreSQL.
- **Auth**: JWT + RBAC.
- **Import / Export**: ExcelJS.

## 3. Cấu trúc dự án
```text
apps/
  backend/   # API NestJS
  frontend/  # giao diện quản trị Next.js
packages/
  database/  # schema Prisma, seed dữ liệu mẫu
```

## 4. Chức năng quản lý đã khởi tạo
- Đăng nhập, đổi mật khẩu, JWT.
- Dashboard tổng quan.
- CRUD danh mục: năm học, học kỳ, môn học, phân môn, khối lớp, lớp học, giáo viên, học sinh, chủ đề, mức độ nhận thức, loại câu hỏi.
- Quản lý câu hỏi: thêm/sửa/xóa/xuất Excel.
- Quản lý mẫu cấu trúc đề.
- Quản lý kỳ thi: tạo kỳ thi, gán thí sinh, sinh đề thi, cập nhật trạng thái.
- Chấm tự luận và cập nhật kết quả tổng hợp.
- Báo cáo kết quả, phổ điểm, tỷ lệ đúng/sai câu hỏi.
- Nhật ký hệ thống, nhật ký import/export Excel.

## 5. Chuẩn bị môi trường
1. Cài Node.js 22+.
2. Bật Corepack và cài pnpm.
3. Sao chép `.env.example` thành `.env`.

## 6. Chạy bằng Docker Compose
```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- Swagger: http://localhost:3001/tai-lieu-api

## 7. Chạy thủ công
```bash
corepack enable
pnpm install
cp .env.example .env
pnpm --filter database generate
pnpm --filter database migrate
pnpm --filter database seed
pnpm dev
```

## 8. Tài khoản mẫu
- Quản trị hệ thống: `admin / Admin@123`
- Giáo viên: `gv.nguyenmai / Admin@123`
- Cán bộ khảo thí: `gv.lehoa / Admin@123`

## 9. Gợi ý phát triển tiếp
- Bổ sung upload file thật cho import Excel và bài tự luận.
- Bổ sung middleware ghi nhật ký tự động theo request.
- Hoàn thiện các màn hình create/edit với React Hook Form + Zod.
- Bổ sung test unit/integration cho các luồng chính.
