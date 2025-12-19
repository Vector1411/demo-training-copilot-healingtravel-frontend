# 05_error_and_empty_states

## Standard states & messaging

### Generic patterns
- Loading: Skeleton/Spinner + disable relevant actions
- Empty: AntD Empty component + one clear sentence
- Error: AntD Alert with message

### Error mapping (backend → UI)
> Nếu Frontend_Tech_UI_Spec có bảng errorCode cụ thể, phải đưa 1:1 vào đây.

#### Public
- TOUR_NOT_FOUND → “Không tìm thấy tour.”
- TOUR_CLOSED → “Tour đã đóng.”
- INVALID_INPUT → “Dữ liệu không hợp lệ.”
- REGISTRATION_FAILED → “Đăng ký thất bại. Vui lòng thử lại.”
- default → “Đã xảy ra lỗi. Vui lòng thử lại.”

#### Admin
- AUTH_FAILED / INVALID_CREDENTIALS → “Sai email hoặc password.”
- UNAUTHORIZED / TOKEN_EXPIRED → “Bạn không có quyền truy cập. Vui lòng đăng nhập lại.”
- default → generic

### Empty states
- Landing open tours empty: “Hiện chưa có tour đang mở.”
- Admin tours empty: “Chưa có tour nào.”
- Admin registrations empty: “Chưa có đăng ký nào.”
