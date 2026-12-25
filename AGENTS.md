# AGENTS.md — Luxury Gold Jewelry Catalog MVP

## 1. Project mission

Build a premium Persian gold jewelry gallery website that can be deployed on Vercel and presented to prospective gold-shop clients as a fully functional portfolio demo.

This is a **catalogue and enquiry website, not an e-commerce checkout experience**. Its purpose is to make a jewelry business look prestigious, showcase its collections, display the current market price of gold, and encourage customers to contact the shop.

The finished website must feel like the digital flagship of an established luxury jewelry brand, not a generic template or an AI-generated demo.

## 2. Working instructions for the coding agent

- Read this entire file before starting.
- Inspect the repository, existing dependencies, and available agent skills first. Use relevant skills for frontend design, UI/UX, animation, image generation, accessibility, browser testing, and deployment. Install or enable useful skills when supported by the environment and necessary for the task.
- Build the project in clearly defined phases. Keep the application runnable at every phase.
- Do not ask for routine design decisions. Make thoughtful decisions consistent with this brief. Ask only when a missing requirement genuinely blocks progress.
- Use current official documentation when integrating unfamiliar or version-sensitive functionality.
- Never overwrite unrelated existing work or expose credentials.
- Do not call a page complete until it has been checked at desktop and mobile sizes.
- Prioritize visual quality, actual functionality, maintainability, and performance over adding unnecessary features.

## 3. Technology stack

- React
- TypeScript (strict mode)
- Vite
- Tailwind CSS
- Motion for React (`motion/react`) for animation
- React Router for navigation
- Vercel for hosting
- A Vercel serverless function for the Arzdigital gold-price API
- Local typed data for jewelry, categories, collections, and site configuration

Use lightweight dependencies. Do not introduce Next.js, a dedicated backend, a database, a CMS, an authentication system, or a payment gateway.

Use the project's existing package manager if one is already configured.

## 4. Language and audience

- Target audience: Iranian jewelry customers and potential jewelry-shop owners evaluating the demo.
- The website is Persian-first, entirely RTL.
- Set `lang="fa"` and `dir="rtl"` at the document level.
- Use high-quality, licensed Persian typography (e.g. Vazirmatn or another suitable typeface), with a refined Latin typeface only where needed.
- Format prices, weights, dates and numbers consistently for Persian users.
- Use natural, concise Persian copy. No lorem ipsum, machine-translated text, or unnecessary sales slogans.
- Keep the brand name, logo, business details, phone, messaging links and social links configurable.
- Begin with an original fictional brand and clearly identifiable sample business details. Do not impersonate a real business or invent real contact information.

## 5. Design direction

### References

Use these as research references for the Iranian jewelry market, product presentation, category organization, and gold-rate visibility:

- https://remasgallery.com/
- https://mavigoldgallery.com/

Inspect them when browsing is available. Create an original brand identity, layout, assets, and interaction system. Do not reproduce either site's proprietary design, branding, photography, copy, or exact page structure.

### Visual identity

Create an editorial, high-end jewelry aesthetic with exceptional art direction.

- Suggested palette: deep espresso or near-black, warm ivory, champagne gold, and muted stone neutrals.
- Balance cinematic dark sections with warm light sections; the whole website should not be uniformly dark or uniformly gold.
- Use gold accents sparingly, not on every border or surface.
- Favor disciplined typography, spacious layouts, thin dividers, sharp or softly restrained corners, and carefully composed photography.
- Mix full-bleed editorial imagery, jewelry macro shots, on-model photographs, textured backgrounds, and clean product galleries.
- Design an original text-based wordmark or logo for the fictional brand.
- Use visual hierarchy and generous negative space to convey prestige.
- Vary section compositions rather than repeating identical card grids.
- Avoid excessive glassmorphism, neon colors, generic purple gradients, floating blobs, oversized rounded cards, cheap glitter effects, random decorative badges, and predictable SaaS-style design.
- All sections must serve a real purpose: showcase products, communicate brand quality, expose gold rates, or convert interest into enquiries.

## 6. Required routes

| Route | Purpose |
| --- | --- |
| `/` | Long flagship landing page |
| `/catalog` | All products with search, filters, and sorting |
| `/catalog?category=...` | Filtered category view, with shareable URL |
| `/product/:slug` | Individual jewelry item details |
| `/collections` | Editorial collection overview |
| `/collections/:slug` | Collection details and related jewelry |
| `/about` | Brand story and craftsmanship |
| `/contact` | Contact and enquiry options |
| `*` | Designed Persian 404 page |

Every visible navigation item and CTA must lead to a real destination or perform a meaningful action. Back/forward navigation and direct visits to nested routes must work in the deployed application.

## 7. Global header and navigation

- A slim, refined gold-market strip displaying the latest available price of one gram of 18-karat gold in toman, with freshness indicators.
- Distinctive wordmark, main navigation, catalog entry and enquiry/contact action.
- Sticky navigation on scroll with a tasteful change in background and size if appropriate.
- Responsive mobile menu with accessible focus handling, scroll locking and Escape-to-close behavior.
- Provide useful catalog search access without distracting from the brand.
- Optional lightweight collection dropdown or mega menu if it improves navigation.
- Do not include cart, checkout, account, or payment icons.

## 8. Flagship landing page — highest design priority

The homepage needs to be long, genuinely impressive, and memorable. Build a deliberate editorial narrative instead of a short landing page with repeated generic sections.

Recommended structure (adjust it if the final composition benefits):

1. **Cinematic hero**
   - Large high-quality jewelry campaign image or coordinated editorial imagery.
   - Powerful but restrained Persian headline.
   - Clear primary action to explore the catalog and secondary action to discover collections.
   - Elegant Motion entrance sequence; content remains readable and functional without animation.

2. **Signature categories**
   - Visually distinct category tiles with jewelry photography.
   - Rings, necklaces/pendants, bracelets/bangles, earrings, and sets.
   - Each tile navigates to its filtered catalog.

3. **New arrivals**
   - Curated product rail or editorial grid using real product images.
   - Product names, core specifications and detail links.

4. **Featured collection editorial**
   - Large asymmetrical or split-screen composition.
   - Lifestyle imagery, concise collection narrative and strong CTA.

5. **Current gold rate**
   - Tastefully integrated, prominent rate panel for 18-karat gold.
   - Price per gram in toman, last update, and optional 24-hour percentage change when provided.
   - Explain that it is the market gold rate, not a final jewelry quotation.

6. **Signature or bestselling pieces**
   - Separate visual treatment from new arrivals.
   - Use curated demo labels honestly; do not fabricate real sales statistics.

7. **Craftsmanship / materials story**
   - Immersive close-up imagery focused on jewelry details.
   - Short original copy, visually structured rather than dense text.

8. **Shop by occasion or style**
   - Curated collections such as minimal, everyday, statement and gift-oriented jewelry.
   - Link to actual products/collections.

9. **Editorial gallery**
   - Luxury campaign compositions with a varied rhythm, intentional cropping and subtle scroll effects.
   - Avoid relying on expensive continuous animations.

10. **Product spotlight**
    - Feature an individual statement piece with image, key details and enquiry action.

11. **Visit or get in touch**
    - Contact options and a salon-style consultation invitation.
    - Use only configured business contact details; in demo mode, clearly indicate placeholder information.

12. **Footer**
    - Brand, relevant navigation, catalog links, contact options and social links.
    - Discreet disclosure that this is a demonstration catalog and does not accept online purchases.
    - Developer credit: Parsa Dokhtmohammadi, linking to https://github.com/ParsaDokhtMohammadi.

The art direction, imagery, composition and animation must make the first impression strong enough to show to a real gold-shop owner.

## 9. Catalog experience

Implement a polished, working catalog with ample local demo products.

- Aim for roughly 24–36 products distributed across at least five categories, with enough variety to exercise filters.
- Provide category filtering, text search, collection/style filtering if useful, weight range, sorting, and a reset action.
- Use query parameters for category, search, and other relevant filter state, so filtered views can be bookmarked.
- Include visible result counts, meaningful empty states and a responsive filter drawer on mobile.
- Use responsive product grids; do not make cards so small that jewelry details become unreadable.
- Prefer consistent, clean product photography on cards; reserve dramatic compositions for editorial sections.
- Product cards should show the name, category or material, indicative weight, and a detail link.
- Use hover/focus interactions that reveal a secondary image when available without hiding critical information on touch devices.
- Product pricing is intentionally enquiry-based. Use Persian copy such as "استعلام قیمت" instead of a made-up final selling price.
- Filters and search must actually operate on the local catalog data.
- No add-to-cart, checkout, wish-list requiring accounts, authentication or purchase flow.

## 10. Product detail pages

Each product must have a dedicated, shareable URL rather than a modal-only detail experience.

Include:

- Multi-image gallery and accessible thumbnail navigation.
- Image zoom or lightbox if useful.
- Product title, description, item code, category, gold karat, approximate weight and color/finish.
- Relevant specifications and any available size information. Use honest demo data.
- Clear enquiry action: "استعلام قیمت و موجودی" or equivalent.
- A contact message template including product name, SKU and product link, when a real/configured messaging destination exists.
- A note that final price depends on gold rate, workmanship, applicable charges and availability; do not present sample weights or market value as a guaranteed quote.
- Related jewelry and links back to the catalog or relevant collection.
- Product image and content must be different enough across items to feel like an authentic catalog.

Do not implement final payable product prices or pretend inventory has been verified.

## 11. Product data and maintainability

Store catalog information in typed local data files or JSON consumed by typed adapters. Keep business configuration separate from product records.

Suggested model:

```ts
type JewelryProduct = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  collectionSlugs: string[];
  karat: number;
  weightGrams: number | null;
  color: 'yellow' | 'white' | 'rose' | 'mixed';
  images: { src: string; alt: string }[];
  attributes: { label: string; value: string }[];
  tags: string[];
  featured?: boolean;
  newArrival?: boolean;
};
```

- Unique IDs, slugs and SKUs.
- Valid category and collection relationships.
- Reusable components consume the same data rather than duplicating content.
- Add a central site configuration with brand, contact, locale, demo mode, and social links.
- Validate missing images, invalid product references and duplicate slugs.
- No hardcoded credentials or external business contact details in components.

## 12. Photography and visual assets

Images are a core requirement, not an afterthought.

- Use original image generation when available, user-provided assets, or properly licensed imagery.
- Generate or source a coordinated visual identity: consistent gold tones, studio lighting, skin tones where relevant, and premium product photography.
- Seek a mixture of macro jewelry imagery, clean catalog photography, campaign/model photography, and craftsmanship imagery.
- Do not download or reuse jewelry photography from the reference websites without permission.
- Do not use fake image links, placeholder rectangles, random unrelated lifestyle images, or emoji as product imagery.
- Store optimized assets locally whenever licensing permits. Prefer WebP or AVIF where appropriate.
- Use responsive image sizes, meaningful Persian alt text, explicit dimensions or aspect-ratio boxes, and lazy loading for below-the-fold assets.
- Prioritize the first hero image, avoid giant uncompressed files and prevent layout shifts.
- Keep external asset attribution or license notes in the repository where required.

## 13. Motion and interaction design

Use Motion as a deliberate part of the luxury aesthetic.

Required interaction direction:

- Carefully paced hero text and image entrances.
- Section reveals on scroll with restrained opacity, transform and stagger.
- Smooth image-mask or clipping reveals where appropriate and performant.
- Editorial image parallax or scroll-linked movement on select hero/feature sections only.
- Page transitions that feel cohesive without blocking navigation.
- Subtle product-card image movement and secondary-image reveal.
- Elegant mobile menu and filter drawer transitions.
- Delicate CTA and navigation hover/focus states.
- Smooth transitions between catalog filter results without hiding final content.

Technical rules:

- Use `motion/react` and reusable motion variants.
- Respect `prefers-reduced-motion`; provide a reduced-motion mode with no unnecessary parallax, large travel or continuous movement.
- Prefer opacity and transform animations for performance.
- Avoid scroll hijacking, excessive long animation sequences, loading screens, and animations that prevent users from reading or clicking.
- No animation should leave content permanently invisible if JavaScript errors or an observer fails.
- Test animations on lower-powered mobile devices. Unmount unnecessary listeners and avoid excessive continuous layout work.
- The site must look beautiful when all motion is disabled.

## 14. Live gold price — Arzdigital integration

Use the Arzdigital market-data API:

- Provider: https://console.arzdigital.com/
- Gold API reference: https://console.arzdigital.com/gold-price-api/
- Documentation: https://console.arzdigital.com/docs/
- Quick start: https://console.arzdigital.com/docs/quick-start/

The documented endpoint at the time of writing is:

```http
GET https://api.arzdigital.com/v1/prices?slugs=gold-gerami-18
X-API-Key: <private API key>
```

The documented gold asset identifier is `gold-gerami-18` (18-karat gold, per gram). In the provider response, `data["gold-gerami-18"].price_irt` is the toman price, `updated_at` is the provider timestamp, and `change_irt_24h` can be used if valid and present.

Verify the current endpoint, response schema, authentication rules, attribution requirements and free-tier limits against the provider documentation before implementation.

### Architecture

The React application must **never call this upstream API with the secret key directly**.

```text
React frontend
    |
    v
GET /api/gold-price
    |
    v
Vercel serverless function
    |
    v
Arzdigital API
```

- Implement one small TypeScript serverless function at `api/gold-price.ts` or the supported Vercel equivalent.
- Read `ARZDIGITAL_API_KEY` from server-side environment variables.
- Never name this secret `VITE_ARZDIGITAL_API_KEY` or include it in any client bundle, request from the browser, public logs, or repository.
- The browser calls the same-origin `/api/gold-price` endpoint.
- Return only the normalized fields needed by the UI. Do not expose the upstream key, raw errors or unnecessary provider metadata.
- Validate the response shape, numeric values and timestamp. Use timeouts and handle non-200 responses.
- Keep the request limited to the required asset; do not accept arbitrary proxy URLs, slugs or credentials from the browser.
- Use a documented Vercel CDN caching approach with a configurable TTL suited to the free quota (start conservatively, e.g. 10–15 minutes, and adjust after checking the actual allowance). Cache successful results, not secret-related errors.
- Where practical, add stale-while-revalidate for successful data and deduplicate client requests.
- Do not promise that caching alone guarantees quota protection for a public endpoint; monitor the provider's usage and assess additional rate limiting if usage grows.
- Fetch once through a shared hook/provider and reuse the normalized state everywhere. Avoid continuous polling, separate requests for each component, and expensive chart/history calls in this MVP.
- Refresh on an appropriate interval or when necessary, taking cache and quota into account.

Suggested internal contract:

```ts
type GoldRate = {
  priceToman: number;
  updatedAt: string;
  change24hPercent: number | null;
  source: 'arzdigital';
};
```

### Display and failure behavior

- Display "قیمت هر گرم طلای ۱۸ عیار" and the value in Persian numerals with a تومان unit.
- Display the provider's last successful update, not merely the time when the browser fetched it.
- Show a polished loading state and a clear unavailable/error state.
- If a previously fetched value is available, show it with a stale indicator rather than silently pretending it is current.
- If the API key is missing, invalid, exhausted or the API is unreachable, keep the full catalog usable. Display “قیمت لحظه‌ای در دسترس نیست” or equivalent.
- A manually configured demo fixture may be used for testing, but it must be visibly labeled as sample data and never presented as a live rate.
- Do not fabricate an updated price, direction of change, or timestamp.
- The gold price is a market reference, not a final product price, investment recommendation or executable quotation.

### Environment variables

Create a committed `.env.example` with no real secrets:

```dotenv
ARZDIGITAL_API_KEY=
```

Ignore `.env`, `.env.local` and other secret-bearing files. The project owner will obtain a free API key and configure it locally and in Vercel.

Document the supported local workflow, including `vercel dev` (or an equivalent verified setup) when the serverless endpoint must be tested. A plain Vite development server does not automatically execute Vercel functions.

## 15. Contact and demo conversion

- No sales transaction takes place on the website.
- Make catalog and enquiry CTAs easy to find, especially on product pages and mobile.
- Support configured phone, WhatsApp, Instagram or other messaging destinations where appropriate.
- Never send visitors to guessed phone numbers or fabricated profiles.
- When contact details are not supplied, show clearly labeled demo contact information or an explicit demo-only interaction.
- Keep any product enquiry text copyable.
- Do not simulate a successful sent message if no message was actually sent.
- Include a short demo disclaimer without dominating the luxury presentation.

## 16. Responsive design, accessibility and performance

- Mobile-first, fully responsive from narrow phones to widescreen desktop.
- Test 360px, 390px, 768px, 1024px and 1440px widths.
- No horizontal overflow, clipped headings, broken RTL layouts or overlapping controls.
- Ensure tap targets, input labels, focus rings, semantic headings and accessible landmarks.
- Ensure keyboard access to catalog, menus, filters, carousel controls and image galleries.
- Maintain readable contrast in gold-on-dark and text-over-image areas.
- Account for right-to-left carousel and chevron direction.
- Use route-level code splitting when beneficial; optimize assets and avoid unnecessary third-party requests.
- Ensure the homepage hero and catalog remain usable with slow networking and reduced-motion preferences.
- Aim for a strong mobile Lighthouse result, especially on accessibility, performance, SEO and best practices. Do not claim a score without testing it.

## 17. SEO and metadata

This is a React SPA, not an SSR project. Implement appropriate SPA SEO without falsely claiming server rendering.

- Unique Persian titles and descriptions for home, catalog, collections, contact, about, and product routes.
- Meaningful headings, clean slugs, canonical URLs where applicable, and descriptive alt text.
- Open Graph and Twitter metadata, an original social preview image, favicon and brand identity.
- Generate sitemap and robots configuration consistent with the final deployed domain. Keep demo indexing configurable.
- Add appropriate structured data only when accurate; avoid fake reviews, ratings, inventory, addresses or offers.
- Do not use fabricated Product Offer markup for enquiry-only jewelry.
- Ensure internal navigation uses actual links and direct URL access works on Vercel.
- If static prerendering is added, verify that it works with the selected toolchain and does not introduce unnecessary complexity. It is not mandatory for the MVP.

## 18. Suggested project organization

Adapt to existing conventions if the repository is already initialized.

```text
api/
  gold-price.ts
public/
  images/
  fonts/
  favicon.*
src/
  assets/
  components/
    layout/
    navigation/
    ui/
    catalog/
    gold/
  config/
    site.ts
  data/
    products.ts
    categories.ts
    collections.ts
  features/
    catalog/
    gold-price/
  hooks/
  lib/
    formatting.ts
    motion.ts
  pages/
    Home/
    Catalog/
    Product/
    Collections/
    CollectionDetail/
    About/
    Contact/
    NotFound/
  styles/
  types/
  App.tsx
  main.tsx
.env.example
.gitignore
vercel.json        # only if required for verified SPA routing
README.md
AGENTS.md
```

Keep a sensible component hierarchy, shared design tokens, clear TypeScript boundaries and minimal global state. Avoid both giant components and unnecessary abstractions.

## 19. Implementation phases

### Phase 1 — Research and foundation
- Inspect references and relevant skills.
- Establish original fictional branding, art direction, fonts, palette, token system and image strategy.
- Initialize the stack, routing, RTL baseline and mobile-first layout.

### Phase 2 — Catalog foundation
- Create typed product, category and collection data and real visual assets.
- Build header/footer, product cards, reusable sections and base interactions.

### Phase 3 — Flagship homepage
- Implement the full editorial landing page with its unique compositions.
- Add and tune Motion interactions.
- Review desktop and mobile screenshots before moving on.

### Phase 4 — Catalog and product pages
- Implement real search/filter/sort, product galleries, route links and product enquiries.
- Build collections, about, contact and 404 pages.

### Phase 5 — Gold-rate integration
- Implement the private serverless proxy, caching strategy and shared frontend data layer.
- Test success, missing token, invalid schema, quota/rate limits, timeout and network failure.
- Keep the app completely usable without credentials.

### Phase 6 — Polish and verification
- Check ALL routes on desktop and mobile, including direct route refresh.
- Inspect actual screenshots and fix spacing, contrast, layout, RTL and image issues.
- Test menu, filters, search, gallery, CTAs, reduced motion and responsive layouts.
- Run production build, type-checking, linting and available tests.
- Review performance, loading, errors, accessibility and metadata.

### Phase 7 — Vercel delivery
- Ensure the build and project configuration work on Vercel.
- Configure SPA fallback without swallowing `/api/*` or static assets; verify both direct client routes and the serverless endpoint.
- Document the owner's required environment variable setup.
- Perform a production smoke test if deployment access is available. Do not falsely claim a live deployment or successful provider call if access or credentials were unavailable.

## 20. README requirements

Provide a concise README covering:

- Project purpose and catalog-only behavior.
- Install, development, lint/type-check/test and production build commands.
- Local serverless development instructions.
- Arzdigital account and environment-variable setup.
- Vercel deployment instructions and SPA routing behavior.
- How to change brand details, products, collections and images.
- Demo-mode behavior and limitations.
- Asset licenses/attributions where required.

## 21. Definition of done

The MVP is ready only when:

- The landing page looks premium and original, with impressive but tasteful animation and a long, cohesive editorial experience.
- Every page is polished, Persian-first, RTL and responsive.
- Images are meaningful, consistent, optimized and legally usable.
- Navigation, routing, search, filters, sorting, collections and product pages work.
- Product enquiries are clear and no checkout exists.
- The gold price loads through a private Vercel serverless function when configured, displays correct units and freshness, and degrades safely when unavailable.
- The API key never reaches browser code.
- No dead links, dummy purchase actions, unreadable content or misleading live-rate placeholders remain.
- The app builds successfully with no unresolved TypeScript errors.
- Documentation makes the project easy to run, configure, demo and customize for real gold shops.
