# ALLTOOLS HUB – Global All-in-One Digital Utility Platform

ALLTOOLS HUB is a production-ready, ultra-fast, privacy-first digital utility platform built with React, Vite, TypeScript, and Tailwind CSS. It is architected for zero infrastructure maintenance costs, 100% browser-side processing, and seamless monetization through Google AdSense.

---

## 🏛 Platform Architecture

```
alltools-hub/
│
├── public/
│   ├── favicon.svg          # Modern SVG Brand Identity Logo
│   ├── robots.txt           # SEO Bot Permissions & Sitemap Locator
│   ├── sitemap.xml          # Search Engine Indexing Tree
│   ├── _redirects           # Cloudflare Pages SPA Routing Support
│   └── _headers             # Security Headers & Immutable Cache Rules
│
├── src/
│   ├── app/
│   │   ├── App.tsx          # Root Application & Dynamic Providers
│   │   └── routes.tsx       # Route definitions
│   │
│   ├── components/
│   │   ├── layout/          # Header, Footer, ToolLayout (Breadcrumbs, FAQs, How-to)
│   │   ├── common/          # SEOHead, ToolCard, DynamicIcon, AdSlot, Breadcrumbs
│   │   └── search/          # Global CMD+K / Search Modal (Filters, Recents, Favorites)
│   │
│   ├── registry/
│   │   └── tools.ts         # 260 Tool Master Registry with metadata & categorization
│   │
│   ├── tools/
│   │   ├── calculator/      # EMI, GST, Percentage, Age, Unit, Scientific, SIP, BMI
│   │   ├── student/         # CGPA, SGPA, Attendance Bunk, Pomodoro Timer
│   │   ├── invoice/         # GST & Non-GST Invoices with Logo, Items, Print/PDF
│   │   ├── image/           # Social Media Resizers (IG, YT, FB), Image Compressor
│   │   ├── business/        # Product Pricing & COGS, Margin & Markup
│   │   └── text/            # Word Counter, Case Converter, JSON Formatter, Encoder
│   │
│   ├── pages/               # HomePage, CategoryPage, ToolDispatcherPage, LegalPages
│   ├── context/             # ThemeContext (Dark/Light), FavoritesContext
│   └── types/               # Type definitions for Tools and Categories
│
├── tests/
│   └── calculators.node.test.mjs  # Automated Unit Tests
├── package.json
└── README.md
```

---

## 🚀 Key Features

### 1. Five Major Core Departments
1. **Calculators Hub (`/calculators`)**
   - Financial (EMI, Home Loan, SIP, Simple/Compound Interest, GST, Tax)
   - Mathematical (Scientific, Percentage, Ratio, Fractions, Statistics)
   - Everyday & Health Estimates (Age, Date Difference, Informational BMI & Calorie)
   - Universal Unit Converters (Length, Weight, Temperature, Area, Speed, Data)
2. **Student Utility Portal (`/students`)**
   - Academic CGPA / SGPA Calculators with 10.0 and 4.0 university scales
   - Attendance & Class Bunk Calculator (Shortage warnings & safe miss limits)
   - Pomodoro Focus Timer with Web Audio API chime notifications
3. **Business & Invoice Tools (`/business`)**
   - GST & Non-GST Tax Invoice Generator with client-side logo upload, HSN/SAC codes, CGST/SGST/IGST breakdown, payment details, and instant print/PDF export
   - Product Cost & Suggested Selling Price Calculator (COGS, Margin vs Markup)
4. **Social Media & Image Tools (`/social-media`)**
   - Social Media Image Resizer with official presets for Instagram, YouTube, Facebook, LinkedIn, WhatsApp, and X
   - Browser-side Image Compressor & Format Converter (JPG, PNG, WebP) with zero remote server upload
5. **Text & Writing Utilities (`/text-tools`)**
   - Word, character, sentence, paragraph, line counters, and reading/speaking duration
   - Case Converter (Sentence, Title, UPPER, lower, camelCase, snake_case, kebab-case)
   - JSON Formatter, Minifier, and Live Syntax Validator
   - URL & Base64 UTF-8 Encoders & Decoders

### 2. High Performance & Zero-Cost Infrastructure
- **100% Client-Side:** Calculations and image processing execute in the user's browser.
- **Zero Database / Server Overhead:** Low latency, high privacy, and infinite scalability.
- **On-Demand Code Splitting:** Every tool loads lazily (3 kB - 16 kB chunks).
- **Core Web Vitals & Accessibility:** Dark & Light modes, responsive layouts, accessible contrast.

### 3. Google AdSense & SEO Ready
- Built-in `AdSlot` components placed away from interactive controls.
- Dynamic `SEOHead` updates document titles, meta descriptions, canonical URLs, and Open Graph tags per tool.
- Ready `sitemap.xml`, `robots.txt`, `public/_headers`, and `public/_redirects`.

---

## 🛠 Getting Started Locally

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Run Automated Unit Tests
```bash
npm test
```

### Production Build
```bash
npm run build
```

---

## ☁ Cloudflare Pages Deployment

1. Connect your GitHub repository to **Cloudflare Pages**.
2. Select build framework: **Vite**
3. Build command: `npm run build`
4. Build output directory: `dist`
5. The included `public/_redirects` ensures seamless Single Page Application routing across all category and tool URLs.
