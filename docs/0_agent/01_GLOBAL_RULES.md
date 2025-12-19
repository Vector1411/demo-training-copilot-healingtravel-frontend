# 01_GLOBAL_RULES

## Global Rules (Áp dụng cho toàn dự án)

### R1. Không tự bịa
- Không tự tạo thêm screen/flow/API/field/validation/copy.
- Không tự thêm bảng thống kê, chart, KPI trong Admin Dashboard nếu wireframe không yêu cầu.

### R2. Deterministic UI behavior
Mọi hành vi UI phải deterministic:
- Loading: hiển thị Skeleton/Spinner và disable action liên quan.
- Empty: hiển thị Empty state theo spec.
- Error: hiển thị message theo mapping errorCode (nếu có), nếu không có → dùng generic message.
- Submit: disable khi invalid + trong lúc submit.

### R3. Strict contract: Screen ↔ API
- Mỗi screen chỉ gọi đúng các API được map trong `docs/3_technical/01_api_usage_map.md`.
- Không reuse API sai mục đích.
- Nếu backend envelope response không ổn định: parse defensively nhưng vẫn log TODO.

### R4. Copy contract
- String hiển thị cho user phải nằm trong `src/constants/strings.ts`.
- Nếu phát sinh string ngoài tài liệu: đặt `UNKNOWN_*` + TODO cập nhật spec.

### R5. Folder rules
- `src/screens/<ScreenCode>_<Name>/` luôn có: `index.tsx`, `hooks.ts`, `service.ts`, `schema.ts`.
- Component dùng chung để trong `src/components/common` hoặc `layout`.
- Service gọi API phải ở `service.ts` của screen hoặc `src/services/*`.

### R6. Error & telemetry
- Không gửi telemetry nếu spec không yêu cầu.
- Log debug chỉ khi cần (dev-only), không in token.

### R7. Security
- Admin routes phải có guard (token).
- Không lưu password.
- Không render HTML unsafe từ backend trừ khi spec cho phép (và có sanitize).
