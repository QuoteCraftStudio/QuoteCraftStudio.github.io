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


## 2026-12-09 recovery checkpoint — QCS R17 / Idea Hub

### QCS website release
- Active WHC release pointer: C:\Quotecraft Production\WHC Website\_release\CURRENT-RELEASE.json → QCS-Learn-HTML-R17.
- Release report: C:\Quotecraft Production\WHC Website\_release\QCS-Learn-HTML-R17\DEPLOYMENT-REPORT-R17.json.
- R17 verification: 130/130 manifest hashes, 6/6 HTTPS checks, 9/9 content checks; four files updated, 126 unchanged, zero deleted.

### Idea Hub deployment state
- Repository: QuoteCraftStudio/QuoteCraftStudio.github.io; default branch main; source commit at deployment: e1074a87584f3ddf365699f8c31ec80b2d01071a.
- Local source folder: C:\Quotecraft Production\Idea Hub GitHub Pages\QuoteCraftStudio.github.io-main.
- Local test suite: node --test tests/*.test.mjs — 52 passed, 0 failed. The extra CORS preflight regression test is local-only and has not been pushed.
- Local Wrangler tool: $env:LOCALAPPDATA\QCS\tools\wrangler; Wrangler 4.172.1. Set NPM_CONFIG_PREFIX to that same tool folder before running Wrangler. The encrypted Wrangler OAuth credential is stored in the Windows keyring-backed default.enc file under the Wrangler config directory; never read, copy or disclose credential contents.
- Verified Cloudflare account ID: 2398529848b00c6cf053cae402077a72. OAuth scopes used: account:read, user:read, workers_scripts:write.
- Active Worker: idea-hub-github at https://idea-hub-github.quotecraft300.workers.dev.
- Current active version: c2e0369d-839a-4dfb-8fbd-180d6d67836e; deployment ID 98638113-b3da-44c8-99d2-b7427314217a; traffic 100%; deployed 2026-12-09.
- Previous rollback version: bdc44715-4d54-485f-8518-de5a362c7190.
- Deploy command used from backend folder: node <isolated-wrangler-path> deploy --config wrangler.toml --name idea-hub-github --keep-vars --strict --message "Fix signed-consent CORS preflight; align with tested GitHub main".
- Preserved DB binding a9303e61-9ebf-4ccb-a73c-900db6bf962c, AI binding, SITE_ORIGIN, secret names ADMIN_UIDS/FIREBASE_API_KEY/RATE_LIMIT_SALT, compatibility date and cron 0 3 * * *. No migrations, secret changes or billing changes.
- Live post-deployment checks: health 200 / ok / terms 2026-10-17; public feed 200 with three existing discussions; configured-origin preflight 204 and permits x-idea-hub-agreement; foreign-origin preflight 403 with no CORS grant.
- No real member posts/comments were created. Before testing actual posting, obtain explicit owner approval for a clearly labelled temporary post/comment and its cleanup.
- The local project folder is not a Git checkout and the Git executable is absent; no Git installation was performed. Deployment source files were independently verified byte-for-byte against GitHub main using Git blob hashes.

## 2026-12-09 — Lighthouse audit and current local Idea Hub checkpoint
- Mandatory QCS standard read: `C:\QCS Development\QCS-WEBSITE-QUALITY-STANDARD.md`.
- Lighthouse 13.8.0 installed in isolated `$env:LOCALAPPDATA\QCS\tools\lighthouse`; no global npm settings or project dependencies changed. Node v26.13.0; Chrome 158.0.8127.108.
- Reports: `$env:LOCALAPPDATA\QCS\tools\lighthouse\reports\2026-12-09` (HTML and JSON). CDP helper: `$env:LOCALAPPDATA\QCS\tools\lighthouse\keyboard-audit.mjs`; isolated Chrome profile remains under the same tools folder. Local preview and CDP server were stopped.
- Production baseline: root mobile/desktop 100/100/73/100; forum mobile 100/100/100/100, desktop 97/100/100/100; mobile PWA mobile 98/96/100/63, desktop 100/96/100/63. Mobile PWA SEO 63 is intentional because its page is `noindex,follow`; do not remove this directive without a separate SEO decision. Root best-practices warnings include AdSense `test_cookie`; do not remove AdSense to chase a score.
- Local candidate: root mobile/desktop 100/100/73/100; forum mobile/desktop 99/100/96/100; mobile PWA mobile/desktop 100/100/96/63. Local preview's Best Practices 96 is affected by Cloudflare RUM CORS on localhost and the preview server's no-store headers; live forum/PWA Best Practices were 100. The local root also retains the AdSense third-party test cookie.
- Local fixes: root `index.html` adds existing QCS favicon `/idea-hub/qcs-logo.webp`; mobile PWA `index.html` brand and Donate accessible names corrected; `mobile.css` muted text colors now pass 4.5:1 contrast; dark theme pagination contrast improved. No redesign or production deployment.
- Tests: syntax checks pass; `node tools/policies.mjs --check` passes; `node --test tests/*.test.mjs` = **57 passed, 0 failed**.
- Manual isolated Chrome test: keyboard focus sequence reaches skip link, brand, layout/fullscreen controls, theme selector and New discussion with visible 3px focus outlines; Enter opens sign-in dialog and focuses email; Escape closes and restores focus. Reduced-motion emulation true; spinner animation disabled.
- Live public routes and Worker checks were successful in the preceding checkpoint. No production account/post/comment actions, D1/auth/Worker/secret changes, connector/tunnel changes, GitHub branch/commit/upload, merge or deployment were made.
- Latest remote main remains `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`; CI #279 and Pages #81 passed. Local ZIP base was reconciled with main's nine-commit advance.
- Proposed local files: root `index.html`; mobile `index.html`, `mobile.css`, `idea-hub-mobile-theme.css`; `tools/policies.mjs`; `tests/static.test.mjs`; `tests/mobile.test.mjs`; `DEVELOPMENT.md`; `CHANGELOG.md`; `CODEX_PROGRESS.md`; `CODEX_RECOVERY.md`; `QUALITY-AUDIT-2026-12-09.md`. Backend deployment docs remain unchanged relative to main.
- Proposed branch, not created: `feature/idea-hub-policy-generator-reduced-motion-20261209`.
- Single next action: obtain owner's approval to create that feature branch and upload the 12-file reviewed change set to the existing repository. Main merge and production deployment require separate approval.

## 2026-12-09 — Current remote checkpoint after authorized upload
- Dedicated branch created from `main` commit `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`: `feature/idea-hub-policy-generator-reduced-motion-20261209`.
- Uploaded all 12 reviewed files to `QuoteCraftStudio/QuoteCraftStudio.github.io`. Fetched all 12 from the branch and verified exact content matches to the local project.
- Branch comparison against `main`: 12 commits ahead, 0 behind; 12 changed files. Final file-upload commit: `fef953550681a151a6ba48d985e0c42f9e7476d3`.
- GitHub Actions `Idea Hub checks` run #292 completed successfully.
- No PR, merge, main-branch update, GitHub Pages deployment, or Worker deployment was performed. Main remained unchanged.
- Do not merge or deploy without separate owner approval.

## R36 · Idea Hub · 2026-12-18
- Objective is to improve useful public content for AdSense. Main baseline at https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io is 3f26ae6878128c54d9cfbfc199a0ace9be99d11f.
- Changes cover index.html, idea-hub/index.html, idea-hub/app.js, idea-hub/guides.css and four HTML guides (test-an-idea, drawer-divider, check-a-pdf, report-a-problem), sitemap.xml, tools/policies.mjs, tests/guide-navigation.test.mjs, CHANGELOG.md and both CODEX records. No change to authentication, backend, moderation, ad configuration or user content.
- Baseline PageSpeed reports f3q21houid8mg5om17vhuz (landing) and 3oeaatyq5lr887v7wbkmhv (forum). All desktop and mobile categories scored 100 except forum mobile performance at 99. No field data. Live ads.txt was reachable despite the earlier Google status.
- Run node --test tests/static.test.mjs tests/guide-navigation.test.mjs (12 passed, simulated feed), node tools/policies.mjs --check (passed). Checked internal assets and fragments on ten pages. Local Chromium executable unavailable. Responsive rendering, production scores and AdSense approval remain unverified for this candidate.
- Recovery: use git switch -c restore-r35 3f26ae6878128c54d9cfbfc199a0ace9be99d11f for the unchanged baseline. To resume on the candidate run the tests above. Next action after approval is GitHub branch validation before release.

## R37 · QCS visual alignment · 2026-12-19
- Base https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io main 32ecafe830130cb5dcc4f3f6255cb4a508ce2a07. R36 deployment 50439470841 passed. R36 Lighthouse scored 100 across both pages and both device types before this redesign.
- Updated index.html, idea-hub/index.html, app.js category labels, all four guides, four policies, tools/policies.mjs, sitemap.xml, mobile index/readme, manifest and service worker. Added idea-hub/qcs.css, inter-latin.woff2, Inter-LICENSE.txt and tests/qcs-layout.test.mjs. Shared typography, QCS colours and text links. Photo depends on the existing quotecraftstudio.ca asset. No API or authentication changes.
- Local node --test tests/*.test.mjs passed 21 checks in the selected checkout. Internal link and heading checks covered 12 pages. FontTools validated the Inter subset. Full browser rendering pending because local Chromium is absent.
- To restore the prior release on a separate branch use git switch -c restore-r36 32ecafe830130cb5dcc4f3f6255cb4a508ce2a07. To resume, run node tools/policies.mjs --check and npm test on the R37 checkout. Next action after approval is branch CI before production.

## Idea Hub R37.2 · 2026-12-19 · deployed and verified
https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io main bff24865bf7e4023958b04e50dfbf13cfbbe197a. Release records on release/idea-hub-r37-20261219.
R37 aligned all 12 public pages with QCS. R37.1 updated idea-hub/qcs.css, idea-hub/idea-hub-theme.js, index.html and tests/qcs-layout.test.mjs for light default, saved choices, phone background and photo preload. R37.2 versioned asset links across 12 HTML files, tools/policies.mjs and the layout test. All 22 tests, internal links and policy checks passed. CI 50494026646 and deployment 50494074624 passed. Chrome verified #f4f2ee and no horizontal overflow at 390 and 1280 on every page.
Lighthouse desktop all 100, mobile home performance 97 and all other mobile scores 100 including discussions. Reports https://pagespeed.web.dev/analysis/https-quotecraftstudio-github-io/2cvo43eegjbymgl6b78aix and https://pagespeed.web.dev/analysis/https-quotecraftstudio-github-io-idea-hub/8i7nmif94x0xvxogw1qfzt . No live account writes or AdSense review. External QCS photo remains a performance dependency.
Resume with git fetch origin and git switch -c review-r37 bff24865bf7e4023958b04e50dfbf13cfbbe197a then node tools/policies.mjs --check and node --test tests/*.test.mjs. R36 recovery command above still applies. Next action is to evaluate a smaller responsive QCS photo for mobile.
