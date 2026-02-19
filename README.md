# Linkpay – UPI Payment Collection Platform

A marketing website for a UPI payment collection platform. Accept UPI payments with dynamic QR links, payment pages, and zero per-transaction commission—only a flat fee applies.

## Overview

- **0% Commission** on UPI payments; keep 100% of what you earn
- **Payment Link** – One-time links shared via SMS, email, or chat
- **Wizard** – Embedded checkout in your site or app
- **Payment Page** – Hosted payment page in minutes
- **Payment Page+** – Custom domain and full branding

## Tech Stack

- **HTML5** – Semantic structure and accessibility
- **CSS3** – Custom properties (theme), animations, responsive layout
- **JavaScript** – Navigation, scroll effects, and interactions

No build step or framework required. Open `index.html` in a browser or serve the folder with any static server.

## Project Structure

```
Linkpay/
├── README.md           # This file
├── ARCHITECTURE.md     # Design and architecture documentation
├── index.html          # Single-page marketing site
├── css/
│   └── styles.css      # Theme, layout, animations
├── js/
│   └── main.js         # Navigation, scroll, and UI behavior
└── assets/             # Images, icons (optional)
```

## Getting Started

### Prerequisites

- A modern browser (Chrome, Firefox, Safari, Edge)
- Optional: a local static server (e.g. `npx serve`, Python `http.server`)

### Run Locally

**Option 1 – Direct file**

```bash
open index.html
```

**Option 2 – With a static server (recommended for links and assets)**

```bash
# Using Node.js (npx)
npx serve .

# Or Python 3
python3 -m http.server 8000
# Then open http://localhost:8000
```

## Features Reflected on the Site

- Hero section with 0% commission messaging
- Product options: Payment Link, Wizard, Payment Page, Payment Page+
- “How it works”: Sign Up & KYC → Generate Link → Share & Collect
- “Why businesses love us”: Flat fee, instant settlement, no website required, transparent pricing, real-time tracking
- Testimonials and trust section
- Coming soon: Payment Button, Payment Collection Reminder, Product Page
- Footer with company links, contact, and disclaimer

## Theme & Design

- **Theme**: Linkpay fintech landing (colors, typography, spacing)
- **Animations**: Fade-in on scroll, hover effects on cards and buttons
- **Responsive**: Layout adapts to mobile, tablet, and desktop

See `ARCHITECTURE.md` for design system, component structure, and architecture details.

## License

This project is for reference and portfolio use. Linkpay is the product; brand names and content are used for demonstration purposes.
