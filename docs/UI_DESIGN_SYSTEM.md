# CyberShield UI Design System

## 1. UI Design Approach & Rationale

CyberShield uses a light, professional dashboard interface designed for technical review work. The experience starts with a focused URL analyzer hero, then transitions into a structured results workspace after a scan begins.

The UI emphasizes:

- Clear visual hierarchy between the analyzer input, section toggle, and result panels.
- Calm enterprise styling with white surfaces, soft blue-gray backgrounds, and restrained shadows.
- Fast scan readability through score rings, metric rows, status cards, and compact subdomain tiles.
- Smooth transitions for hover, active tab states, loading progress, and expand/collapse details.

The design preserves the existing functionality while making the application feel more polished and production-ready.

## 2. Color Palette & Theme Guidelines

The application uses a light theme defined in `frontend/src/App.jsx`.

Primary palette:

- Indigo `#4f46e5`: Primary actions, active states, score emphasis, and brand identity.
- Blue `#2563eb`: Gradient starts and high-confidence visual accents.
- Teal `#0f766e`: Secondary accent for recon/subdomain states.

Semantic palette:

- Success `#059669`: Strong scores and resolved/healthy states.
- Warning `#d97706`: Performance opportunities and medium-priority improvements.
- Error `#dc2626`: Critical failures and low scores.
- Info `#0284c7`: Diagnostics and technical insight states.

Neutral palette:

- Page background `#f8fafc`: Soft light surface for reduced eye strain.
- Paper `#ffffff`: Primary card and input surface.
- Primary text `#1e293b`: High-contrast body and heading text.
- Secondary text `#64748b`: Supporting descriptions and metadata.
- Borders use translucent slate tones to keep structure visible without heaviness.

Gradients are used sparingly for important controls: the primary button, brand mark, active toggle cards, and gradient text.

## 3. Component Structure & Hierarchy

`frontend/src/App.jsx`

- Provides the global MUI `ThemeProvider`.
- Defines the light color palette, typography, card radius, button styling, and sticky header.
- Renders the page shell: header, main analyzer region, and footer.

`frontend/src/components/AnalyzerDashboard.jsx`

- Owns scan state, loading state, error state, and active tab state.
- Calls both backend APIs in parallel through `frontend/src/services/api.js`.
- Renders the hero search form, toggle/header cards, performance dashboard, diagnostics, opportunities, and subdomain results.

Internal UI helpers:

- `ScoreRing`: Circular score display with success/warning/error color mapping.
- `MetricRow`: Compact Core Web Vitals row layout.
- `ToggleHeaderCard`: Interactive card-based tab control with active/inactive states.
- `SectionTitle`: Consistent icon + eyebrow + heading pattern.
- `InsightCard`: Reusable result card for warning, success, and info states.

## 4. Toggle/Header Component Implementation Details

The toggle section is implemented as two card-based headers inside a subtle elevated control band.

Behavior:

- Active cards receive a gradient border and top accent line.
- Inactive cards remain white with a soft slate border.
- Hover states lift the card slightly and increase shadow depth.
- Active cards reveal an extra detail row using MUI `Collapse`.
- The subdomain card displays a dynamic badge when recon data is available.
- Cards support keyboard activation with `Enter` and `Space`.
- `aria-pressed` communicates the selected state to assistive technology.

Visual treatment:

- Performance uses a blue-to-indigo gradient.
- Recon uses a teal-to-sky gradient.
- Icons sit in square accent containers for stronger recognition.
- The toggle band separates navigation from data panels without feeling like a heavy tab bar.

## 5. Responsive Design Considerations

The layout is responsive across desktop, tablet, and mobile.

- The search input and button stack vertically on narrow screens.
- The hero heading uses breakpoint-based sizes to avoid mobile overflow.
- Toggle cards stack on mobile and sit side by side on tablet/desktop.
- The performance dashboard changes from two columns on large screens to one column on smaller screens.
- Subdomain tiles use responsive grid columns: single-column mobile, multi-column desktop.
- Cards use responsive padding so dense content remains readable on small screens.

## 6. Accessibility Best Practices Followed

- Text colors maintain strong contrast against the light background.
- Active states use more than color: elevation, border treatment, icon treatment, and expanded detail.
- Toggle cards are keyboard reachable with `tabIndex`, `role="button"`, and key handlers.
- `aria-pressed` exposes active/inactive state.
- Form controls retain native input semantics and required validation.
- Focus-visible styling is defined for interactive card controls.
- Loading states use visible progress indicators and skeletons.

## 7. Future Enhancement Recommendations

1. Add a history view for previous scans with timestamped score comparison.
2. Add export actions for PDF or CSV reporting.
3. Move API base URL configuration into a Vite environment variable.
4. Add dark mode as a fully tokenized alternate theme.
5. Add richer accessibility testing with automated contrast and keyboard-flow checks.
6. Introduce charting for score trends and Core Web Vitals changes over time.
7. Add empty/error state illustrations or compact guidance for failed external API calls.
