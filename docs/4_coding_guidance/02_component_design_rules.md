# 02_component_design_rules

## Component rules

### Common components
- If reused in ≥2 screens → move to `src/components/common`.
- No business logic in common component.

### Layout components
- Public layout must include Header + Footer.
- Admin layout includes sider + content.

### Styling
- Use tokens in `src/styles/tokens.css`.
- Use CSS Modules for per-screen styles.
- Avoid inline style unless necessary for AntD layout.

### Accessibility
- Buttons must be keyboard-focusable
- Provide `aria-label` where icon-only.
