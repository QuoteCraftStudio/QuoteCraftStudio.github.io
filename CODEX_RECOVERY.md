# QuoteCraft Studio Website — Recovery Record

## Current checkpoint
- Date: 2026-11-13
- Project: QuoteCraft Studio GitHub Pages website repository
- Repository: https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io
- Branch: `main`
- Latest verified commits before this recovery update: preview page `e35fcb41fe6d06c58682de239dc596c319117695`; progress record `129a42bf68ed75c036cf0150f58325f6eb0a2f6b`.
- Previous instructions commit: `ab461449d9204795ebb55b44a1cf041df74d66d9`
- Website/application source version: unchanged by this documentation-only checkpoint

## Completed
- Updated `AGENTS.md` with GitHub-only permanent storage, per-project repositories, incremental remote commits, and new-chat recovery rules.
- Updated `CODEX_PROGRESS.md` with the November 13, 2026 policy checkpoint.
- Fetched both files again from GitHub and verified the new policy text and commit references.

## Files changed
- `AGENTS.md` — permanent project instructions.
- `CODEX_PROGRESS.md` — progress history.
- `CODEX_RECOVERY.md` — this recovery record.

## Verification and tests
- GitHub readback verification: passed for `AGENTS.md` and `CODEX_PROGRESS.md`.
- Application tests: not run; no application source or behavior was changed.
- Website deployment: not requested as part of this documentation-only task and not claimed.

## Storage rule
- GitHub is the only permanent storage location for project source, progress, changelogs, checkpoints, test reports, recovery records, and handoff instructions.
- Do not save persistent project copies or backups to Google Drive, OneDrive, the PC, or another storage service.
- Temporary local working files may be used only for active editing/testing. Push and verify each completed checkpoint in the correct project repository.
- Never commit credentials, tokens, private keys, or other secrets.

## Next action
- When continuing the PDF Studio update, first identify the correct PDF Studio source and its dedicated GitHub repository. Resume from its latest verified remote commit, inspect its instructions and history, and keep every incremental checkpoint in that repository. Do not assume a PDF Studio repository exists until it has been located.

## Known limitation
- ChatGPT account-level Custom Instructions cannot be edited through the available settings integration. The owner must paste the supplied GitHub-only policy into Settings > Personalization > Custom Instructions.

## 2026-11-13 — PDF Studio preview handoff

- Public preview path: `pdf-studio-preview/index.html`
- Public preview URL: https://quotecraftstudio.github.io/pdf-studio-preview/
- Preview source is copied from the verified private project `QuoteCraftStudio/QuoteCraft-PDF-Studio` main branch, commit `392c7a04514d79e5af5024762e13213524f2d8b3`, file `index.html` (blob `24e6b9585c06461ae2b4226277e81ffc24507f2b`).
- Preview-only changes: title/description, noindex, visible PREVIEW COPY badge, no PWA manifest, main-site home/privacy/terms links. No app feature logic changed.
- Public preview commit: `e35fcb41fe6d06c58682de239dc596c319117695`.
- Recovery branch created before preview: `recovery/before-pdf-studio-preview-20261113`, based on `249683854c1c372dd9bbbaa812ed92db86e1c459`, verified by reading back `AGENTS.md`.
- Verification: public HTTP 200; preview title/badge/noindex confirmed; existing WHC `/pdf-studio/` returned HTTP 200 and original 56,189-byte page; real Chrome test against the public preview passed all six test groups (blank, letter, invoice, preview/print control, mobile viewport, close).
- Production editor at WHC remains unchanged. No tunnel, connector, MCP, DNS, root homepage or Idea Hub application file was changed.
- Next action for the PDF Studio project: manually verify the native print dialog, then separately complete the approved WHC production deployment with a tested rollback.


## 2026-11-21 — AdSense verification snippet checkpoint
- Project: QuoteCraft Studio GitHub Pages / Idea Hub landing site.
- Repository: https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io
- Branch: `main`.
- AdSense publisher script for `ca-pub-2323688612396528` added to `index.html` inside the document `<head>`.
- Source commit: `3703ce0404217f3b576e08320b602099ebf34985`.
- Progress record update: `9e18c169b2cc4ab596f5b8830454b92d71426a64`.
- Live verification: `https://quotecraftstudio.github.io/` returned HTTP 200 and the exact publisher script was found inside `<head>`.
- Main `quotecraftstudio.ca` is separately hosted and is not served from this repository. It was checked after the GitHub update; the script is not yet present there. The N95 Visual Editor connector was unavailable (tunnel client not seen), so no WHC files or settings were changed.
- The live Idea Hub application page `idea-hub/index.html` has a restrictive static Content Security Policy. It was intentionally left unchanged; do not weaken that policy just to load AdSense. Review a CSP-compatible integration before adding ad code to that app page.
- Changed files: `index.html`, `CODEX_PROGRESS.md`, `CODEX_RECOVERY.md`.
- Test/verification: GitHub file readback passed; live root page HTTP 200 and code-in-head check passed. Full automated tests not run because this was a narrow static HTML insertion.
- Next action: In AdSense, select the `quotecraftstudio.github.io` site entry, tick “I've placed the code”, and click Verify. Separately add the same publisher script to the WHC-hosted `https://quotecraftstudio.ca/` homepage through its approved Visual Editor when the N95 Visual Editor connection is available; then verify that domain independently.


## 2026-12-08 — Idea Hub CI repair (owner-approved release)
- Failed baseline: commit a8542520d73c531545cf973192abc873f47d44e0; GitHub Actions run 47905508895 had 49 passing tests and one failing static-asset test.
- Root cause: tests/static.test.mjs included cache-busting query parameters in local filesystem paths, so the valid stylesheet reference ./idea-hub-v2.css?v=20261207-r1 was reported missing.
- Fix: normalize local asset paths by removing URL query/fragment before resolving; retain directory-index resolution and add regression coverage for valid versioned assets, directory URLs and genuinely missing files.
- Verified local full suite: node --test tests/*.test.mjs — 51 passed, 0 failed. No application, design, backend, moderation, authentication or deployment configuration changed.
- Recovery branch created before release: recovery/idea-hub-ci-before-fix-20261208, based on a8542520d73c531545cf973192abc873f47d44e0.
- Guardian note: run 48098626756 was manually dispatched as a read-only hourly check after a 144.8-minute gap and was still in progress at the last inspection. Scheduled Guardian checks have been irregular; this repair does not change monitoring schedules or claim a permanent scheduler fix.
- Next: verify the main-branch CI result and confirm the Pages deployment remains successful.


## 2026-12-08 — Idea Hub CI repair release verification
- Project: QuoteCraft Studio Idea Hub.
- Repository: https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io
- Branch: main.
- Last verified commit: 6daf61f954c4ab9b91085a8d8a9936b2c8ff0dea — Fix Idea Hub static asset CI validation.
- Changed scope: tests/static.test.mjs, CODEX_PROGRESS.md, CODEX_RECOVERY.md. No visual, frontend application, Cloudflare Worker, database, authentication, moderation, privacy, consent or deployment configuration changes.
- Local test: Node v26.13.0; node --test tests/*.test.mjs — 51 passed, 0 failed.
- Remote CI: Idea Hub checks run 48104324957 — completed, success.
- Live GET checks: desktop forum, versioned CSS stylesheet and mobile page each returned HTTP 200.
- The R1 visual redesign is already published at commit a8542520d73c531545cf973192abc873f47d44e0. Preserve it; do not rebuild or restyle without a new request.
- Known limitation: real signed-in member posting and scheduled Guardian cadence were not tested in this CI verification. No production test posts or account changes were made.
- Next action: no further code change required for this repair. If Guardian monitoring is investigated, start with read-only schedule/run history and do not change automation or backend settings without authorization.


## 2026-12-08 — Live Idea Hub release and backend verification checkpoint
- Project: QuoteCraft Studio Idea Hub (published R1 frontend; CI repair v1 scope unchanged).
- Repository: https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io
- Branch: main. Latest verified Pages deployment: deployment 8384864017, commit 01fb78702b37fe84de310400e724f6bdf79425ab, status success (2026-12-08 16:44:08Z).
- Relevant source repair remains commit 6daf61f954c4ab9b91085a8d8a9936b2c8ff0dea. Local test previously verified on Node v26.13.0: node --test tests/*.test.mjs — 51 passed, 0 failed. GitHub Actions Idea Hub checks run 48104324957 — success.
- Live verification: home, desktop forum, R1 CSS, app.js, mobile page, Privacy, Terms, Guidelines and Safety all HTTP 200; main QuoteCraft Studio home and Apps pages HTTP 200; GitHub, Cloudflare and Google privacy links HTTP 200; GitHub support/issues link HTTP 200. Worker /api/health HTTP 200 (status ok, termsVersion 2026-10-17); public discussions GET HTTP 200 (three entries).
- Changed application files in the approved CI repair: tests/static.test.mjs only. This audit changed no application or backend code. Existing R1 visual design and all user data remain untouched.
- Known blocker: frontend app.js sends X-Idea-Hub-Agreement when a signed-in session has consentProof. Tracked backend/worker.mjs reads and advertises this header, but live OPTIONS /api/session returns Access-Control-Allow-Headers: Content-Type, Authorization only. Browser requests with the custom header can therefore fail CORS. The deployed Worker does not match the relevant tracked CORS behavior.
- Not tested: real member sign-in, email verification, password reset, profile changes, posting, replies, reporting, moderation queue actions or sign-out. No test accounts, public posts, emails, or database writes were made.
- Do not deploy the Worker, modify D1, alter Firebase, rotate/change secrets, enable billing, or change hosting without explicit owner approval. Backend instructions are in backend/README.md; config is backend/wrangler.toml.
- Exact next action: obtain explicit approval to redeploy only the existing idea-hub-github Worker from the tracked backend source while preserving the existing D1 binding, encrypted secrets and keep_vars=true. After approval, verify CORS now advertises X-Idea-Hub-Agreement, then repeat safe health/feed checks. Only then arrange safe real-member-flow tests.


## 2026-12-08 — Owner-approved Idea Hub Worker deployment checkpoint (deployment not yet run)
- Project: QuoteCraft Studio Idea Hub backend.
- Repository: https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io
- Recovery branch: `recovery/idea-hub-worker-before-cors-deploy-20261208`, created from main commit `e1074a87584f3ddf365699f8c31ec80b2d01071a` and verified remotely.
- Owner approved deploying only the existing Worker `idea-hub-github`, with the current D1 database/binding/data, encrypted secrets, `keep_vars=true`, Workers Free and Firebase Spark preserved.
- Exact SHA-256 source match against GitHub main commit `e1074a87584f3ddf365699f8c31ec80b2d01071a`: `backend/worker.mjs` = `3F12E5236E3951D5D8C14486E3321738F0807F0B2C8E0E4E9E044310440BBF0F`; `backend/wrangler.toml` = `A5CA2FE5BA84E38998B2A2B2FA85CCA9E50270D530F680E55D9081C9476AC8DE`; `backend/schema.sql` = `37E2DE5B78CDA66E8E7171E835019E8533EFBE02341B5F1B0B43B264BF2C5A2B`; `backend/README.md` = `DA4633108795F62DB5D31ABCAFE612E9ABADA2720AE130C9230907C0A0DAE261`.
- The live CORS defect remains: preflight response did not advertise `X-Idea-Hub-Agreement`; tracked Worker source does advertise it.
- Deployment has NOT been run. Official Wrangler CLI is unavailable on the Ryzen machine; Git is not installed; no Cloudflare API token/account ID environment variables or Wrangler OAuth config were found by presence-only checks. No tool was installed or connector/configuration altered.
- No Cloudflare resources, D1 data, secrets, Firebase, DNS, billing or hosting settings have been changed. Do not create a database, run schema migrations, add/rotate secrets, enable paid plans, or deploy to the similarly named `quotecraft-community` Worker.
- Next action: obtain separate owner approval to install/use the official Wrangler CLI locally for this single deployment (without a global install or system/security changes). Then run the deployment from this repository's `backend/wrangler.toml` and verify CORS, `/api/health` and the public feed. Do not call the community launched until real email verification, password reset, sign-in and an owner approval cycle are separately tested.
