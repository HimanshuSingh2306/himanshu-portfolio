# Development guide

Use Node 24 and npm from the repository root. Run npm ci after checkout or lockfile changes. In a sandbox without a writable home cache, set npm_config_cache to a writable temporary directory.

## Structure

- src/app owns the App Router shell, minimal page and Tailwind v4 global tokens. The projects/[slug] directory is reserved for approved case studies and registers no route yet.
- src/components contains the responsive container and keyboard-accessible theme switch. The layout reads the theme key before paint. Dark is the default. Blocked local storage limits changes to the current document.
- src/content holds typed records. Empty lists and omitted fields indicate unavailable material. Share records across pages instead of duplicating facts.
- Fontsource packages supply local Latin WOFF2 files and licenses. Manrope is variable and IBM Plex Mono uses regular weight.
- tests contains production browser checks. Keep visual changes covered at narrow and wide viewport sizes.

## Verification

Install the Playwright browser once with npx playwright install chromium, or set CHROMIUM_PATH to an existing compatible Chromium executable. With port 3100 available, run these commands in order.

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

Playwright starts and stops the built app on loopback. Rebuild after changes before testing. For manual development use npm run dev on port 3000. Review keyboard focus, touch targets, saved theme after reload and text wrapping. Run the full accessibility and Lighthouse review on the completed UI in Phase 5.
