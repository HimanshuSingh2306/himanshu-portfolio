# Security and accessibility checks

## Response policies

`next.config.mjs` applies headers to pages and static files. The production policy limits resources to this origin, allows data and blob images, disallows plugins, base URL overrides, forms and inline event attributes, and restricts framing to this origin. The document iframes and direct links must keep working. An approved cloud preview or development server omits ancestor restrictions so the preview host can embed pages and nested documents. Never set CODEX_PREVIEW_HOST for a production release. Development also permits evaluation and WebSocket connections for Next.js tooling.

The static App Router emits inline bootstrap scripts, serialized page content and style attributes. This policy allows inline scripts and styles and does not fully mitigate script injection. Per-request nonces would require a rendering change. Do not put untrusted HTML in content. Preserve JSON-LD escaping and review any new script or origin before changing the policy. Review managed HSTS after confirming HTTPS and ownership of the deployment domain. Avoid preload and subdomain scope until every affected host is ready.

Camera, microphone, location, payments and USB are not needed. Copy Email uses the browser clipboard with manual selection on denial. No clipboard read permission is required by the site. Missing document images announce a failure and retain the full-size link. The viewer handles errors on the container because setting Next Image's error callback can reassign the image URL. Always keep standalone PDF links for browsers without embedding.

## Repeatable review

1. Run the checks in [development](development.md) on a production build and a development server. Use the documented PLAYWRIGHT_PREVIEW override only for the development run. Confirm no CSP errors and check response headers on a page, a sharing PNG, an image and each PDF. Run both `npm audit` and `npm audit --omit=dev`. Investigate before upgrading or applying fixes.
2. Read [search](search.md) before updating identity, routes or sharing artwork. Keep indexing off until approved. Never put private sources in public, tests, fixtures, browser logs or Git. Review file metadata, extracted text, PDF objects and visible pixels before publishing replacements. Verify irreversible redaction using an original positive control for QR checks. Review Git history separately.
3. Preserve semantic links, labels, native details, table headings, document titles, alt text and status announcements. Check contrast and keyboard focus in both themes, including new content. Test without JavaScript and with reduced motion. Axe is one check among several.
4. For performance comparisons export each approved commit separately, install its locked versions, build with identical settings and serve on separate loopback ports. Alternate fresh Lighthouse mobile navigations without other jobs. Compare at least five runs, including main-thread tasks, CPU benchmark, transfer sizes and requests. Record variability. Script evaluation includes more than React hydration.

## Phone and laptop checklist

- On Android Chrome and iPhone Safari, open the preview in a full browser. Rotate the phone, collapse the address bar and check the menu, notches, sticky anchors, tap targets and document scrolling. Enlarge an image, pan it and return to fit.
- On a laptop, use Chrome, Edge, Firefox and Safari where available. Check each case study, back and forward, refresh, theme persistence and email copy with clipboard access allowed and blocked. Try 200% browser zoom and a narrow window. Confirm the table and actions remain legible.
- Open the resume and IBM certificate. If embedding fails, try the direct links and confirm downloaded files open. Check the image viewer with Tab, Shift+Tab, arrow keys and Escape. Focus should return to its trigger.
- With NVDA and Firefox or Chrome, VoiceOver and Safari, or TalkBack and Chrome, navigate by headings and landmarks. Confirm the page title, current section, project destinations, theme action, expanded states, dialog name, close action, email status, table caption and row and column headers. Record the device, browser, assistive technology versions and any unexpected speech or focus movement.
