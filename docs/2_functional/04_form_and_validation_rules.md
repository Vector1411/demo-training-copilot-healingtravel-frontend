# 04_form_and_validation_rules

## Validation rules

### Public registration (G-03)
- fullName: required, trim, 1..100 (TODO confirm max)
- phone: required, VN phone format (10 digits; allow leading 0 or +84) **TODO confirm exact regex**
- email: optional; if present must be valid email
- note: optional; max 500 chars (đã code)

### Admin login (A-01)
- email: required, valid email
- password: required, min 1

### Admin tour form (A-04)
- name: required
- description: required
- dateRange: required; must ensure end >= start
- status: required; enum DRAFT/OPEN/CLOSED
