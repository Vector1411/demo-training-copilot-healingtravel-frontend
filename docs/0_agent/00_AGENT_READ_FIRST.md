# 00_AGENT_READ_FIRST

## Mục tiêu của pack này
Pack này cung cấp **ngữ cảnh đầy đủ (business → functional → technical → coding guidance)** để GitHub Copilot (và các agent) có thể:
- Sinh code FE đúng kiến trúc, đúng flow, đúng UI behavior.
- Không bịa thêm màn hình/API/field.
- Xử lý state (loading/empty/error) và validation theo spec.

## Quy tắc vàng
1. **Source-of-truth thứ tự ưu tiên**
   1) Wireframe & Screen Specification (layout/behavior)
   2) Frontend_Tech_UI_Spec (token, spacing, typography, copy contract, error mapping)
   3) API Spec (backend contract)
   4) PRD/SRS (scope, ưu tiên, ràng buộc)
2. Nếu thiếu/mâu thuẫn → ghi rõ **Suggested by AI** và gắn `// TODO(BA)` trong code + `TODO:` trong docs.
3. Không “tối ưu”, không thêm tính năng, không thêm UI section nếu spec không có.
4. Bám sát checklist: docs phải đủ 0_agent + 4 tầng.

## Cách đọc docs
- Bắt đầu: `docs/0_agent/02_CONTEXT_MAP.md`
- Sau đó: `docs/2_functional/02_screen_inventory.md` và `03_screen_behavior_specs.md`
- Cuối cùng: `docs/3_technical/01_api_usage_map.md` để map screen → API.
