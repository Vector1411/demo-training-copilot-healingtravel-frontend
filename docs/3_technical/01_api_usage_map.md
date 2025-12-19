# 01_api_usage_map

## API usage map (Screen → API)

### Public
- G-01 Landing
  - GET `/tours` (params: `status=open` nếu backend hỗ trợ)
- G-02 Tour Detail
  - GET `/tours/:tourId`
- G-03 Registration
  - POST `/registrations`

### Admin
- A-01 Login
  - POST `/admin/login`
- A-03 Tour List
  - GET `/admin/tours`
- A-04 Tour Form
  - GET `/admin/tours/:tourId` (edit load)
  - POST `/admin/tours` (create)
  - PUT `/admin/tours/:tourId` (update)
- A-05 Registrations
  - GET `/admin/registrations` (TODO confirm)
  - PUT `/admin/registrations/:id`

## API contract notes
- Response envelope có thể là:
  - `{ success, data, message, errorCode }`
  - hoặc trực tiếp `data`
FE phải parse defensively nhưng không được “đoán” schema khác.
