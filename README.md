# Himanshu Singh — Project Index

The portfolio uses static pages, local fonts and on-demand document viewing. See the [approved plan](docs/portfolio-plan.md) and [development guide](docs/development.md).

## Run locally

Use Node.js 24 and npm. From the repository root run `npm ci`, then `npm run dev`. Open http://localhost:3000. No environment variables or external services are required.

## Maintain the portfolio

- Edit identity, introduction, biography and approved contact information in `src/content/profile.ts`. Update school results, skills and resume references in `src/content/background.ts`. Use `achievements.ts` for semester results and milestones, `experience.ts` for program details and `certifications.ts` for reviewed credential metadata.
- Project order follows the array in `src/content/projects.ts`. Keep existing slugs stable. The first prediction screenshot is the homepage cover. The study contribution appears directly below the role.
- Add a unique slug and title in `src/content/projects.ts`. Start with kind `title`. Use `card` for approved summaries and technology tags or `study` for a complete case study. See `src/content/models.ts` for the exact fields.
- Place approved assets in `public/profile`, `public/projects/<slug>`, `public/certificates` or `public/resume`. Reference them from the site root without the public prefix. Include image dimensions and meaningful alt text. Check every file for private data and metadata before copying.
- Register reviewed documents in `src/content/approved-assets.ts` only after specific approval. See the development guide for the document viewer. Replace the resume with a reviewed PDF and update its file and title together. Only use reviewed, available files.
- Change palette variables in `src/app/globals.css` for both themes. Update color assertions after intentional token changes.

## Release

Vercel Hobby can use the Next.js framework preset, repository root, Node 24, npm ci and npm run build. No custom server or paid API is required. Obtain explicit approval before any public preview, production push, merge or deployment. Review automatic deployment settings before connecting GitHub. After release verify the approved URL. Roll back to a known good Vercel deployment and revert the corresponding Git change through review. Never force push.

## Search and sharing

Edit the home title and description in `src/content/seo.ts`. Identity and professional profiles come from `src/content/profile.ts`. Each published study in `src/content/projects.ts` has an `seo` block for its short title, description, artwork description and individual credit. See the [SEO and sharing guide](docs/search.md) for icons, image replacement, release tests and Search Console.

Indexing is off by default. Copy `.env.example` to `.env.local` for local configuration. Leave `SITE_URL` blank until the canonical HTTPS origin is confirmed. Only after separate launch approval, set that origin and `ENABLE_INDEXING=true` in production and rebuild. Keep previews disabled. Never use the cloud preview address as the site URL.

See the [security, accessibility and device checklist](docs/validation.md) before a release or document update.
