# 04_ANTI_PATTERNS

## Anti-patterns (tuyệt đối tránh)

1. “Bịa thêm” UI section (FAQ, testimonial, blog) nếu PRD/Wireframe không có.
2. “Tự tiện” đổi label/button/copy theo ý.
3. Gọi API sai endpoint hoặc tự thêm query params.
4. Trộn UI + API call trực tiếp trong `index.tsx` (phải qua service/hook).
5. Bỏ qua error states (chỉ console.log).
6. Không đồng bộ trạng thái disable/loading với submit.
7. Dùng inline style tràn lan (ưu tiên token + CSS module).
