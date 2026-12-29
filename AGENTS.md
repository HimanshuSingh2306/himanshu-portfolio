# Portfolio development rules

- Read docs/portfolio-plan.md and docs/development.md before editing. Phase 5D covers security, accessibility and browser checks. Read docs/validation.md and obtain approval before Phase 5E. Read docs/search.md before changing metadata. Keep indexing off until explicit launch approval. Keep project order, public asset permissions, skill levels and resume claims aligned with the latest owner decisions.
- Use the existing checkout and preserve user changes. Keep changes focused and history clean. Obtain explicit permission for production pushes, merges and public deployments.
- Communicate in simple Hinglish. Keep code, documentation and website copy in professional English. Use Himanshu Singh throughout.
- Keep approved facts in typed content modules. Never invent claims, metrics, links or credentials. Confirm new personal details before publication. Omit unavailable actions and sections.
- Keep secrets, originals containing private details and unredacted certificates outside the repository. Everything in public is accessible by path.
- Prefer Server Components and semantic HTML. Preserve both themes, keyboard operation, reduced motion, responsive layouts and local fonts. Keep the site compatible with Vercel Hobby.
- Use npm and commit the lockfile with dependency changes. Run all checks in the development guide after each phase and report actual results and limitations.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
