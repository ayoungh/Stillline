# Stillline

Stillline is an open-source Next.js landing page template for products that
help people protect their attention. It pairs immersive original scenery with
code-native product demos, accessible interactions, typed content, and a
conversion-ready single-page flow.

This is a front-end demonstration, not a working phone blocker. Every customer
quote, price, saved-time figure, product policy, and outcome is sample content.
Replace those claims before publishing a real business.

## Stack

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS v4 with PostCSS
- Locally bundled Manrope variable font through `next/font/local`
- Vitest and React Testing Library
- Playwright and axe-core

## Start locally

Use Node 22 and pnpm 10.

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

## Customise the template

`content/site.ts` is the main editing surface. It exports `siteContent` and the
reusable `SiteContent`, `AppStatus`, `AppEntry`, `Feature`, `Testimonial`,
`PricingPlan`, and `FaqItem` types. The bundled content is checked with
TypeScript's `satisfies` operator.

From that one file you can update:

- the name, description, metadata URL, navigation, hero and CTA
- workflow steps and app catalogue
- feature and comparison copy
- story portraits and sample quotes
- plans, FAQs, footer links and every section image

Change the colour, spacing, radius, shadow, type and motion tokens at the top of
`app/globals.css`. Device mockups and app glyphs live in components, so they
remain crisp and editable without image software.

### Remove a section

Delete its component call from `app/page.tsx`, then remove the matching
navigation item and unused content from `content/site.ts`. Each major section
is isolated under `components/`.

### Rebrand

1. Change `siteContent.brand`, hero content and navigation.
2. Update the default metadata titles in `app/layout.tsx`.
3. Replace `app/icon.svg` and edit `app/opengraph-image.tsx`.
4. Update the CSS tokens and the brand mark in `components/brand.tsx`.
5. Replace sample claims and remove the demo disclaimers only when you can
   substantiate the real claims.

### Replace artwork

Put your optimised files in `public/images` and change their paths in
`content/site.ts`. Keep meaningful alternative text for story images.
`next/image` handles responsive optimisation for bundled raster assets.

See `ASSET_PROVENANCE.md` for the origin, prompt summaries, and CC0 dedication
for the included demo artwork.

## Interactions

- responsive navigation with focus placement, Escape handling and scroll lock
- focus timer with pause/resume
- native schedule dialog with local form state and confirmation
- searchable Quieted/Available app catalogue
- keyboard-operable story rail
- local pricing selection with no checkout
- multiple-open FAQ accordion with accessible state
- restrained parallax and floating motion disabled by reduced-motion settings

There are no API routes, accounts, analytics, cookies, checkout integrations,
environment variables, or tracking scripts.

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

The GitHub Actions workflow runs linting, type checking, unit tests, a
production build, and Playwright journeys at desktop, tablet, and 390px mobile
sizes.

## Deploy

The template is static-friendly and requires no environment variables. Deploy
it to Vercel, Netlify, Cloudflare, or any platform that supports a current
Next.js App Router build. Set `siteContent.siteUrl` to the production origin
before launch so metadata, sitemap and robots output use the correct canonical
URL.

## Licence

Source code is released under the [MIT Licence](LICENSE). The original
generated demo artwork is dedicated under CC0; see
[ASSET_PROVENANCE.md](ASSET_PROVENANCE.md). Manrope is provided under the SIL
Open Font License through Fontsource.

Stillline is a demo/template name, not a trademark clearance opinion.
