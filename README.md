# Himanshu Singh — Project Index

Phase 2 provides the Next.js foundation and a minimal identity page for verifying typography and theme behavior. See the [approved plan](docs/portfolio-plan.md) and [development guide](docs/development.md).

## Run locally

Use Node.js 24 and npm. From the repository root run `npm ci`, then `npm run dev`. Open http://localhost:3000. No environment variables or external services are required.

## Maintain the portfolio

- Edit identity, interests and approved contact information in `src/content/profile.ts`. Update education, skills, experience, achievements, certifications and resume in `src/content/background.ts`.
- Add a unique slug and title in `src/content/projects.ts`. Start with kind `title`. Use `card` for approved summaries and technology tags or `study` for a complete case study. See `src/content/models.ts` for the exact fields.
- Place approved assets in `public/profile`, `public/projects/<slug>`, `public/certificates` or `public/resume`. Reference them from the site root without the public prefix. Include image dimensions and meaningful alt text. Check every file for private data and metadata before copying.
- Add certificate title, issuer, date and an optional image or PDF preview. Replace the resume with a reviewed PDF and update its file and title together. These content sections await Phase 3.
- Change palette variables in `src/app/globals.css` for both themes. Update color assertions after intentional token changes.

## Release

Vercel Hobby can use the Next.js framework preset, repository root, Node 24, npm ci and npm run build. No custom server or paid API is required. Obtain explicit approval before any public preview, production push, merge or deployment. Review automatic deployment settings before connecting GitHub. After release verify the approved URL. Roll back to a known good Vercel deployment and revert the corresponding Git change through review. Never force push.
