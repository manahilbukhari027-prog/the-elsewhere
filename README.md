# The Elsewhere

A free, creative literary home for thoughts, stories, essays, and writing from its community.

## What the site does

The Elsewhere is a responsive web app with a public reading library, a journal, writer profiles, and an account area where people can save drafts, edit their work, and publish writing. Readers can browse work and report content. Writers manage their own posts through their accounts.

## Accounts and data

The app uses Supabase for authentication and its shared data. Visitors can browse public writing without signing in. Writers can create an account with a pen name, sign in, manage their profile, save drafts, and publish posts.

The browser app uses a Supabase publishable key. Publishable keys are intended for client-side use; access to data must be protected by the existing Supabase Row Level Security policies. Never put a Supabase secret key or service_role key in this repository or browser code.

The Supabase project, database schema, and security policies are managed separately. This repository's README and website code do not change those settings.

## Publishing

GitHub Pages deployment is configured in `.github/workflows/pages.yml`. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source if it is not already selected. A push to `main` triggers the workflow and publishes the site.

After deployment, set the Supabase project's **Site URL** to the live GitHub Pages website address in the Supabase authentication URL configuration. This allows account confirmation and authentication redirects to return to the deployed site. Add any additional redirect URLs required by the Supabase authentication settings.

## Project files

- `index.html` — page structure and interface.
- `app.js` — client-side interactions, Supabase authentication, profiles, posts, and reading feed.
- `sw.js` — service worker.
- `manifest.webmanifest` — installable web app metadata.
- `icon-192.png` and `icon-512.png` — app icons.
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow.
