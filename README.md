# EagleEye Cyber Technologies Website

> Enterprise-grade cybersecurity website built with Next.js 14, TypeScript, and Tailwind CSS

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)](https://tailwindcss.com/)

## Overview

A production-ready, enterprise-grade website for EagleEye Cyber Technologies, LLC - a cybersecurity firm specializing in government and enterprise security solutions. This website demonstrates world-class design, technical sophistication, and compliance with government security standards.

**Design Philosophy**: Vigilant. Intelligent. Uncompromising.

## Features

### Design & UX

- **Dark-mode primary theme** with cyber-inspired color palette
- **Animated hero section** with canvas-based particle network
- **Professional component library** with consistent design system
- **Responsive layouts** optimized for all devices
- **Smooth animations** using CSS and canvas (Framer Motion ready)
- **Accessibility-first** with WCAG 2.1 AA compliance

### Technical Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom design tokens
- **Font**: Inter (Google Fonts)
- **Icons**: SVG-based custom icons
- **Performance**: Optimized for Lighthouse scores 90+

### Content Architecture

#### Homepage
- Hero with animated background
- Value propositions (4 key pillars)
- Services overview (12+ services)
- Industries served
- Security philosophy
- Resources preview
- Contact CTA

#### Services (Full-Spectrum)
- Cybersecurity Consulting
- Zero Trust Architecture
- Compliance & GRC (NIST, FedRAMP, ISO)
- Managed Security Services
- Continuous Monitoring
- Incident Response
- Network & Application Security
- Data Protection
- Cloud Security
- Security Audits
- Training & Awareness
- RMF Lifecycle Support

#### Industries
- Government (Federal, State, Local)
- Enterprise
- Financial Services
- Higher Education

#### Company
- About Us / Mission
- Leadership
- Certifications
- Contract Vehicles

#### Resources
- Blog
- Webinars
- News

## Getting Started

### Prerequisites

- Node.js 18+ and npm 9+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/Eagle-Eye-Cyber-Technology.git
cd Eagle-Eye-Cyber-Technology

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

### Development Commands

```bash
npm run dev          # Start development server
npm run build        # Create production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check
```

## Project Structure

```
Eagle-Eye-Cyber-Technology/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── layout.tsx           # Root layout with header/footer
│   │   ├── page.tsx             # Homepage
│   │   ├── globals.css          # Global styles and utilities
│   │   ├── services/            # Services pages
│   │   │   ├── page.tsx         # Services overview
│   │   │   └── zero-trust/      # Individual service pages
│   │   ├── industries/          # Industry pages
│   │   │   └── government/      # Government industry page
│   │   ├── about/               # About pages
│   │   └── contact/             # Contact page
│   ├── components/
│   │   ├── layout/              # Layout components
│   │   │   ├── Header.tsx       # Navigation header
│   │   │   └── Footer.tsx       # Site footer
│   │   └── home/                # Homepage components
│   │       ├── Hero.tsx         # Animated hero section
│   │       ├── ValuePillars.tsx
│   │       ├── ServicesOverview.tsx
│   │       ├── IndustriesServed.tsx
│   │       ├── SecurityPhilosophy.tsx
│   │       ├── ResourcesPreview.tsx
│   │       └── FinalCTA.tsx
│   └── lib/
│       └── utils.ts             # Utility functions
├── public/                       # Static assets
├── DESIGN_SYSTEM.md             # Comprehensive design documentation
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Design System

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for comprehensive documentation including:

- Color system and palettes
- Typography scale and hierarchy
- Spacing and layout grid
- Component specifications
- Animation guidelines
- Accessibility standards
- SEO architecture
- Performance benchmarks

### Key Design Tokens

```css
/* Primary Colors */
--color-primary: #06b6d4 (Cyber Cyan)
--color-primary-bright: #22d3ee
--color-background-primary: #0a0e1a (Deep Space Black)

/* Typography */
Font Family: Inter
Display: 72px / 60px / 48px
Headings: 36px down to 18px
Body: 16px (1rem)

/* Spacing */
Section Padding: 120px (desktop), 64px (mobile)
Container Max: 1440px
```

## Key Features Explained

### Animated Hero Section

The homepage hero uses HTML5 Canvas to create an animated particle network that represents connectivity and security. The animation is:
- GPU-accelerated for 60fps performance
- Responsive to screen size
- Subtle and professional (not distracting)

### Navigation System

- **Desktop**: Hover-activated dropdown menus for Services and Industries
- **Mobile**: Full-screen slide-in menu with touch-optimized targets
- **Sticky header** with blur backdrop on scroll
- **Smooth transitions** throughout

### Services Architecture

Services are organized by category:
1. Strategic & Advisory
2. Security Operations
3. Infrastructure & Architecture
4. Data & Application Security
5. Assessment & Training
6. Specialized Services

Each service page follows a consistent template:
- Overview and value proposition
- Key capabilities
- Target audience
- Implementation process
- Compliance frameworks
- Related services
- CTA for consultation

### Performance Optimizations

- Next.js App Router for optimal code splitting
- Image optimization with next/image
- Font preloading for reduced CLS
- CSS-in-JS avoided for better performance
- Minimal JavaScript bundle

### SEO Optimizations

- Semantic HTML structure
- Meta tags on all pages
- Open Graph tags
- Proper heading hierarchy
- Descriptive alt text
- Clean URL structure

## Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Focus indicators on all interactive elements
- Proper ARIA labels
- Screen reader tested
- Color contrast ratios meet standards
- Respects prefers-reduced-motion

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

This Next.js application can be deployed to:
- AWS Amplify
- Netlify
- Cloudflare Pages
- Self-hosted with Node.js

## Environment Variables

Create a `.env.local` file for environment-specific configuration:

```bash
# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-ga-id

# Contact Form (when implemented)
NEXT_PUBLIC_FORM_ENDPOINT=your-endpoint
```

## Contributing

This is a production website for EagleEye Cyber Technologies, LLC. For contributions or modifications, please contact the development team.

## Security

Security is our business. This website follows security best practices:
- No exposed API keys or secrets
- CSP headers configured
- XSS protection enabled
- HTTPS required in production
- Regular dependency updates

## License

Proprietary - EagleEye Cyber Technologies, LLC. All rights reserved.

## Support

For questions or support:
- Email: contact@eagleeye-cyber.com
- Phone: (800) 555-1234

---

**Built with excellence for government and enterprise cybersecurity.**

© 2025 EagleEye Cyber Technologies, LLC
