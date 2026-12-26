# VanNhaDep

## Chạy thử (cần Docker Desktop)
1. `copy .env.example .env` rồi sửa mật khẩu, JWT_KEY, CLOUDINARY_URL
2. `docker compose up --build`
3. Web: http://localhost:5174 — Quản trị: http://localhost:5174/#admin — API: http://localhost:8080/api/houses

Đổi số điện thoại ở `frontend/src/api.ts`. Ảnh trong `frontend/public` được cắt từ ảnh mẫu, hãy thay bằng ảnh thật.

## Deploy
1. **Neon**: tạo project (Singapore), copy chuỗi `postgresql://...` (tắt Connection pooling).
2. **Render**: New > Blueprint > chọn repo (đọc `render.yaml`), điền DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD, CLOUDINARY_URL, FRONTEND_URL.
3. **Vercel**: Root Directory `frontend`, biến `VITE_API_URL` = địa chỉ Render.
4. Sửa FRONTEND_URL trên Render thành địa chỉ Vercel (nhiều địa chỉ cách nhau bằng dấu phẩy).

Đặt `SEED_DEMO=false` trên Render để không tạo lại tin mẫu.

## Lưu ý
- Bảng được tạo bằng EnsureCreated. Khi đổi cấu trúc dữ liệu cần chuyển sang EF Migrations.
- Xóa tin chưa xóa ảnh trên Cloudinary.
