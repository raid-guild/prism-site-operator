# Portfolio CMS Agent Template Plan

## Goal
Package this workspace as a reusable Pinata agent template that:
- starts a local API/CMS backend automatically
- optionally serves a quick-start demo site at `/site`
- can publish the frontend to Vercel when `VERCEL_API_KEY` is provided
- walks a new user through initial portfolio/CMS setup in chat

## Product modes

### 1. Quick-start demo mode
- Local API backend on port `4433`
- Public route: `/api`
- Local site on port `3000`
- Public route: `/site`
- Best for demos and immediate testing

### 2. Production publish mode
- Same local API/CMS backend
- Frontend deployed to Vercel
- Recommended for custom domains / subdomains
- `VERCEL_API_KEY` unlocks publish flows

## Template secrets

### Required
- `OPENAI_API_KEY` (or whichever model key is standard for the template)
- `ADMIN_PASSWORD`
- `ADMIN_TOKEN`

### Optional but recommended
- `VERCEL_API_KEY`
- `VENICE_API_KEY`

## Manifest shape
- `scripts.build` installs backend + frontend deps and initializes the DB
- `scripts.start` launches the backend on `0.0.0.0:4433`
- Later: optional `scripts.startSite` pattern for local `/site` quick-start mode
- `routes`
  - `/api` -> `4433`
  - `/site` -> `3000`
- `tasks`
  - API watchdog every 30 minutes
  - auto-resolve portfolio change requests every 30 minutes

## Bootstrap flow
A fresh deploy should walk the user through:
1. what the template is
2. portfolio vs small-company site positioning
3. name / title / email / tagline
4. preferred template direction (Classic / Editorial)
5. whether they want quick-start local hosting, Vercel publish, or both
6. whether `VERCEL_API_KEY` is available now
7. initial CMS content setup

## Near-term implementation checklist
- [ ] Replace generic bootstrap with portfolio/CMS-specific onboarding
- [ ] Add clean lifecycle scripts for template build/start
- [ ] Add `manifest.json` with secrets, routes, tasks, and metadata
- [ ] Add local `/site` run mode for quick-start demos
- [ ] Gate Vercel features on `VERCEL_API_KEY`
- [ ] Add a Vercel publishing skill to include in the template
- [ ] Clean up demo defaults like `changeme`
- [ ] Test a fresh deploy from the template repo

## Notes
- The local `/site` route is a convenience mode, not the recommended production hosting path.
- For custom domains, steer users toward Vercel deployment.
- Keep the template narrowly focused on portfolio / landing-page CMS workflows.
