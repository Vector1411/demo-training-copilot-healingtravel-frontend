# 01_architecture_rules

## Architecture rules

### Layering
UI (index.tsx) → hooks.ts → service.ts → http.ts

### Principles
- Single responsibility per file
- No API calls in JSX
- No side-effects in render
- Error mapping centralized per screen/hook

### Naming
- Screen folders: `G01_Landing`, `A03_AdminTourList`, ...
- Hook names: `use<ScreenPurpose>`
- Service functions: verb + noun (`fetchOpenTours`, `submitRegistration`)

### Routing
- Only define routes in `src/app/router/routes.ts`
- Do not hardcode strings in screen components.
