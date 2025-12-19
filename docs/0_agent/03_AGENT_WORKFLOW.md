# 03_AGENT_WORKFLOW

## Workflow chuẩn khi sinh code bằng Copilot

### Bước 1 — Chọn phạm vi công việc
- Chỉ chọn **1 screen** hoặc **1 module** mỗi lần.
- Ví dụ: “Implement G-03 Tour Registration end-to-end”.

### Bước 2 — Đọc đúng docs
- `docs/2_functional/03_screen_behavior_specs.md` → mục screen tương ứng
- `docs/3_technical/01_api_usage_map.md` → API cho screen
- `docs/3_technical/03_data_mapping.md` → mapping field
- `docs/2_functional/04_form_and_validation_rules.md` → validation
- `docs/2_functional/05_error_and_empty_states.md` → error mapping

### Bước 3 — Thực thi theo thứ tự file
Trong folder screen:
1) `schema.ts` (Zod models)
2) `service.ts` (API calls + response parsing)
3) `hooks.ts` (React Query hoặc state)
4) `index.tsx` (UI + state rendering)
5) `styles.module.css` (chỉ nếu cần)

### Bước 4 — Kiểm tra checklist
- Có loading/empty/error state?
- Disable submit khi invalid?
- Mapping error từ backend → UI message?
- Không thêm field ngoài spec?

### Bước 5 — Ghi chú TODO rõ ràng
Nếu spec thiếu/mâu thuẫn:
- Docs: ghi `TODO:` + “Suggested by AI”
- Code: thêm `// TODO(BA): ...`
