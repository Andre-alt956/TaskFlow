---
name: TaskFlow
colors:
  surface: '#fcf8ff'
  surface-dim: '#dcd8e5'
  surface-bright: '#fcf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f2ff'
  surface-container: '#f0ecf9'
  surface-container-high: '#eae6f4'
  surface-container-highest: '#e4e1ee'
  on-surface: '#1b1b24'
  on-surface-variant: '#464555'
  inverse-surface: '#302f39'
  inverse-on-surface: '#f3effc'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#684000'
  on-tertiary: '#ffffff'
  tertiary-container: '#885500'
  on-tertiary-container: '#ffd4a4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#fcf8ff'
  on-background: '#1b1b24'
  surface-variant: '#e4e1ee'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  stack-xl: 48px
---

## Brand & Style
The design system focuses on **Corporate Modernism** with a high emphasis on functional efficiency. The brand personality is professional, calm, and highly organized, designed to reduce the cognitive load inherent in remote project management. 

The aesthetic is characterized by a "Clear View" philosophy: expansive whitespace, precise alignment, and a strict information hierarchy. It avoids decorative flourishes in favor of utility, using subtle tonal shifts and refined typography to guide the user through complex workflows without friction.

## Colors
The palette is rooted in a professional "Deep Indigo" primary for high-priority actions and navigational focus. Functional colors are used sparingly and semantically: 
- **Success (Emerald):** Reserved exclusively for completion states and positive progress indicators.
- **Warning (Amber):** Used for looming deadlines and medium-priority alerts.
- **Neutrals:** A sophisticated range of cool grays provides the structural scaffolding. Backgrounds utilize the lightest tints to create a clean canvas, while dark slate tones ensure high legibility for body text and headers.

## Typography
This design system leverages **Inter** for its exceptional legibility and systematic feel. The type scale is strictly controlled to ensure clear vertical rhythm. 
- Use **Display** and **Headline** styles for page titles and section headers to establish immediate context.
- **Body-md** is the default for task descriptions and comments. 
- **Label-sm** uses uppercase styling for metadata (e.g., tags, timestamps) to differentiate it from actionable text.
- On mobile devices, `headline-lg` should scale down to 24px to maintain readability within narrower viewports.

## Layout & Spacing
The layout follows an **8px linear grid system** to ensure consistency across all components. 
- **Desktop:** 12-column fluid grid with a maximum container width of 1440px. Use 24px gutters.
- **Sidebars:** Fixed-width navigation (240px or 280px) to provide a stable anchor for the workspace.
- **Mobile:** 4-column fluid grid with 16px side margins. 
Generous padding (stack-lg) is encouraged between major sections to prevent visual clutter and help remote teams focus on one task cluster at a time.

## Elevation & Depth
Depth is communicated through **Ambient Shadows** and **Tonal Layering**. 
- **Level 0 (Background):** #F9FAFB – used for the main application canvas.
- **Level 1 (Surface):** #FFFFFF – used for cards, task items, and main content areas. Features a subtle 1px border (#E5E7EB).
- **Level 2 (Elevated):** Used for hover states on task cards. A soft, diffused shadow (0px 4px 6px -1px rgba(0, 0, 0, 0.1)) provides a tactile "lift" effect.
- **Level 3 (Overlay):** Used for modals and dropdowns. Employs a more pronounced shadow (0px 10px 15px -3px rgba(0, 0, 0, 0.1)) to focus user attention.

## Shapes
The shape language is consistently **Rounded**, striking a balance between corporate precision and modern friendliness. 
- **Standard (8px):** Applied to buttons, input fields, and small cards.
- **Large (16px):** Used for main containers and larger dashboard widgets.
- **Pill:** Reserved for status badges (e.g., "In Progress") and user avatars to create a distinct visual contrast against rectangular task blocks.

## Components
- **Buttons:** Primary buttons use the Deep Indigo background with white text. High-priority "Create Task" buttons may feature a subtle gradient. Secondary buttons use a light gray ghost style with indigo text.
- **Task Cards:** White surfaces with an 8px corner radius. They feature a left-border "indicator" using the Semantic colors (Emerald for done, Amber for high priority) to allow for quick scanning.
- **Input Fields:** Clean 1px borders (#D1D5DB) that transition to the Primary Indigo (2px) on focus. Labels are always positioned above the field for clarity.
- **Chips/Badges:** Small, pill-shaped elements with low-opacity backgrounds (e.g., 10% Emerald for a "Done" badge) and high-contrast text.
- **Lists:** Clean rows with 16px vertical padding, separated by subtle hairlines. Hover states should trigger a light gray tint (#F3F4F6) to provide immediate feedback.
- **Icons:** Use **Lucide** icons with a 2px stroke weight. Icons should always be accompanied by labels or tooltips to ensure accessibility for distributed teams.