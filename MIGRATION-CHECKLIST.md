# The Elsewhere — Migration Checklist

This document is a safe handover guide for moving the site to a shorter GitHub Pages address.

## Current live repository

- Owner: `manahilbukhari027-prog`
- Repository: `the-elsewhere`
- Branch: `main`
- Current deployment workflow: `.github/workflows/pages.yml`

**Do not delete, rename, archive, or overwrite this repository during preparation.** Keep it as the working copy and rollback point until the new site is tested.

## Backups to keep

1. Download the current repository using **Code → Download ZIP**. Keep the ZIP unchanged.
2. Keep the separately supplied **The Elsewhere v2** ZIP as well.
3. Do not upload either ZIP file into the website root. Extract the correct v2 files before uploading.
4. Keep a second copy of both ZIPs somewhere safe on your device or cloud storage.

## Expected v2 website files

The v2 website files belong directly in the new repository root (not inside a nested folder):

- `index.html`
- `app.js`
- `sw.js`
- `manifest.webmanifest`
- `icon-192.png`
- `icon-512.png`
- `.github/workflows/pages.yml` (preserve the existing GitHub Pages workflow)

Do not remove the workflow. Do not commit a ZIP in place of the extracted files.

## README purpose

The repository README should describe the current Supabase-backed version: public reading, writer accounts, profiles, drafts, and publishing. The previous local-only writing desk has been replaced by Supabase accounts and shared data.

## Safe migration order

1. Keep the current repository and current website unchanged.
2. Confirm the intended GitHub namespace is available and decide whether it will be a personal account or an organization. Do not confirm a username change until its consequences have been reviewed.
3. Create the new Pages repository named `elsewhere.github.io` under the chosen `elsewhere` namespace.
4. Put the extracted v2 files directly in that repository's root. Preserve `.github/workflows/pages.yml`.
5. Enable GitHub Pages using **GitHub Actions** and wait for a successful deployment.
6. Test the homepage, navigation, mobile layout, sign-up/sign-in, email confirmation redirects, and installable-app behavior.
7. Review Supabase Authentication URL settings for the new live address and add the required redirect URL(s). Do not change database schema, Row Level Security policies, existing privacy rules, or secrets as part of this migration.
8. Keep the old repository and backup ZIPs until the new address is confirmed working.

## Security rules

- Never place a Supabase `service_role` or secret key in browser code or this repository.
- Keep the existing Supabase Row Level Security policies and privacy rules unchanged.
- Do not add credentials, tokens, passwords, or private keys to README or migration notes.
- Do not touch the separate WordPress project as part of this GitHub Pages migration.

## Completion checklist

- [ ] Current repository ZIP saved safely
- [ ] The Elsewhere v2 ZIP saved safely
- [ ] New namespace confirmed
- [ ] New `elsewhere.github.io` repository created
- [ ] Website files placed at repository root
- [ ] Pages workflow preserved
- [ ] GitHub Actions deployment successful
- [ ] Supabase redirect settings reviewed
- [ ] Website and authentication tested on mobile
- [ ] Old repository retained as rollback copy
