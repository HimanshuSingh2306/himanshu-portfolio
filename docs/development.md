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

## Phase 5A checks

Run the development server with `npm run dev -- --hostname 0.0.0.0 --port 3001`. In a second terminal run `PLAYWRIGHT_PREVIEW=http://localhost:3001 npm test` with the same Chromium setup. Use localhost for the development WebSocket. For a cloud preview, set CODEX_PREVIEW_HOST to the approved preview hostname before starting the server.

Check Resume and Contact separately even when both anchors reach the bottom. Visit the same anchor again after scrolling up. Copy Email reads profile.contact.email and offers manual selection if clipboard access is blocked. Verify document zoom, keyboard scrolling and focus return. Compare the 39 skill entries and nine credentials after content changes. Recheck the single-page PDF separately when project order changes.

## Phase 3 review

Run npm run dev to see the labelled development preview. This mode is selected exclusively by Next.js development mode. Abstract artwork marks missing screenshots. Empty sections are omitted from production. Use PLAYWRIGHT_PREVIEW=http://localhost:3000 npm test with the development server running to verify preview behavior. Leave PLAYWRIGHT_PREVIEW unset for production checks.

For a project detail page, change the project kind to study and supply the fields in src/content/models.ts. Confirm all claims and links. Use a reviewed public PDF for resume controls and redacted assets for credentials. Never place unpublished assets in public.

## Education and skills

Edit src/content/background.ts to update scores, dates, skills and optional Basic or Learning labels. The icon field is the filename without the extension in public/skills. The 64px WebP logos are rendered from Devicon 2.18.0 original SVGs. See public/skills/devicon-license.txt. Text-only tags are supported. Update the resume separately and verify its selectable text, page count, privacy and contact links.

## Featured projects

All three studies are published locally. The prediction card uses prediction.screens[0] as its cover. Preserve the full result image. KAIRO and ANVAYA use labeled concept artwork. Each study retains its artwork index when the array is reordered. The numbered PNGs follow the source file timestamps in HimanshuSingh2306/1st_project at fb4f25a. Model results follow the evaluation table in that revision. To enable Live Demo, verify the direct Streamlit URL and add it as demo on the project in src/content/projects.ts. Update the link assertions and recheck the resume separately.

## Experience and certificates

Edit the ordered entries in src/content/experience.ts. Use ISO calendar dates and omit unknown dates. Link a published project by associatedProjectSlug. The PBEL extension has a separate title and does not inherit the individual internship project's metrics.

src/content/certifications.ts associates records by experienceId. Receipt counts are independent of publication. Keep publiclyVisible false until explicit approval and privacy review. Never put original documents, sensitive IDs or unapproved assets in public or version control. Only reference reviewed, redacted copies. Review certificate wording and issuer details against original documents before publication.

## Recognition and continuous learning

Maintain the approved display order in src/content/achievements.ts. The academics object supplies SGPA and CGPA independently. Never derive CGPA from the two semester grades. Featured entries occupy the primary grid. Secondary entries use native details elements. Link existing projects by slug and associate credentials by achievementId or experienceId.

VentureX confirms participation with Team Model Mavericks at E-Summit 2026. The organizer is named separately from the issuer. August 18 is the certificate issue date. The event dates, 36-hour duration and selected problem statement come from the participant. UHack confirms participation. The researcher role is participant-supplied. The letter belongs to academic recognition. Google Cloud exercises are learning activities outside the reviewed certificate count.

Document review means inspection of supplied evidence and does not imply independent issuer authentication. The owner approved nine sanitized credentials, the academic letter and the individual campus crop for local review. This does not authorize external deployment. Keep originals, verification tokens, and review packages outside the repository.

## Approved document viewer

The explicit allowlist in src/content/approved-assets.ts maps credential IDs to sanitized media. The letter and campus image belong to achievements. Certification visibility controls the UI only. Files inside public are directly accessible, so remove the file as well as the metadata when withdrawing an asset.

Use lossless WebP with the approved pixel dimensions, descriptive alternative text and no metadata. Compare decoded pixels to the approved copy. For PDFs, verify the exact reviewed bytes and check for links, attachments, metadata and identifiers. Never copy review archives into public. The native dialog mounts a single requested file, offers full size for images and an open/download fallback for PDFs, and restores keyboard focus. Test each association in tests/documents.spec.ts.

## Phase 5B performance checks

Use a production build for measurements. Start with `npm run build` and `npm start -- --hostname 127.0.0.1 --port 3100`. With the same Chrome and Lighthouse versions, run each route three times sequentially using Lighthouse's default mobile settings and its desktop preset. Keep browser storage reset enabled. Compare per-metric medians, individual samples and network request lists. Run other browser suites separately to avoid distorting CPU timings. These are simulated lab runs. Field Core Web Vitals require user traffic.

- The layout loads the two existing Fontsource Latin WOFF2 files through next/font/local. Keep each weight declared once. Duplicating @font-face rules or adding manual preload links can create extra downloads.
- The lead project uses the first prediction screen and responsive Next Image sizes. Keep the sizes aligned with the CSS gutters and 440px maximum width. Preserve original PNGs for full-size links. Sanitized credentials are requested only when opened. Never preload a certificate, campus photo or resume.
- The top project return link skips speculative homepage downloads. The final link still supports normal prefetching near the end of the study.
- SectionEntrances observes server-rendered data-entrance elements once per page. The CSS animation uses only opacity and transform when motion is allowed. Keep the content visible by default.
- Each viewer test owns one viewport and theme. Wait for the dialog to close and focus to return before opening another file. A single slow PDF process should be diagnosable without relaxing the timeout for every test.
