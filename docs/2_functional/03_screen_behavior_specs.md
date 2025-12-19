# 03_screen_behavior_specs

## Screen behavior specs (chi tiết)

> Lưu ý: Nếu BA có wireframe chi tiết hơn, phải copy 1:1 vào đây và cập nhật code.

### G-01 Landing
**Mục tiêu:** giới thiệu & liệt kê tour đang mở.

**Header (sticky)**
- Logo (click → `/`)
- Menu:
  - “Giới thiệu” → scroll `#about`
  - “Tour” → scroll `#tours`
  - “Liên hệ” → scroll `#contact`
- Button “Đăng nhập” (admin) → `/admin/login`

**Hero section**
- Headline + subhead + CTA “Xem các tour”
- Background theo UI spec (tươi sáng, xanh lá chủ đạo)

**About section**
- Text marketing (nếu BA không có nội dung → `UNKNOWN_*`)

**Services section**
- 3 cards dịch vụ (nếu BA không có nội dung → `UNKNOWN_*`)

**Open tours section**
- Data: danh sách tour OPEN
- Card gồm: thumbnail, title, date range, action “Xem chi tiết”
- Click card/button → `/tours/:tourId`
- Loading: skeleton list
- Empty: “Hiện chưa có tour đang mở.”
- Error: generic error message

### G-02 Tour Detail
**Inputs:** `tourId` từ route param.
**Data:** GET tour detail.

**Gallery**
- Nếu có `images[]` → Carousel
- Nếu không → placeholder area

**Meta**
- Title
- Date range
- Status badge
- Button “Đăng ký tour”
  - Enabled chỉ khi status OPEN
  - Nếu CLOSED/DRAFT → disabled

**Sections**
- “Mô tả” render `description`
- “Lịch trình” render `itinerary` (fallback `detailContent`)

**States**
- Loading: skeleton
- Not found: 404 result
- Error: alert generic

### G-03 Registration Form
**Inputs:** `tourId` route param.
**Fields**
- fullName (required)
- phone (required, VN phone format)
- email (optional, email format)
- note (optional, max 500 chars)

**Submit**
- POST registration payload includes tourId
- On success:
  - toast “Đăng ký thành công”
  - navigate → `/tours/:tourId`
- On error:
  - Map backend errorCode → UI message (xem `05_error_and_empty_states.md`)
- Disable submit khi invalid + trong lúc submit.

### A-01 Admin Login
**Fields**
- email (required, email format)
- password (required)

**Submit**
- POST /admin/login
- On success: store token, redirect `/admin`
- On fail: show “Sai email hoặc password.”

### A-03 Admin Tour List
**Table columns tối thiểu**
- Name/title
- Date range
- Status
- Action: Edit

**Actions**
- Button “Tạo tour mới” → `/admin/tours/new`

### A-04 Admin Tour Form
**Modes:** create/edit.
**Fields tối thiểu** (phải mở rộng theo BA):
- name
- description
- date range
- status

**Submit**
- create: POST /admin/tours
- edit: PUT /admin/tours/:id
- On success: back to list

### A-05 Admin Registrations
**Table**
- fullName, phone, email
- status dropdown (NEW/CONTACTED/DONE)
- On change: PUT /admin/registrations/:id
