# VanNhaDep

## Chạy thử (cần Docker Desktop)
1. `copy .env.example .env` rồi sửa mật khẩu, JWT_KEY, CLOUDINARY_URL
2. `docker compose up --build`
3. Web: http://localhost:5174 — Quản trị: http://localhost:5174/#admin — API: http://localhost:8080/api/houses

Đổi số điện thoại ở `frontend/src/api.ts`. Ảnh trong `frontend/public` được cắt từ ảnh mẫu, hãy thay bằng ảnh thật.

## Deploy
1. **Neon**: tạo database. Đổi chuỗi kết nối sang dạng
   `Host=...neon.tech;Database=neondb;Username=...;Password=...;SSL Mode=Require`
2. **Render**: New Web Service, Root Directory `backend`, Runtime Docker.
   Biến môi trường: DATABASE_URL, JWT_KEY, ADMIN_EMAIL, ADMIN_PASSWORD, CLOUDINARY_URL, FRONTEND_URL (địa chỉ Vercel).
3. **Vercel**: Root Directory `frontend`, preset Vite, biến `VITE_API_URL` = địa chỉ Render.

## Lưu ý
- Bảng được tạo bằng EnsureCreated. Khi đổi cấu trúc dữ liệu cần chuyển sang EF Migrations.
- Xóa tin chưa xóa ảnh trên Cloudinary.
