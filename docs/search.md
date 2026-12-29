# Search and sharing guide

## Editing the content

- Change the name, GitHub and LinkedIn in `src/content/profile.ts`. Check the visible biography, name in tests, resume and card artwork together. The affiliation comes from `academics.institution` in `src/content/achievements.ts`.
- Edit homepage copy and defaults in `src/content/seo.ts`. Edit each study's `seo` fields in `src/content/projects.ts`. The page title adds the name automatically. Use `credit: "contributor"` for team work and `"author"` for individually authored projects. Preserve factual status and distinguish actual results from proposals.
- For a new study, use a unique slug, supply the required fields in `src/content/models.ts`, add its social image and extend the route tests. Only studies appear alongside the homepage in `src/app/sitemap.ts`. Section fragments, development drafts and assets are excluded. No modification dates are inferred from builds.
- `src/components/page-data.tsx` emits the profile or project entity and nested WebSite as safely escaped JSON-LD. Keep contact details, private identifiers and unsupported claims out. Check that the entity matches visible text.
- Replace a sharing image in `public/social` using the same slug (or `home.png`), 1200 × 630 PNG, and edit its alt text. No page should fetch this file to render the UI. Preview a small thumbnail and inspect all text, rights and privacy before committing.
- To regenerate the current set, run `npm run dev -- --port 3001` and, in a second terminal, `node scripts/generate-sharing.mjs` with Playwright Chromium installed or CHROMIUM_PATH set. The script reads the local homepage, approved SVG artwork, fonts and real Streamlit result. Update card captions and artwork selection in the script first. It overwrites the four generated PNGs and icons, including manual edits.
- To update the monogram, edit `src/app/icon.svg` and regenerate. Next.js discovers the SVG, 32 and 192 pixel PNGs and 180 pixel Apple touch icon by filename. Check at small sizes on dark and light backgrounds.

## Configuration and checks

All values are build inputs. Restart development or rebuild static output after changes.

| Build | Canonicals and sitemap | Crawling |
| --- | --- | --- |
| Unset or rejected SITE_URL | No canonical or OG URL, relative image paths for local review, empty XML URL set | Disallowed |
| Valid SITE_URL with indexing off | Canonical and absolute share URLs, four current production URLs in XML | Disallowed |
| Approved production build with valid SITE_URL and explicit opt-in | As above, sitemap advertised by robots.txt | Allowed |

Use the final owned HTTPS origin only, with no path, credentials, nonstandard port, query or fragment. Syntax checks cannot establish domain ownership. Use production-scoped environment variables. Keep ENABLE_INDEXING unset or false on every staging server, including self-hosted builds. Development, the configured cloud preview host and Vercel preview environments suppress indexing. A production build served elsewhere retains its build-time settings.

1. Before launch, run the checks in [development](development.md). Inspect page source with JavaScript disabled, `/robots.txt`, `/sitemap.xml`, the four image URLs and icon links. The default tests expect an unconfigured build. For a configured build pass the same normalized origin as TEST_CANONICAL_ORIGIN to Playwright and set TEST_INDEXABLE=true only when testing the allow policy. These test variables do not configure Next.js.
2. Only after launch approval, set SITE_URL to the verified production origin and ENABLE_INDEXING to true in the production environment. Rebuild and verify all four URLs return 200 with one self-canonical, matching OG URL, absolute images and indexable robots tags. Confirm the host has no conflicting HTTP directives or access gates. Check actual platform previews only after launch.
3. To disable again, unset ENABLE_INDEXING and rebuild. A crawl block can prevent crawlers from seeing a noindex directive. It cannot reliably remove already indexed URLs. For removals use Search Console and an appropriate crawlable noindex or removal response. Keep private files outside the site. The noindex headers in next.config.mjs discourage standalone indexing of public documents and photos while preserving viewing and downloads.

## Google Search Console after launch

1. Choose a Domain property for the owned domain. Add the exact TXT record supplied by Google at the DNS provider, verify it after propagation and retain the record. For a URL-prefix property, use the canonical HTTPS prefix and an available approved verification method.
2. Open Sitemaps and submit the live production sitemap.xml. Check its processing status and discovered page count. Never submit a preview.
3. Inspect the homepage and three study URLs. Run a live test, check Google’s selected canonical when available and request indexing for eligible pages. Validate the published JSON-LD in Schema Markup Validator and check supported types in Rich Results Test.
4. Monitor Page indexing, crawl errors, impressions, clicks and queries in Performance. After material changes rebuild, confirm source and sitemap, and request recrawling where helpful. Social caches may require a platform refresh. Indexing, rich results and rankings are never guaranteed.
