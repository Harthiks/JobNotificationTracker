# KodNest Premium Build System

A premium SaaS design system for B2C product experiences. Calm, intentional, coherent, confident.

---

## Design Philosophy

- **Calm** — No visual noise, no animation overload
- **Intentional** — Every choice serves clarity
- **Coherent** — One mind designed it; no visual drift
- **Confident** — Strong typography, purposeful hierarchy

**Avoid:** Flashy, loud, playful, hackathon-style, gradients, glassmorphism, neon colors, decorative fonts, random spacing.

---

## Color System

Maximum 4 colors across the entire system.

| Token | Hex | Use |
|-------|-----|-----|
| `--kn-bg` | `#F7F6F3` | Background (off-white) |
| `--kn-text` | `#111111` | Primary text |
| `--kn-accent` | `#8B0000` | Accent (deep red) |
| `--kn-success` | `#4A5D4A` | Success (muted green) |
| `--kn-warning` | `#8B7355` | Warning (muted amber) |

---

## Typography

| Element | Font | Size | Line Height |
|---------|------|------|-------------|
| Headings | Cormorant Garamond (serif) | 2.5rem / 2rem / 1.5rem | 1.2–1.3 |
| Body | Inter (sans-serif) | 17px | 1.7 |
| Small | Inter | 14px | 1.5 |

- Body text max-width: **720px**
- No decorative fonts, no random sizes

---

## Spacing Scale

Use only these values. Never use random spacing (e.g. 13px, 27px).

| Token | Value |
|-------|-------|
| `--kn-space-xs` | 8px |
| `--kn-space-sm` | 16px |
| `--kn-space-md` | 24px |
| `--kn-space-lg` | 40px |
| `--kn-space-xl` | 64px |

---

## Global Layout Structure

Every page follows this order:

1. **Top Bar** — Project name (left) | Progress indicator (center) | Status badge (right)
2. **Context Header** — Large serif headline, 1-line subtext, clear purpose
3. **Primary Workspace (70%)** — Main product interaction; clean cards, predictable components
4. **Secondary Panel (30%)** — Step explanation, copyable prompt box, action buttons
5. **Proof Footer** — Checklist: □ UI Built □ Logic Working □ Test Passed □ Deployed

---

## Component Rules

- **Primary button** — Solid deep red (`--kn-accent`)
- **Secondary button** — Outlined, no fill
- **Same hover effect and border radius everywhere**
- **Inputs** — Clean borders, no heavy shadows, clear focus state
- **Cards** — Subtle border, no drop shadows, balanced padding

---

## Interaction Rules

- **Transitions:** 150–200ms, ease-in-out
- **No bounce, no parallax**

---

## Error & Empty States

- **Errors:** Explain what went wrong + how to fix. Never blame the user.
- **Empty states:** Provide next action. Never feel dead.

---

## File Structure

```
design-system/
├── tokens.css      # Colors, typography, spacing, transitions
├── base.css        # Reset, body, typography defaults
├── components.css  # Buttons, inputs, cards, badges
├── layout.css      # Top bar, context header, workspace, panel, footer
├── states.css      # Error and empty states
├── index.css       # Single import entry
└── README.md       # This documentation
```

---

## Usage

```html
<link rel="stylesheet" href="design-system/index.css">
```

```html
<div class="kn-layout">
  <header class="kn-topbar">
    <div class="kn-topbar__left">Project Name</div>
    <div class="kn-topbar__center">
      <span class="kn-progress">Step 1 / 5</span>
    </div>
    <div class="kn-topbar__right">
      <span class="kn-badge kn-badge--in-progress">In Progress</span>
    </div>
  </header>
  <section class="kn-context-header">
    <h1 class="kn-context-header__title">Context Headline</h1>
    <p class="kn-context-header__subtext">One-line subtext, clear purpose.</p>
  </section>
  <main class="kn-main">
    <div class="kn-workspace">...</div>
    <aside class="kn-panel">...</aside>
  </main>
  <footer class="kn-proof-footer">...</footer>
</div>
```
