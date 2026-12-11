# Atelier OG — Official Website

One-page corporate website for **Atelier OG**, positioned as both a digital solutions agency and a software product company.

## Positioning
- **Brand:** Atelier OG
- **Core message:** Digital Solutions. Smarter Businesses.
- **Business model:** Services + Products
- **Audience:** Small businesses, medium businesses, startups and enterprises
- **Domain:** https://atelierog.co.in

## One-page sections
1. Hero
2. About
3. Services
4. Products
5. Industries
6. Selected work
7. Process
8. Contact

## Approved service categories
- Design
- Excel & Data
- Digital Tools
- Business Automation

## Technology
- React + TypeScript + Vite
- Tailwind CSS available for utility styling; custom CSS tokens for the brand system
- Cloudflare Pages deployment target
- GitHub source control
- Static-first; no database or authentication required for the marketing site

## Local development
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment
Cloudflare Pages build settings:
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

Connect the custom domain `atelierog.co.in` after validating the production build and DNS configuration.

## Important implementation notes
- The contact form opens a prefilled email draft. It does not claim to store enquiries.
- Product cards distinguish concepts/in-development products from publicly launched products.
- No paid APIs, recurring subscriptions, authentication or database are required for V1.
- Do not publish unverified client logos, testimonials, performance claims or service prices.
