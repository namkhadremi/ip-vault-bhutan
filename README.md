# IP Vault Bhutan — starter website

A responsive React/Vite starter for an IP Vault Bhutan creator dashboard.

## Included in this starter

- Overview dashboard and work library
- Add a creative work form
- Categories for different types of creative works
- Contributor roles and declared ownership percentage allocation (must total 100%)
- Browser-side SHA-256 hash generation for an uploaded file
- Registration reference numbers and basic status display
- IP Guardian page for submitting public URLs for manual review
- Platform integration status placeholders
- Printable/downloadable HTML ownership record
- Local browser storage for demo data
- Responsive layout for desktop and mobile

## Important limitations

This is a **front-end prototype**, not a production registration or monitoring service.

- Data is saved in the current browser only. It is not shared between devices or users.
- The selected file is not uploaded to a server. The SHA-256 hash is calculated in the browser.
- IP Guardian does **not** automatically scan Instagram, Facebook, YouTube, TikTok or SoundCloud.
- Submitting a link only creates a manual-review record. It does not detect a match.
- No user authentication, secure cloud storage, backend database, payment service or administrator verification is included.
- A SHA-256 hash checks exact file integrity. It does not prove authorship and does not identify modified versions of a song.
- The generated ownership record is not an official government certificate. Do not use the DoMCIIP logo or imply government endorsement without written authorisation.

## Run locally

Install Node.js (LTS), then in this project folder run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Publish using GitHub Pages

1. Create a GitHub repository named `ip-vault-bhutan`.
2. Upload all files and folders from this project to the repository.
3. In `vite.config.js`, make sure `base` matches the repository name exactly, including slashes: `"/ip-vault-bhutan/"`.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions**.
6. Push the project to the `main` branch. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
7. After the workflow finishes, GitHub Pages will show the public website URL.

If your repository is called something else, change the `base` value in `vite.config.js` to `"/YOUR-REPOSITORY-NAME/"`.

## Recommended next production steps

1. Add Supabase or another backend for accounts, database and private file storage.
2. Add server-side contributor invitations and confirmation of ownership splits.
3. Add an admin review queue and an auditable status history.
4. Add private document generation and QR verification.
5. Integrate authorised monitoring providers and platform APIs. Keep API secrets on the server, never in React/browser code.
6. Add privacy policy, terms, retention/deletion rules, security review and backup plan.
7. Obtain written permission before using any government logo or suggesting official government partnership.

## Suggested production architecture

- Frontend: React / Next.js
- Backend: FastAPI or server-side Next.js routes
- Database and authentication: Supabase / PostgreSQL
- Private file storage: Supabase Storage or an equivalent private object store
- Background jobs: Redis + Celery
- Audio matching: licensed audio fingerprinting or a properly configured fingerprint engine
- Image/video matching: perceptual hashes and frame/audio analysis
- Monitoring: only permitted APIs, licensed providers and authorised reporting channels
