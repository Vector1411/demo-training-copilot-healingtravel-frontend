# 05_performance_and_security

## Performance
- Mobile-first:
  - Limit re-renders
  - Use Skeleton in lists
  - Use lazy-load images (TODO)
- Caching:
  - tours list cache
  - invalidate after mutations

## Security
- Không log token
- Sanitize rich content nếu backend trả HTML (currently render as plain text)
- Admin endpoints phải có Authorization header
