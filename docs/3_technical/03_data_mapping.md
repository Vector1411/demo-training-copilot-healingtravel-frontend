# 03_data_mapping

## Data mapping (API ↔ UI)

### Tour model
API có thể dùng `title` hoặc `name` (mâu thuẫn tài liệu).
UI rule:
- Hiển thị `name ?? title ?? 'UNKNOWN_TOUR_TITLE'`
- `status` normalize: `toUpperCase()`

### Registration
Payload POST `/registrations`:
- tourId (from route)
- fullName, phone, email?, note?

Response:
- success acknowledgement + registration id (nếu có)

### Dates
- BA chưa xác nhận format:
  - ISO string? `YYYY-MM-DD`? timestamp?
Skeleton hiển thị thô string; A-04 dateRange mapping để TODO.
