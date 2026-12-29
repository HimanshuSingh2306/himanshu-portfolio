# Development guide

Use Node 24 and npm from the repository root. Run npm ci after checkout or lockfile changes. In a sandbox without a writable home cache, set npm_config_cache to a writable temporary directory.

## Structure

- src/app owns the App Router shell, portfolio and Tailwind v4 global tokens. The projects/[slug] route renders approved studies and development-only layout previews.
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

## Phase 3 review

Run npm run dev to see the labelled development preview. This mode is selected exclusively by Next.js development mode. Abstract artwork marks missing screenshots. Empty sections are omitted from production. Use PLAYWRIGHT_PREVIEW=http://localhost:3000 npm test with the development server running to verify preview behavior. Leave PLAYWRIGHT_PREVIEW unset for production checks.

For a project detail page, change the project kind to study and supply the fields in src/content/models.ts. Confirm all claims and links. Use a reviewed public PDF for resume controls and redacted assets for credentials. Never place unpublished assets in public.

## Education and skills

Edit src/content/background.ts to update scores, dates, skills and optional Basic or Learning labels. The icon field is the filename without the extension in public/skills. The 64px WebP logos are rendered from Devicon 2.18.0 original SVGs. See public/skills/devicon-license.txt. Text-only tags are supported. Update the resume separately and verify its selectable text, page count, privacy and contact links.

## Featured projects

All three studies are published locally. Keep conceptual card covers separate from the original Streamlit screenshots in the prediction study. The numbered PNGs follow the source file timestamps in HimanshuSingh2306/1st_project at fb4f25a. Model results follow the evaluation table in that revision. To enable Live Demo, verify the direct Streamlit URL and add it as demo on the project in src/content/projects.ts. Update the link assertions and recheck the resume separately.

## Experience and certificates

Edit the ordered entries in src/content/experience.ts. Use ISO calendar dates and omit unknown dates. Link a published project by associatedProjectSlug. The PBEL extension has a separate title and does not inherit the training project's metrics.

src/content/certifications.ts associates records by experienceId. Receipt counts are independent of publication. Keep publiclyVisible false until explicit approval and privacy review. Never put original documents, sensitive IDs or unapproved assets in public or version control. Only reference reviewed, redacted copies. Review certificate wording and issuer details against original documents before publication.
