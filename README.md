# ORVÉA · گالری طلای اورویا

Persian RTL jewelry catalog built with React, TypeScript, Vite, Tailwind, React Router and Motion. Visitors can filter 30 sample pieces and see estimated gold values based on weight and the current rate. Final quotes and stock require consultation. Contact pages show product details and configured contact channels.

## Local setup

Use Node 24 and pnpm 10. Run `pnpm install --frozen-lockfile`, then `pnpm dev`. Use the URL printed by Vite. Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` and `pnpm preview` to verify the app. The build checks product identifiers, relationships and images.

### Gold rate

Create a key in the [Arzdigital console](https://console.arzdigital.com/). In a new installation copy .env.example to .env and set ARZDIGITAL_API_KEY. The server also accepts GOLD_API for the existing local setup. Restart after changes. Keep both names private and never prefix them with VITE_.

Vite dev and preview mount api/gold-price.ts at /api/gold-price using local middleware. A successful GET returns priceToman, updatedAt and source. A missing key returns 503. Provider failures return 502. The UI labels old values and stays usable without a rate.

The [provider](https://console.arzdigital.com/) lists 300 free credits per day and five requests per minute. A prices call costs one credit. The function uses a [Vercel CDN cache](https://vercel.com/docs/caching/cache-control-headers) for 900 seconds by default with 300 seconds of stale revalidation. GOLD_TTL_SECONDS accepts integers of at least 600. Local cache and browser refresh use 15 minutes. Monitor usage across regions and add rate limiting if necessary. Check provider attribution and redistribution terms before commercial launch.

## Deployment

Import the repository into Vercel with the Vite preset, Node 24, build command `pnpm build` and output directory dist. Configure ARZDIGITAL_API_KEY privately in each deployment environment. Vercel builds use the production domain for public URLs and the deployment URL for previews. Override the origin with VITE_SITE_URL (including https). Production on Vercel enables indexing by default. Set VITE_INDEX=false to opt out. Preview deployments stay noindex. Outside Vercel, set VITE_SITE_URL and VITE_INDEX=true to enable indexing. Rebuild after configuration changes.

The build prerenders public routes into HTML with canonical URLs, Persian metadata, Open Graph, X cards, JSON-LD and 1200 × 630 JPEG previews. Vercel clean URLs serve these files directly, including nested product and collection links. Unknown URLs use 404.html. Filters share the catalog canonical URL. With a configured origin the build generates sitemap.xml, linked from robots.txt when indexing is enabled.

After deployment, inspect the raw HTML of /product/ava and /collections/wave, open the og:image URLs, and verify /api/gold-price. Social crawlers need public access to the page and image. Use the LinkedIn Post Inspector and Meta Sharing Debugger to refresh cached previews.

## Customization

The Persian interface uses the supplied Peyda 4 Pro variable webfont at `src/assets/peyda.woff2`.

- src/site.ts holds the brand, phone, WhatsApp digits with country code, Instagram URL and address. Empty channels are hidden. Update the fallback metadata in index.html and public/favicon.svg when rebranding.
- src/data.ts groups products in category order with six designs per group. The row contains slug, title, grams, collection index and description. Preserve existing IDs and SKUs when changing the assortment. Product files in public/images use the numeric ID with .webp and -detail.webp. Detail views are magnified crops. Weights and designs are illustrative.
- Campaign and product photography was generated with OpenAI ImageGen. Icons use Lucide (ISC).
