# 04_auth_handling

## Auth handling (Admin)

### Token storage
- localStorage key: `adminToken`
- Attach Authorization header cho mọi request path bắt đầu bằng `/admin`.

### Route guard
- Admin routes bắt buộc đi qua `<RequireAdminAuth />`
- Fail-closed: không token → redirect `/admin/login`

### TODO (nếu có spec)
- Verify token expiry
- Refresh token flow
- RBAC
