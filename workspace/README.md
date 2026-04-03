# Portfolio CMS Agent

A reusable OpenClaw / Pinata agent template for running a lightweight portfolio or landing-page CMS.

## What it does

This template gives you:

- a local CMS/API backend with SQLite
- a public quick-start site hosted from the agent instance at `/site`
- a Next.js admin UI
- change-request workflows
- asset uploads with metadata
- automatic request resolution for demos
- optional Vercel publishing for production-style hosting

## Hosting modes

### 1. Quick-start demo mode
Hosted directly from the agent instance:

- `/api` → CMS/backend API
- `/site` → public demo site

Use this for:
- demos
- fast onboarding
- immediate testing
- local-first setup

### 2. Production publish mode
Publish the frontend to Vercel while keeping the CMS/API on the agent instance.

Use this for:
- cleaner public URLs
- production hosting
- custom domains / subdomains

## Secrets

### Required
- `OPENAI_API_KEY`
- `ADMIN_PASSWORD`
- `ADMIN_TOKEN`

### Optional
- `VERCEL_API_KEY`
- `VENICE_API_KEY`

## Main features

- portfolio and small-site configuration
- Classic / Editorial template directions
- asset gallery with labels, tags, and notes
- assign assets to image slots like hero/avatar/about
- reference assets directly into change requests
- auto-resolve straightforward requests on a cron schedule
- watchdogs for backend API and local `/site` frontend

## Project structure

- `workspace/src/` → local API/backend
- `workspace/portfolio-site/` → Next.js frontend + admin UI
- `workspace/uploads/` → uploaded assets
- `workspace/data/site.db` → SQLite data
- `skills/vercel-portfolio-publisher/` → Vercel deployment workflow skill

## Recommended usage

- Start with local `/site` mode for a quick demo
- Use Vercel when you want a cleaner production setup or a custom domain

## Current template status

This repo is being shaped into a reusable Pinata agent template. The local API, local site, admin UI, asset management, and Vercel deployment workflow are all present in MVP form.
