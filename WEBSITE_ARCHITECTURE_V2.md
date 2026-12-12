# Atelier OG Website — Architecture V2

Status: proposed implementation architecture; this document does not change the live main site.
Working branch: website-v1-architecture
Production reference: main (GitHub Pages)

## 1. Non-negotiable design requirements

### Preserve the approved hero

The hero is a required brand asset, not a concept to reinterpret.

- Use the approved workspace photograph atelier-og-hero.webp from the current production branch without stretching, regenerating, recolouring or replacing it.
- Keep the exact content:
  - Navigation: Home / About / Services / Products / Industries / Portfolio / Contact
  - CTA: Start a Project →
  - Eyebrow: DIGITAL SOLUTIONS / SOFTWARE PRODUCTS / BUSINESS AUTOMATION
  - Heading: Digital Solutions. / Smarter Businesses.
  - Copy: We build digital solutions and software products that help businesses work smarter, grow faster and stay ahead.
  - Primary CTA: Explore Services →
  - Secondary CTA: Explore Products →
  - Footer indicator: SCROLL TO EXPLORE ↓
- Keep text as real HTML, aligned to the left. Keep the laptop and phone composition on the right.
- Desktop: same left/right composition, scaled proportionally to the available wide screen.
- Mobile: compact split composition in the first screen. Text remains on the left and the laptop/phone remain visible on the right. Do not stack the devices below the text, do not push the visual below the fold, and do not create a tall hero just to fit oversized copy.
- Use background-size: cover only when the crop is intentionally art-directed. Prefer an img with object-fit: contain or a responsive picture/layout when preserving the complete devices is required. Never stretch the source image.
- The AOG logo visible on the laptop and phone is part of the approved hero artwork. Do not add duplicate floating logo overlays.
- Header brand must use the exact approved SVG logo. Do not redraw, approximate, substitute with text, crop, or recolour the paths.

### Brand system

- Graphite / black / platinum-silver only.
- Dark surfaces: official white Atelier OG logo.
- Light surfaces: official black Atelier OG logo.
- Use the approved SVG paths from production logo.svg and logo-black.svg; the two Vite public copies have now been added at public/atelier-og-logo.svg and public/atelier-og-logo-black.svg.
- Do not use gold, cream, mint, purple, or invented gradients as brand accents.
- Project/product marks must use their own approved project logo assets. Never create a fake AOG monogram or replace a project logo with generic text.

## 2. Current production architecture (main)

The live root website is a static HTML/CSS/JavaScript site:

- index.html: page structure, navigation, hero, service catalogue, quote builder markup, portfolio, about and contact.
- style.css: global design, responsive rules and a long series of appended overrides.
- script.js: mobile navigation, quote calculations, add-ons, quantities, remove/update actions, modal, form validation and EmailJS submission.
- logo.svg / logo-black.svg: official parent brand marks.
- atelier-og-hero.webp: approved hero workspace artwork, including device branding.
- brand-assets/: approved project marks and brand guidelines, including AI-Review and Gym Manager.

### Existing functional behaviour to preserve

1. Responsive navigation menu.
2. Expandable service catalogue with categories:
   - Creative Design
   - Data & Excel
   - Digital Services
   - Automation (coming soon)
   - AI Solutions (coming soon)
3. Individual service detail cards with published starting prices, inclusions, delivery estimates and optional add-ons.
4. Quantity controls for applicable services.
5. Quote builder: add services, combine matching items, change quantity, remove items, calculate line totals and grand total.
6. Quote request modal containing the selected package, prices, conditions and delivery information.
7. EmailJS sends the enquiry to the admin template and customer confirmation template; status feedback, disabled submit state, reset on success and error handling are present.
8. Static portfolio/work section, About section and contact details.

The current site has no first-party database or server-side lead-management dashboard. The current enquiry flow depends on EmailJS and the configured templates.

## 3. Problems in the current production implementation

- The site is primarily one large HTML document, one large CSS file and one large JavaScript file. The JavaScript is approximately 837 lines and the CSS contains many successive override blocks.
- Repeated hero/media-query overrides make responsive behaviour difficult to reason about and have already contributed to mobile hero regressions.
- The navigation labels do not map cleanly to distinct content: Products and Portfolio point to the same work section; Industries points to About. Products and Industries are not separate production sections.
- The service catalogue is functionally rich but tightly coupled to HTML data attributes and DOM event handlers. It is hard to maintain as the catalogue grows.
- The production repository contains mixed/legacy application structures. The root package.json declares Next.js, while the published root experience is static HTML. The repository also contains a separate app/ Next.js tree and other microsite/portfolio paths. The actual publishing path and application build path are therefore not self-evident.
- The current work cards do not provide a consistent, structured product/project identity system. Project logos and statuses are not managed from one reusable data source.
- Some navigation destinations and section labels are placeholders or shared anchors rather than complete information architecture.
- SEO metadata exists but needs a consistent page-level audit (canonical URL, social preview image, structured data, sitemap/robots and titles/descriptions).
- Accessibility needs a deliberate pass: keyboard/focus states, accordion semantics, menu state, form error association, contrast and reduced-motion handling.
- Enquiry records are not stored on the site. EmailJS is the current delivery mechanism; there is no CRM/dashboard, enquiry history or server-side validation.

## 4. Existing V1 architecture branch review

The open draft PR #10 (website-v1-architecture) introduces React + TypeScript + Vite and separates the page into reusable data-driven sections. It adds:

- About, Services, Products, Industries, Work, Process and Contact sections.
- Four approved service categories.
- Product status labels such as In development / Product direction.
- A responsive React navigation menu and a contact form.
- A build-validation workflow.

However, the current branch is not yet a production-ready replacement:

- Its hero is a new abstract orbit illustration, not the approved laptop/phone hero image and exact approved copy.
- The mobile hero is not the approved compact split composition.
- The original production service catalogue, prices, add-ons, delivery estimates and quote builder are absent.
- Its contact form opens a prefilled mailto: draft; it does not preserve the current EmailJS admin + customer notification flow.
- Its work cards render a text-based AO/G treatment instead of using the actual approved project logos.
- Its original atelier-og-logo.svg contained the literal placeholder REPLACE_SVG. This has now been replaced with the exact production white logo; official white and black logo files are also present in Vite's public/ directory.
- Its README proposes Cloudflare Pages, while the live site is currently deployed through GitHub Pages. Hosting and custom-domain ownership must be selected and validated before cutover.
- The PR recorded two high-severity dependency advisories at the time it was opened; these must be reviewed and resolved before release.

## 5. Target architecture V2

Use one maintainable React + TypeScript + Vite application for the parent marketing website. Keep it static-first; the marketing website does not need a database or authentication in V1.

### Proposed source structure

~~~text
src/
  app/
    App.tsx
    routes.ts
  components/
    layout/
      SiteHeader.tsx
      MobileNavigation.tsx
      SiteFooter.tsx
    hero/
      HeroSection.tsx
      HeroArtwork.tsx
    sections/
      AboutSection.tsx
      ServicesSection.tsx
      ProductsSection.tsx
      IndustriesSection.tsx
      PortfolioSection.tsx
      ProcessSection.tsx
      ContactSection.tsx
    services/
      ServiceCategory.tsx
      ServiceItem.tsx
      ServiceAddons.tsx
      QuoteBuilder.tsx
      QuoteRequestModal.tsx
    ui/
      Button.tsx
      SectionHeading.tsx
      StatusLabel.tsx
  data/
    navigation.ts
    services.ts
    products.ts
    industries.ts
    projects.ts
    process.ts
  lib/
    quote-calculator.ts
    email-service.ts
    validation.ts
  styles/
    tokens.css
    global.css
    components.css
  main.tsx
public/
  atelier-og-hero.webp
  atelier-og-logo.svg
  atelier-og-logo-black.svg
  brand-assets/
    AI-Review/
    Gym-Manager/
~~~

### Component responsibilities

- HeroSection: exact approved hero copy, image and responsive layout. No unrelated art or generated replacement.
- SiteHeader: exact logo, approved nav labels, active section state and mobile menu.
- ServicesSection: reads the complete existing catalogue from data/services.ts; no service, price, add-on or delivery detail is silently dropped.
- QuoteBuilder: pure calculation functions separated from presentation. Add/update/remove/quantity/add-on behaviour must match production.
- QuoteRequestModal: accessible dialog with selected service details, customer fields, validation and explicit sending/success/error states.
- email-service: preserve current EmailJS admin and customer notifications until a separately approved backend is introduced. Keep credentials/configuration out of source where possible and document the public-key exposure model.
- ProductsSection: Digital Menu, QR Management and Business OS with truthful lifecycle labels (live, in development, planned/product direction).
- IndustriesSection: Restaurants & hospitality, Retail & commerce, Service businesses, Startups & growing teams.
- PortfolioSection: only verified projects, using approved project logos/screenshots and real destination URLs.
- ProcessSection: Discover → Plan → Create → Deliver.
- ContactSection: general enquiry route distinct from the service quote request.

### Navigation and page order

1. Hero
2. About
3. Services
4. Products
5. Industries
6. Portfolio
7. Process
8. Contact

Every navigation item must point to its own section ID. Do not reuse About/Work as substitutes for Industries/Products.

## 6. Asset and logo rules

- Parent brand logo: use only the exact official SVG files.
- Hero device logos: retain the logo artwork already embedded in the approved hero image.
- AI-Review: use its approved black/white logo and app icon from brand-assets/AI-Review/.
- Gym Manager: use its approved black/white logo and app icon from brand-assets/Gym-Manager/.
- Digital Vision, Digital Catalogue and AI-Poster: use only their approved project assets once the correct files are present; do not fabricate missing marks.
- Keep the central brand-assets/ master set and the relevant project repository copies in sync.
- Store image dimensions, formats, alt text and intended background variants in an asset manifest.

## 7. Hosting and deployment

The Vite production build outputs dist/. The target hosting proposal in the V1 branch is Cloudflare Pages, but the production site currently uses GitHub Pages. Do not change DNS, the custom domain, or production publishing until one hosting target is explicitly selected and its HTTPS/domain configuration is verified.

Release gates:
1. Vite production build passes.
2. Dependency audit is reviewed; no unresolved high-severity issue is accepted without an explicit decision.
3. Hero is visually checked at common mobile widths, tablet widths and laptop/desktop widths.
4. The full quote-builder behaviour passes a manual regression checklist.
5. EmailJS admin and customer delivery are both tested end-to-end.
6. Every logo is verified against the approved source file.
7. SEO, accessibility, links, forms and console/network errors are checked.
8. Preview is approved before merge; production main and domain remain untouched until cutover approval.

## 8. Feature parity checklist

| Capability | Production main | V1 draft branch | V2 target |
|---|---|---|---|
| Approved laptop/phone hero | Yes | No | Must preserve |
| Exact hero text/navigation | Yes | No | Must preserve |
| Responsive compact split mobile hero | Regression-prone | No | Must implement/test |
| Official parent logo | Yes | Placeholder fixed in branch | Exact SVG only |
| Separate Products section | No | Yes | Yes |
| Separate Industries section | No | Yes | Yes |
| Portfolio/work | Basic | Yes | Yes, verified assets |
| Process section | No | Yes | Yes |
| Full priced service catalogue | Yes | No | Preserve all |
| Add-ons and quantities | Yes | No | Preserve all |
| Quote builder and modal | Yes | No | Preserve all |
| Admin + customer email notifications | Yes (EmailJS) | No (mailto only) | Preserve/test |
| Lead database/dashboard | No | No | Not required for V1 |
| Modular components/data | No | Partial | Yes |
| Build validation | Unclear/mixed | Yes | Required |
| Hosting/domain plan | GitHub Pages live | Cloudflare Pages proposed | Decide before cutover |

## 9. Migration strategy

1. Freeze the current production branch as the functional reference; do not redesign or overwrite it during development.
2. Complete V2 on the isolated architecture branch.
3. Bring the approved hero image into the branch unchanged and implement the exact split layout.
4. Port the production service catalogue and quote-builder behaviour into typed data and reusable React components.
5. Restore and test the EmailJS dual-notification flow.
6. Replace placeholder work-card marks with verified project logos and project visuals.
7. Resolve the hosting choice and dependency audit.
8. Run mobile/tablet/desktop, functionality, accessibility and SEO checks.
9. Compare the preview against production and obtain approval.
10. Merge and cut over the domain only after explicit release approval.

**Principle:** rebuild the implementation, not the approved brand experience or working business functions.
