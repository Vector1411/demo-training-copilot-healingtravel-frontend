# 05_task_list_for_copilot

## Task list (thực thi theo thứ tự)

### T0 — Sanity
- `pnpm dev` chạy được.
- Routes render được 3 public screens + admin shell.

### T1 — Complete API contracts (1:1)
- Parse API Spec để fix mâu thuẫn:
  - Tour fields (title vs name)
  - status casing
  - registrations endpoints
- Update docs/3_technical/03_data_mapping.md

### T2 — Implement strict validation
- VN phone regex + trim
- Enforce max length constraints
- Disable submit when invalid

### T3 — Implement error mapping
- Centralize error mapping tables in each hook
- Show correct message per errorCode

### T4 — Finish admin tour form
- Implement dateRange mapping (dayjs)
- Support optional fields per spec (price, images, itinerary, location, ...)

### T5 — UX polish (only if spec allows)
- Empty states text per spec
- Confirm copy contract in Frontend_Tech_UI_Spec
