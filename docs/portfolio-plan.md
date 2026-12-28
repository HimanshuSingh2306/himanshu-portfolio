# Himanshu Singh — Portfolio specification and implementation plan

**Owner approved Phase 1 and authorized Phase 2 only.** Review Phase 2 before Phase 3. Keep a clean Git history. Production pushes, merges and public deployment require explicit permission.

## Repository and purpose

The initial checkout contains only README.md. There is no application, build pipeline, deployment configuration or test suite to preserve. Build a free-to-host English portfolio that helps recruiters understand Himanshu Singh's direction, inspect real work and find a verified contact method. Visitors must be able to access the published site while the development machine is offline.

## Visual concept — Project Index

Treat the site as a curated engineering notebook. A narrow margin carries section numbers, fine rules and small monospace labels. Large editorial headings and generous space distinguish the introduction from the compact project index. The first screen gives visitors a name, role, interests and a direct path to the work.

- Use a 12-column grid up to 1200px with 24px gaps, 8 columns on tablets and 4 on phones. Use 20px phone gutters, 32px tablet gutters and 48px desktop gutters where space permits. Space sections 64–112px apart.
- Default dark palette uses canvas #0C1014, panels #151B22, primary text #F4F6F8, secondary text #B1BCC8, decorative rules #303944 and mint #83F5C2. Use canvas text on mint buttons and mint focus rings on dark surfaces. Reserve mint for actions and small highlights.
- Required light palette uses #F8FAF9, #FFFFFF, #111820, #485864 and #006747 for canvas, panels, text, secondary text and accent. Use white button text. Default to dark and persist explicit preferences across reloads. Verify contrast for each pairing.
- Use locally hosted, licensed fonts via Fontsource npm packages. Use Manrope for headings and body, IBM Plex Mono for labels and indices. Scale the name from 52px to 112px with a narrow-screen fallback. Use 16–18px body text, 1.6 line height, 65-character lines and 13px labels.
- Use 160–220ms color transitions and a small arrow shift on hover or focus. Use Motion for restrained route entrances only when detail pages exist. Keep content visible without animation. Disable smooth scrolling and movement under reduced motion. Avoid autoplay, typing effects and scroll interception.

## Page composition and publication rules

1. **Header.** Skip link, name linking to the top, Work, About, Education and verified Contact links. Add Resume when available. On small screens use a disclosure button with expanded state, Escape dismissal and focus return. Offset anchor targets below the sticky header.
2. **Hero.** Left seven columns show “Himanshu Singh”, “Computer Science Engineering Student” and “Interested in AI, machine learning, software development and web development.” Primary action “View projects”. Right five columns show an original line-drawn H on a drafting grid with a small “Class of 2029” caption. Stack on mobile. Keep the graphic decorative and the graduation year in real text. Support an approved professional photograph alongside the monogram.
3. **Featured projects.** Start with a numbered, title-only index in the supplied order below. No inactive buttons or implied links. Once evidence is approved, use a wide lead card and two-column supporting cards with screenshots, technology tags, short summaries, optional GitHub and live demo links and explicit detail links. Collapse to one column on phones. Let the owner choose the lead. Detail pages may include problem statement, proposed solution, individual contribution, technical implementation, challenges, verified outcomes and verified links.
4. **About and technical skills.** Pair a short introduction based on confirmed studies and interests with grouped skills in a smaller panel. Treat interests separately from demonstrated skills. Collapse the panel until verified.
5. **Education.** A vertical timeline with one entry for Computer Science Engineering at United College of Engineering & Research, Prayagraj. Label the date “Expected graduation 2029”. Omit unconfirmed degree title and enrollment date.
6. **Internships and training.** Dated rows for confirmed roles, organizations and responsibilities.
7. **Hackathons and achievements.** Compact entries with event, date, role and verified outcome where applicable.
8. **Certifications.** Cards with credential, issuer, date and optional verification link or accessible redacted image preview or PDF viewer.
9. **Resume.** Show an accessible on-demand PDF preview with open and download alternatives. Use a reviewed public PDF only.
10. **Contact and footer.** Provide approved email and professional links, a back-to-top link and the name. No backend form. Require a confirmed contact channel for the recruiter launch unless the owner waives it.

Omit empty sections and their navigation links. Keep pending material outside public assets, rendered pages, metadata, sitemaps and client bundles. Never commit private documents. Confirm additional personal information with the owner before publication.

### Confirmed project titles

- KAIRO AI
- ANVAYA Healthcare
- Student Performance Prediction System
- Student Expense Tracker
- Android Application using Java and Firebase

No description, status, technology beyond the supplied wording, ownership claim, metric, link or ranking is inferred.

## Content intake

The current facts support an initial layout without additional assets. Collect only what the owner wishes to publish.

| Priority | Request |
| --- | --- |
| Before featuring a project | Preferred order, one-sentence purpose, status, dates, personal role, stack, verifiable results if any, public repository or demo if available, permitted screenshots with captions |
| Before showing skills | Languages, frameworks, tools and examples of use. Avoid self-rated percentages |
| Before launch | Public contact method, preferred professional links, final copy and privacy review, approved production hostname |
| Optional | Short bio, portrait and crop preference, exact degree and dates, public resume PDF, training records, hackathon details, certificates and verification URLs |

Remove student IDs, private addresses, sensitive QR codes and third-party data from public files. Confirm rights to images and ensure screenshots contain no real patient or student records.

## Architecture

Use stable compatible Next.js App Router, strict TypeScript, Tailwind CSS, Motion and Lucide React. Pin a supported Node LTS and commit the npm lockfile. Prefer statically generated Server Components with small client components for interactions. No database, paid API, analytics or persistent application server is required.

- `src/app/` contains layout, home, global tokens, favicon, social image, robots and sitemap. Add `projects/[slug]/page.tsx` with static parameters for approved case studies only. Return 404 for unknown slugs.
- `src/content/` contains typed profile, skills, projects, education, experience, achievements, certifications and resume records. Distinguish title-only entries from case studies with a discriminated union. Use stable slugs and derive navigation, routes and sitemap from the same published data.
- `src/components/` holds reusable section headings, navigation, project cards, timeline entries, resume controls and footer. Use native links, semantic landmarks, one h1 and descriptive accessible names.
- `public/profile/`, `public/projects/<slug>/`, `public/certificates/` and `public/resume/` hold approved assets only. Use next/image with dimensions, responsive sizes and meaningful alt text. Keep font licenses with the installed Fontsource packages.
- Generate English page titles, descriptions, canonical URLs and Open Graph metadata from published content and the production origin. Exclude previews from indexing. No credentials in the repository.
- `tests/` holds functional checks. Keep browser automation and quality tools development-only.

## Milestones and acceptance gates

After every implementation phase run lint, strict type checking, production build and relevant functional tests. Establish npm scripts for these in Phase 2. Record commands, actual results, skipped checks and blockers. Require passing checks before release.

| Phase | Deliverable and acceptance |
| --- | --- |
| 1. Requirements and planning | Inspect checkout, separate confirmed facts from missing details, review design and architecture, record owner approval before coding. No runnable app exists at this stage. |
| 2. Foundation | Establish tooling, tokens, fonts, typed content, .gitignore, lockfile, README, development guide and AGENTS.md. A clean npm ci reproduces the build and a smoke test verifies the home route and heading. |
| 3. Responsive UI | Implement the section system, conditional navigation and interactions. Verify anchors, keyboard menu, focus return, reduced motion and hidden empty sections. Test touch controls, typography, navigation and cards at 320, 390, 768, 1024 and 1440px with no horizontal overflow. |
| 4. Content and assets | Verify all five titles, profile facts and every additional claim against owner input. Test published detail pages, unknown slugs, image loading, resume preview and download where supplied. Confirm unpublished data stays absent. |
| 5. Quality | Test production build in Chromium, Firefox and WebKit where available. Check keyboard order, visible focus, 200% zoom, WCAG 2.2 AA contrast, accessible names and touch targets. Require no broken internal links, console errors or serious automated accessibility findings. Verify external destinations, favicon, social metadata, sitemap and robots. Target 90+ in each Lighthouse category on mobile and desktop. Report measured scores, environment and any shortfalls. |
| 6. GitHub and Vercel | Obtain explicit permissions for production push and public release. Verify the approved commit on the live HTTPS URL from an independent client, including contact, assets, canonical origin, redirects and indexing. Record the deployment and rollback target. |
| 7. Handoff | Finish README and AGENTS.md with setup, directory map, content and asset updates, projects, certificates, PDF replacement, theme tokens, verification, deployment, privacy and rollback. Validate instructions from a clean install and rerun checks. |

## Release and rollback

Develop on a non-production branch. Review the diff and checks before requesting release approval. Use local production builds for review until online deployment is authorized. Confirm Vercel Hobby eligibility, free limits and GitHub repository access through the owner's account settings. Never request passwords, OTPs or tokens in chat.

After approval, connect the selected repository to Vercel with the Next.js preset, repository root, pinned Node version and main as production. Treat initial import and automatic deployments as publication events. Use a free available vercel.app hostname and verify the production origin before launch. Keep automatic publication gated by owner approval for each production merge. Do not expose unapproved previews.

For a regression, restore the last verified deployment through Vercel where available, then revert the offending Git commit through a reviewed change. Recheck the live site. For a first release without a previous deployment, restrict or take down the faulty deployment until corrected. Avoid force pushes.
