# 02_CONTEXT_MAP

## Context Map (bản đồ tài liệu)

### 1) Business/Product
- `docs/1_business/*`
Mục tiêu: hiểu “vì sao hệ thống tồn tại”, scope, non-goals.

### 2) Functional (Screen/Flow/Feature)
- `docs/2_functional/*`
Mục tiêu: hiểu user làm gì trên từng màn hình, layout, UI state, validation, error states.

### 3) Technical (API/Data/Rules)
- `docs/3_technical/*`
Mục tiêu: hiểu FE gọi API nào, map data như thế nào, auth, performance/security rules.

### 4) Coding Guidance
- `docs/4_coding_guidance/*`
Mục tiêu: chuẩn kiến trúc, naming, conventions, ví dụ prompt cho Copilot.

## Context-to-Code Map (tóm tắt)
- Route definitions: `src/app/router/routes.ts`
- Public shell: `src/components/layout/PublicShell/*`
- Admin shell: `src/components/layout/AdminShell/*`
- API client: `src/services/api/http.ts`
- Token store: `src/services/auth/tokenStore.ts`
- Each screen folder: `src/screens/*`
