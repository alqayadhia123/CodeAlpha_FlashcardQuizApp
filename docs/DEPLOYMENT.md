# Free Static Hosting Guide

## Deployment target

This is a static React/Vite PWA. It can be hosted without a continuously running backend because current learner data is stored in browser IndexedDB.

**Status:** deployment has not been performed. This document is setup guidance only; it is not a live preview URL or proof that a provider account is connected.

## Build settings

Use these settings for either provider:

- Framework preset: Vite (or static site / other).
- Root directory: repository root.
- Build command: `npm run build`.
- Output directory: `dist`.
- Node.js: 24 or later.
- Environment variables: none required by the current app.

Do not add a paid API key or paid service to deploy the current frontend.

## Option A — Cloudflare Pages

1. Sign in to Cloudflare and open **Workers & Pages**.
2. Create a Pages project and connect the GitHub repository.
3. Select the working branch for a preview first; do not promote it as production until release gates pass.
4. Set the build command to `npm run build` and output directory to `dist`.
5. Confirm the build log and open the generated preview URL.
6. Test refresh/deep-link behavior, PWA manifest, install prompt, IndexedDB persistence, and offline app-shell behavior.
7. Keep production branch promotion separate from preview validation.

Cloudflare's free-plan limits and terms can change; verify current provider limits in the account before relying on them.

## Option B — Vercel Hobby

1. Sign in to Vercel and import the GitHub repository.
2. Select the working branch for a preview deployment.
3. Set framework to Vite, build command to `npm run build`, and output directory to `dist`.
4. Deploy a preview and inspect the build output.
5. Test refresh behavior, PWA manifest, IndexedDB persistence, and offline app-shell behavior.
6. Do not promote to production until the candidate commit passes the release checklist.

Vercel Hobby is subject to its current eligibility and usage limits; verify these before use.

## Preview versus production

A branch preview is useful for reviewer feedback, but it is not a release. Keep the production domain/branch unchanged until:

- TypeScript, tests, and production build pass on the exact commit.
- Backup restore with reviewed FSRS cards is tested.
- Android Chrome/PWA checks are recorded.
- The project owner approves production deployment.

## StackBlitz

StackBlitz can be used as a browser-based development/inspection environment by importing the GitHub repository. It is not a hosting replacement and does not replace GitHub Actions as the reproducible quality gate.
