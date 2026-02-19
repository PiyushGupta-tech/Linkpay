# Linkpay – Architecture & Design Documentation

## 1. Purpose

This document describes the architecture, design system, and structure of the Linkpay marketing website—a single-page landing site for a UPI payment collection platform.

## 2. High-Level Architecture

### 2.1 Site Type

- **Single-page application (SPA-style)** – One HTML file with sections; navigation via anchor links and smooth scroll.
- **Static** – No server-side rendering; HTML, CSS, and JS are static assets.
- **Progressive enhancement** – Core content and layout work without JavaScript; JS adds interactions and polish.

### 2.2 Layer Overview

```
┌─────────────────────────────────────────────────────────┐
│  Presentation (HTML + CSS + JS)                          │
│  - index.html (structure, sections, semantics)            │
│  - css/styles.css (theme, layout, animations)            │
│  - js/main.js (nav, scroll, hover, optional effects)     │
└─────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────┐
│  Assets (optional)                                       │
│  - images, icons, logos (assets/)                        │
└─────────────────────────────────────────────────────────┘
```

- **HTML**: Sections (hero, products, how-it-works, benefits, testimonials, coming-soon, CTA, footer).
- **CSS**: Global theme (variables), layout (grid/flex), components (cards, buttons, nav), animations and hover states.
- **JS**: Header behavior (scroll/sticky), mobile menu, smooth scroll, optional scroll-triggered animations.

## 3. Page Structure (Sections)

| Section            | ID / Role        | Content Summary                                              |
|--------------------|------------------|--------------------------------------------------------------|
| Header / Nav      | `header`, `nav`  | Logo, nav links (Home, Partner, Pricing, About, Blog), Login, Create Account |
| Hero               | `#hero`          | “0% Commission on UPI payments”, CTA “Get Started”          |
| Payment options    | `#payment-options` | Cards: Payment Link, Wizard, Payment Page, Payment Page+   |
| How it works       | `#how-it-works`  | 3 steps: Sign Up & KYC, Generate Link, Share & Collect       |
| Why businesses love | `#why-smes`      | 5 benefit cards (Flat fee, Instant settlement, etc.)          |
| Trust / Social proof| `#trust`        | “Trusted by 1,200+ Businesses”, testimonials                 |
| Coming soon        | `#coming-soon`   | Payment Button, Payment Collection Reminder, Product Page     |
| Final CTA          | `#cta`            | “Ready to ditch per-transaction commissions?” + Get Started  |
| Footer             | `footer`          | Company links, contact, newsletter, disclaimer               |

## 4. Design System (Theme)

### 4.1 Color Palette

- **Primary**: Green/emerald (trust, UPI, growth) – e.g. `#0D9488`, `#059669`
- **Primary dark**: Deeper green for hover/emphasis – e.g. `#047857`
- **Background**: White `#FFFFFF`, light gray `#F8FAFC`, subtle gradient in hero
- **Text**: Dark gray/black `#0F172A`, `#334155`; muted `#64748B`
- **Accent**: Optional secondary for highlights (e.g. teal or blue)
- **Borders**: Light gray `#E2E8F0`

### 4.2 Typography

- **Headings**: Sans-serif (e.g. system-ui, Inter, or similar), bold; large hero headline, smaller section titles.
- **Body**: Same family, normal weight; comfortable line-height and max-width for readability.
- **Scale**: Clear hierarchy (h1 > h2 > h3) and consistent spacing.

### 4.3 Spacing & Layout

- **Container**: Max-width ~1200px, horizontal padding for mobile/desktop.
- **Sections**: Consistent vertical padding (e.g. 4rem–6rem on desktop, 2rem–3rem on mobile).
- **Grid**: CSS Grid for option cards (2x2 or 4 columns on desktop); flex for nav and small components.

### 4.4 Components

- **Buttons**: Primary (filled green), secondary (outline or ghost); border-radius 8px; hover state (darker/lift).
- **Cards**: White background, subtle shadow, border-radius; hover: slight lift (`transform: translateY(-4px)`), stronger shadow.
- **Nav**: Transparent over hero; solid background on scroll; mobile hamburger with slide-down menu.

## 5. Animations & Interactions

### 5.1 Scroll

- **Smooth scroll**: For in-page anchor links (`#how-it-works`, etc.).
- **Fade-in / slide-up**: Sections or cards animate in when they enter viewport (optional, via JS or CSS `@media (prefers-reduced-motion)` respected).

### 5.2 Hover

- **Cards**: `translateY(-4px)`, box-shadow increase, transition ~0.2–0.3s.
- **Buttons**: Background darken, optional scale(1.02).
- **Links**: Underline or color change with transition.

### 5.3 Hero

- Optional: Subtle gradient or background motion; CTA button with gentle pulse or hover emphasis.

## 6. Responsive Behavior

- **Breakpoints**: Mobile first; breakpoints at ~768px (tablet), ~1024px (desktop).
- **Nav**: Hamburger below ~768px; horizontal nav above.
- **Cards**: 1 column on small screens; 2 then 4 columns as width increases.
- **Typography**: Fluid or step-based font sizes; hero headline smaller on mobile.

## 7. Accessibility & Performance

- **Semantic HTML**: `header`, `nav`, `main`, `section`, `footer`, headings in order.
- **Focus**: Visible focus styles on interactive elements.
- **Reduced motion**: `prefers-reduced-motion: reduce` to tone down or disable non-essential animations.
- **Performance**: No heavy frameworks; minimal JS; CSS contained in one file for simple caching.

## 8. File Responsibilities

| File           | Responsibility                                                                 |
|----------------|-------------------------------------------------------------------------------|
| `index.html`   | Structure, sections, content, ARIA where needed, links to CSS/JS              |
| `css/styles.css` | Variables, reset/base, layout, components, theme, animations, responsive   |
| `js/main.js`   | Nav toggle, sticky header, smooth scroll, optional scroll observers           |

## 9. Future Considerations

- **CMS / content**: If content moves to a CMS, keep section IDs and structure so only content blocks change.
- **Analytics**: Placeholder for event tracking on CTAs and key sections.
- **i18n**: Structure supports adding language switcher and separate content blocks later.
- **Assets**: Logo and images can be added under `assets/` and referenced from HTML/CSS.

---

This architecture keeps the site simple, maintainable, and aligned with the Linkpay theme, colors, and interactions while remaining static and framework-free.
