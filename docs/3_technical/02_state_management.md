# 02_state_management

## State management strategy

### Local UI state
- Dùng React hooks trong `hooks.ts` của screen:
  - `submitting`, `errorCode`, `form` instance.

### Server state (React Query)
- Public tours, tour detail, admin lists dùng React Query:
  - caching theo `queryKey`
  - invalidate sau mutation (vd: update status).

### Form state
- AntD Form dùng ở skeleton (đã có).
- Nếu muốn đúng spec “React Hook Form + Zod”:
  - tạo adapter layer, nhưng **không** được thay đổi UX behavior.
  - TODO: chuyển dần theo `docs/4_coding_guidance/01_architecture_rules.md`
