---
name: vercel-portfolio-publisher
description: Publish and manage the portfolio-site frontend on Vercel for this template. Use when creating a Vercel project, linking an existing project, setting required env vars like ADMIN_APP_ORIGIN, deploying preview/production builds, or preparing custom-domain support for the portfolio CMS agent. Prefer this for production publishing workflows; prefer local /site mode for quick demos.
---

# Vercel Portfolio Publisher

Use this skill when the user wants to publish the portfolio frontend to Vercel or manage the Vercel-side project configuration.

## Scope

This skill is specifically for the portfolio CMS template in this repo:
- frontend app: `/home/node/clawd/workspace/portfolio-site`
- local backend/API: `/home/node/clawd/workspace` on port `4433`
- public backend origin pattern: the agent's `/api` route

Do **not** use this skill for unrelated generic Vercel work unless the user clearly wants that.

## Product positioning

Use these defaults:
- **Quick demos / instant setup** → local `/site` mode on the agent instance
- **Production / custom domains** → Vercel deployment

When users want a subdomain or custom domain, steer them toward Vercel.

## Required inputs

### Required secret
- `VERCEL_API_KEY`

### Usually required config/env
- `ADMIN_APP_ORIGIN` set to the agent instance public origin, e.g. `https://__AGENT_HOST__`

The frontend needs `ADMIN_APP_ORIGIN` so it can reach the local API at `/api` on the agent instance.

## Core workflow

### 1. Inspect current state
Before publishing:
- confirm the frontend path is `workspace/portfolio-site`
- confirm the backend `/api` route is healthy
- determine whether a Vercel project already exists

### 2. Ensure env vars
For this portfolio template, the main required Vercel env var is:
- `ADMIN_APP_ORIGIN`

Set it for production/preview/development when possible.

### 3. Deploy preview first when unsure
If the user is testing or wants validation first:
- deploy preview
- share preview URL
- confirm before promoting to production

If the user clearly wants production, production deploy is fine.

### 4. Deploy production
When deploying production:
- use the current repo/workspace state
- mention the stable production alias/domain if one exists
- remind the user that individual deploy URLs change, but the production alias stays stable

## Expected project settings

Use these Vercel defaults for this template unless the user says otherwise:
- framework: `nextjs`
- root directory: `workspace/portfolio-site`
- build command: `corepack pnpm build`
- dev command: `corepack pnpm dev`

## Custom domains

V1 expectations:
- adding a custom domain is supported conceptually
- DNS verification may require user action at their registrar
- the agent should explain what DNS records are needed rather than guessing obscure registrar behavior

When domain support is requested:
1. add the domain to the Vercel project
2. inspect the verification/status response
3. tell the user exactly what DNS changes are needed
4. re-check after they update DNS

## Guardrails

- Prefer Vercel only for production-style hosting; don’t force it for users who only want a demo.
- Don’t invent Vercel project ids, team ids, or domains; inspect or fetch them.
- If auth/config is missing, say what is missing plainly.
- If deployment is already correct, say so instead of changing things gratuitously.

## Repo-specific notes

This repo supports two hosting modes:
- local quick-start site at `/site`
- Vercel-hosted frontend at `/`

Do not break local `/site` mode while making Vercel changes.

## Good outcomes

A successful run of this skill usually results in one of these:
- a new Vercel project created and configured
- a preview deployment URL shared with the user
- a production deployment completed
- a custom domain attached with clear DNS instructions
