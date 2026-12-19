# Idea Hub Progress — 2026-10-14

## Current checkpoint — October 16, 2026
- AI patch prepared on isolated checkout from main 35cc168. No production changes.
- Retrieved actual Worker source through authorized Cloudflare API; discovered a post-submission call to undefined checkContentSafety. Compared with supplied ZIP draft and original-baseline diff.
- Implemented backend/moderation.mjs and connected profile, discussion/reply create/edit, and moderator-approval paths. Existing database schema, Firebase auth, endpoints, CORS and limits preserved. Added existing AI binding to tracked configuration.
- Preserved manual approval; strict response validation and 20-second timeout fail closed. Added conservative profanity/insult/spam rules and approval revision guard.
- Added tests/moderation.test.mjs, synthetic AI fixture, isolated AI preview, policy disclosures and October 16 consent version. Redirected stale duplicate guidelines page to current guidelines after static test exposed it.
- 28 automated tests and JS syntax checks pass. Real-model preview now passed after owner confirmation of Workers Free; see verified preview checkpoint below.
- Deployment previously inspected: c956affc-044e-49b4-be39-1b51e08e6ce5, with AI and DB bindings. Live source now contains the undefined function call; current version must be recorded before any deployment.
- Exact next step: commit/push tested review branch; obtain explicit production approval; deploy and verify. See backend/AI_MODERATION.md. No WHC changes or paid services.

Historical notes below may predate verified work in this chat; do not repeat completed setup.
## Verified from repository
- Root index.html identifies Idea Hub as QuoteCraft Studio and links the main brand to https://quotecraftstudio.ca/.
- idea-hub/index.html contains forum UI, discussion search, sign-in navigation, policy links, and the QuoteCraft Studio brand.
## Completed changes
- Added repository AGENTS.md with low-usage and branding instructions.
- Updated idea-hub/index.html brand link to https://quotecraftstudio.ca/.
- Removed duplicate footer policy links while retaining primary policy navigation.
- Changes committed to GitHub; live deployment and functional browser tests are not yet verified.
- Added IDEA_HUB_CODEX_HANDOFF.md summarizing prior commits, verified code, and the precise resume sequence.
## Work to continue
- Verify actual discussion, login and moderation functionality with live end-to-end testing; presence of UI alone does not prove backend operation.
- Review and test policy links, mobile layout, security and accessibility.
- Correct remaining incorrect brand references only where verified.
## Working rules
See AGENTS.md. Preserve verified work, use small changes, and document checkpoints.

## Additional finishing work — 2026-10-14
- Updated brand links on privacy.html, terms.html, guidelines.html and safety.html to https://quotecraftstudio.ca/.
- Verified config.js points to the configured Cloudflare Worker endpoint; endpoint configuration is not proof of live backend health.
- Noted that community-guidelines.html is a separate, older-looking guidelines page; compare content and incoming links before consolidating or redirecting.
- Still pending: live registration, sign-in, email verification, posting, moderation, reporting, deployment and mobile tests. Do not assert these passed.

## Approved moderation architecture — 2026-10-14
- Owner approved Cloudflare Workers AI for Idea Hub moderation; do not add an outside AI provider or rent a self-hosted server.
- Requirements: explicit respectful-conduct acceptance at registration; no swearing, harassment, hate, threats, bullying or spam; server-side screening of discussions and replies before publication; ambiguous content to moderator review; safe pending state on AI failure/quota exhaustion.
- Prefer Cloudflare safety model (evaluate current availability and free allocation) plus deterministic profanity checks, with clear explanations and moderator appeal. Avoid unjustified automatic account bans and false positives.
- CRITICAL: existing frontend is GitHub Pages, and Cloudflare API is configured at idea-hub-github.quotecraft300.workers.dev. Backend source/deployment ownership has NOT yet been located or verified. Do not pretend AI is active; locate actual Worker source and bindings before implementing. Do not deploy or activate billable services without user approval.
- Next: identify Worker project, add AI binding and server-side checks, test against benign and harmful examples, and verify free quota/fail-closed behavior. Keep existing manual moderation until verified.


### Verified preview checkpoint — October 16
- Owner confirmed Workers Free. Isolated real-model tests passed: clean 200, respectful disagreement 200, threat 400, spam 400, insult 400; no content published. Results saved locally in outputs/Idea-Hub-AI-Preview-2026-10-16.json.
- Increased timeout from 8 to 20 seconds after ordinary respectful content required 13.95 seconds. Timeout still fails closed with no writes.
- Current live deployment listing confirms c956affc-044e-49b4-be39-1b51e08e6ce5 at 100 percent. Production unchanged.
- Remote main advanced to f2c4721 with SEO fixes; preserve these while integrating the review branch.
- Next: save review branch and present production approval. No account action needed beyond that approval.

## SEO canonical audit and staging — 2026-10-15
- Google Search Console reports 3 indexed, 3 not indexed URLs for https://quotecraftstudio.ca/: 1 "Duplicate without user-selected canonical" and 2 "Crawled - currently not indexed". The detail-view examples could not be retrieved (400 error). Do not guess the affected URL.
- Public checks found WHC-hosted https://quotecraftstudio.ca/ and https://www.quotecraftstudio.ca/ serve the same homepage without a declared canonical, and /index.html also serves it. These WHC files are NOT in this GitHub repository and HAVE NOT been modified.
- WHC-hosted /idea-hub/ and /idea-hub/index.html are landing pages with a canonical pointing to existing /idea-hub/ideas.html. The WHC Idea Hub page still says "Made by CodeCraft Studio"; correction remains pending WHC file access.
- On this separate branch only, added a self-canonical tag to the GitHub Pages landing page and corrected the legacy GitHub Pages community-guidelines duplicate canonical + relative link. Other pages, policies, AI moderation, and Cloudflare Worker were not changed.
- Separate AI moderation PR #1 is still a draft and must not be merged/deployed as part of this SEO fix. Confirm GitHub Actions before merging the small SEO PR.
- NEXT: repair WHC canonical tag for its homepage (https://quotecraftstudio.ca/), 301 redirect www to apex and /index.html to / after confirming WHC routing and backup, and inspect Google Search Console affected URL(s) before requesting validation. Keep https://quotecraftstudio.github.io/idea-hub/ as the separate GitHub Pages forum canonical.


## Independent continuation checkpoint — October 17, 2026 (review branch)
- PR #1 (tested AI moderation implementation) was merged into `main` as `0f68e3e` at 13:17 UTC. The corresponding GitHub Actions `Idea Hub checks` run 39035938738 passed. This proves repo tests passed, **not** that the new Worker was deployed.
- Live public read-only checks: `GET /api/health` returned `{ "status": "ok", "termsVersion": "2026-10-16" }`; `GET /api/discussions` returned an empty discussions list and no error. GitHub Pages forum opens with its navigation and policy links. Production sign-up, AI inference, posting, approvals, password reset, and account deletion have **not** been verified end to end.
- Found a client/server timeout mismatch: `idea-hub/app.js` aborted every API request after 15 seconds, while AI moderation can run for up to 20 seconds. This can falsely report a failure for a successful or pending write.
- On `fix/idea-hub-client-timeout-20261017`, increased frontend POST timeout to 30 seconds while keeping GET at 15 seconds; added a static regression test. This is review code only; do not claim it is live until PR merge/deployment and verification.
- Next: check PR CI and review before merging to publish the frontend fix. Independently verify Cloudflare Worker's deployed source/version and AI binding against `backend/moderation.mjs` and `backend/wrangler.toml`; obtain explicit production authorization before any Worker deploy. Do not create public posts or real test accounts without approval. Keep existing Firebase/D1 resources and free-tier plans.

### Cloudflare read-only production verification — October 17, 2026
- Owner's signed-in Cloudflare dashboard `idea-hub-github` Production / Settings shows `AI` Workers AI binding and `DB` D1 binding for `idea-hub-github`, plus encrypted `ADMIN_UIDS`, `FIREBASE_API_KEY`, and `RATE_LIMIT_SALT`; `SITE_ORIGIN` is `https://quotecraftstudio.github.io`. Secret values were not inspected.
- Production Deployments shows **active version `874db562`**, 100% traffic, Ready, Wrangler manual deploy approximately 17 minutes before the 13:35 UTC check. This is newer than the prior dashboard version `2594d67c`, made two days earlier. The displayed 0% error rate with approximately 0 req/sec does not prove all operations work.
- Read-only HTTP health comparison: version `874db562` returns `{ "status":"ok", "termsVersion":"2026-10-16" }`; previous `2594d67c` returns `{ "status":"ok", "termsVersion":"2026-10-14" }`; production host also returns `2026-10-16`. Confirms new production release and health, not exact source equivalence or moderation correctness.
- Next verify exact deployed Worker source has imported `checkContentSafety` and deployment AI inference works, then explicitly authorized account and posting/approval tests. Keep production secrets and database unchanged.

### Cloudflare Worker code-editor inspection — October 17, 2026
- Read-only browser access confirms the code editor is open for active version `874db562` (Active/Latest).
- Built-in dashboard HTTP preview made a GET request to the Worker root and displayed HTTP 403 `This origin is not allowed.` The Worker deliberately rejects requests with unexpected `Origin` headers; this is **not** evidence of a failed health endpoint. External, direct read-only `/api/health` and `/api/discussions` checks succeeded separately.
- Code-editor source text itself is not available to the read-only tab reader (likely rendered in an embedded editor), so no deployed-source comparison or AI moderation smoke test has been performed. Do not claim exact code match or AI runtime success on this evidence alone.
- Next: use authenticated deploy/source inspection through an authorized Cloudflare management tool or Wrangler after confirming permissions, and perform production tests with approved disposable accounts; avoid manually changing production settings/secrets.

## Participation readiness follow-up — October 17, 2026
- Production-safe browser smoke test as an anonymous visitor completed successfully: homepage rendering, empty discussions state, category navigation, search UI, sign-in modal, signup form and consent, password-reset form navigation, policy links, and sign-in gate before posting. See live Idea Hub site. No real accounts, mail or posts were created during this test; do not mistake it for end-to-end account verification.
- Previously identified frontend request timeout mismatch fixed in PR #3 (merged to main as 1719368490902caed55760b8622f51882dd16488): POST requests have 30-second timeout versus backend 20-second AI screen; GETs keep 15 seconds. GitHub Actions static/backend tests and GitHub Pages deployment completed successfully; direct live /idea-hub/app.js read confirmed the 30-second client timeout.
- Current production /api/health returned status ok (consent version 2026-10-16). Registration, Firebase verification-email delivery, live model screening, profile creation, pending post, owner approval, public listing, replies, and password reset have NOT been demonstrated in a real signed-in test; don't say public participation is fully tested yet.
- Next: with the owner's active Idea Hub login and their explicit approval to create test content, submit a single clearly labelled temporary discussion, verify its appearance in My Content/Pending, approve it using the owner moderation queue, verify public listing, test one reply if appropriate, and delete temporary posts. Separately test a disposable new-member email verification flow only if a designated test identity and cleanup method are available. Never expose credentials, create unrelated accounts, or disable moderation.

## User-requested Reddit-style instant publishing — October 17, 2026 (review branch; NOT deployed)
- Request: AI-cleared posts and comments should become visible immediately. Suspicious content should be held privately for moderator action rather than every post requiring approval. Preserve rate limits, email verification, human reports, lock/remove/suspend, privacy and free-tier services.
- Feature branch: `feature/idea-hub-instant-posts-comments-20261017`. Backend `screeningStatus()` maps definite AI safe to status `approved`, unsafe/blocked to `pending` for review, and AI unavailability to existing fail-closed 503 (without saving). New posts, comments and edits use the same decision; existing pending posts remain pending until handled. No D1 schema changes.
- Moderator approval still runs content through AI and checks the exact stored revision; flagged-content override requires an ADMIN_UIDS administrator explicitly to confirm. Moderator removal/report functions unchanged.
- Frontend uses "Post now" and "Comments," shows newly published discussions and comments immediately, and sends flagged contributions to My content instead of the public feed. Policy/consent version dated October 17, 2026; prior sessions need fresh consent.
- Automated backend and moderation tests updated for immediate public visibility, private flagged queue, manual override, AI outage, safety checks, owner edits, and race guard. Tests and PR status must be checked before merging.
- **DEPLOYMENT GATE:** GitHub Pages and Cloudflare Worker are deployed separately. DO NOT merge the new frontend (October 17 consent version) into main until the matching Cloudflare Worker code is staged, deployed and healthy; otherwise submissions on the live site would fail a Terms version check. Live Worker is still on October 16 in last verified health response. User authorization/Cloudflare access is needed for a coordinated deploy with rollback, preflight and smoke tests. No production Cloudflare settings, secrets, D1, or live user content were changed by this branch.

### Rollout safeguard
- New backend accepts both terms versions temporarily: `2026-10-16` posts/comments/edits remain **private pending** after screening, while `2026-10-17` safe submissions may publish immediately. This prevents interruption or unexpected publication for people with an older tab open. The frontend on the new feature branch asks acceptance of the October 17 terms.
- Deploy backend to Cloudflare first, verify `/api/health` termsVersion `2026-10-17` and old-client pending behavior, then merge the frontend PR and verify a new-client approved publication. Existing pending items must not be bulk-published automatically. Revisit and remove legacy compatibility only after older clients are no longer relevant.

### Cloudflare deployment attempt — October 17, 2026
- User confirmed they connected their Cloudflare login using a browser profile setup link. Read-only browser automation attempted Cloudflare account Worker editor via that browser profile, but reported `No access — Unauthorized to access requested resource` and a 404 when navigating to the specific editor. Do not assume source access or deploy occurred. Separately, the user's own signed-in browser tab previously displayed Worker settings; those browser sessions may differ. TinyFish profile listing did not enumerate `cloudflare.com` among its persisted signed-in sites after the user's connection confirmation.
- The production backend and GitHub Pages remain unchanged for this feature. Draft PR #5 is held. The feature branch passed automated checks; the backend/website requires coordinated rollout and pre/post checks.
- Next resolve browser-profile authentication/Worker access (user must use setup link to sign into the owning Cloudflare account and click Save profile), confirm access to production `idea-hub-github` Worker with full module source and rollback, deploy backend first while preserving D1/AI/secrets, verify live `/api/health` 2026-10-17 and safe/flagged behavior, THEN merge PR #5 to publish frontend. Do not merge frontend alone.

### Deployment preflight completed — October 17, 2026
- Correct new TinyFish profile authenticated to Cloudflare QuoteCraft account `2398529848b00c6cf053cae402077a72`; Worker `idea-hub-github`, D1 `DB`, AI and three existing encrypted secrets confirmed. Cloudflare deployment history retains prior versions; latest observed `874db562`.
- Quick Edit showed only one `worker.js` file, no visible upload/create module action, explicit Deploy button. The tested feature uses `backend/worker.mjs` and `backend/moderation.mjs`; do NOT paste one file into editor as its import would fail.
- Build integration showed GitHub provider selected but no verifiable linked repo, branch or commands. Direct bundle-file commit was blocked by safety checks; no production changes attempted. Use Wrangler from a trusted authenticated development environment and the exact repo feature branch, which bundles ES modules itself.
- Added `keep_vars = true` to tracked Wrangler config to protect dashboard-managed variables. Official Cloudflare Wrangler docs confirm dashboard secrets survive deployments. Created `backend/DEPLOY_INSTANT_POSTS.md` with full preflight, deployment, rollback and smoke test instructions.
- GitHub Actions `Idea Hub checks` run `39075827820` passed at commit `ea6f7084`. Draft PR #5 stays UNMERGED. Live API `/api/health` still returned `ok`, `termsVersion:2026-10-16` and the public discussion feed remained healthy/empty.
- NEXT: Run Wrangler account verification, dry run, deploy **backend first** from feature branch; validate production health 2026-10-17. Only then merge PR #5 frontend and test newly published content. Do not ask user to repeat Cloudflare browser login; the missing capability is an authenticated executable deployment environment (e.g. local Windows terminal), not dashboard access.

## User request: one agreement checkbox per sign-in — October 17, 2026 (review branch only)
- Branch `feature/idea-hub-consent-once-per-signin-20261017`. Changed signup and sign-in dialogs so agreement is checked once each sign-in; removed agreement checkboxes from profile updates, discussions, replies and edits. New posts/comments remain immediately visible when AI clears them.
- No D1 schema changes. Backend issues `consentProof` HMAC bound to current Firebase idToken and current terms using existing `RATE_LIMIT_SALT`; frontend holds it only in tab memory and sends header `X-Idea-Hub-Agreement`. CORS updated, sign-out/401 clears the proof. Fake/wrong-user proof rejected. Old frontend tabs still work via legacy per-action checkbox until reload; previous terms still keep content private.
- Updated Terms, Privacy, Guidelines and added test covering one sign-in, profile update, posting, commenting, editing and forgery rejection. GitHub Actions Idea Hub checks passed run `39078720373` after fixing an independent shared-fixture rate-limit collision (older run failures predated this fix).
- Added `backend/DEPLOY_ONCE_PER_SIGNIN.md` with backend-first safe deployment. **NOT deployed**: backend must deploy via Wrangler first, then GitHub Pages PR can merge. No live Cloudflare/D1 changes, secrets, email data, or accounts modified.

## Idea Hub Mobile — October 17, 2026
- Created a lightweight, **mobile-specific PWA** under `idea-hub/mobile/`, hosted within the existing GitHub Pages origin and connected to existing forum API. No Cloudflare backend, Firebase secrets, D1 or billing changes.
- Files added: `index.html`, `mobile.css`, `mobile.js`, `manifest.webmanifest`, `icon.svg`, `sw.js`, `README.md`, plus `tests/mobile.test.mjs`.
- Compact 500px desktop phone-width view, category dropdown, search, discussion cards, post/comment composer, own posts, account/verification, reporting, compact/expanded and fullscreen toggles; accessibility and no token persistence.
- Reuses `../config.js` and `../session-agreement.js` to preserve the currently working agreement-once sign-in and consent-proof/fallback behavior. Static-only service worker does not cache account data.
- Linked the mobile route unobtrusively in the main Idea Hub footer. Browser installation via Add to Home Screen; not an Android APK.
- GitHub Actions tests initially passed on feature branch as of `dfbac5f1`. Before release, re-run checks after final changes; merge and verify GitHub Pages, then test on a phone with an existing verified member account. No live test posts created by automated tests.

## Idea Hub Mobile publishing, privacy, donations and provenance — October 17, 2026
- Added a small optional PayPal Donate button at bottom of mobile app using the official `https://www.paypal.com/ncp/payment/W82M2TVHZ4KUY` Support QuoteCraft payment link (not the older PayPal.Me URL).
- Added `idea-hub/mobile/readme.html` with instructions and plain-language privacy, security, HTTPS and release provenance. Mobile footer links to current full privacy/terms/guidelines and README. Extended mobile tests and updated static-only service worker.
- Added `.github/workflows/idea-hub-mobile-signed-release.yml`: on a main-branch mobile release, run `npm test`, archive mobile PWA and required same-origin helper files, write SHA256SUMS, request GitHub/Sigstore build provenance attestation and upload downloadable artifact. **Do not claim signed until actual release workflow succeeds.** PWA is not an Android APK and does not have APK code-signing certificate.
- Added `idea-hub/mobile/WHC-PUBLISH.md` explaining safe custom-domain link/redirect to GitHub PWA. Existing Cloudflare Worker explicitly restricts posting Origin to github.io; moving the app itself to WHC without backend coordination would break posting.
- Created a small WHC `public_html/idea-hub/mobile/index.html` landing/redirect ZIP package with installation instructions and SHA-256 checksum. The bridge is a prepared **artifact, not uploaded to WHC**. WHC cPanel access or an authorized manual upload is still needed, as is a small optional homepage link.
- `https://quotecraftstudio.ca/` currently responds over HTTPS. GitHub Pages HTTPS and WHC HTTPS certificates are separately maintained by their providers; no new SSL certificate was issued in this task.
- Existing working forum API, Firebase auth, production data, CORS, account configuration, and main site's home page were not changed. Focused GitHub Actions tests passed on feature branch. Verify signature workflow and GitHub Pages after merging.


## QuoteCraft Studio visitor count setup — October 24, 2026 (review branch)
- User registered `quotecraftstudio.ca` and `quotecraftstudio.github.io` as separate Web Analytics sites in the same Cloudflare account. The web analytics snippets shown in user's screenshots identify different site tags. Registration alone does not activate visit counting.
- Branch `feature/cloudflare-visit-counts-20261024` is based on verified `main`; production is unchanged until merge.
- Added the Cloudflare site tag for `quotecraftstudio.github.io` to the GitHub Pages landing page, Idea Hub desktop forum, mobile PWA page, and informational/policy pages. The legacy guidelines redirect is left unchanged.
- Only the required CSP domains were added: `static.cloudflareinsights.com` (scripts) and `cloudflareinsights.com` (analytics submissions). Existing forum Worker/API policies remain intact.
- Updated Idea Hub privacy policy to disclose aggregate privacy-friendly Cloudflare Web Analytics; no member data, auth, or database code changed. Added `tests/analytics.test.mjs` for page/CSP/privacy checks.
- GitHub Actions `Idea Hub checks` validates Node tests on every branch push; verify the latest test run before merging. After merge verify live beacon requests and dashboard counts, ideally from an actual browser because scripts do not run for text-only fetches.
- Main WHC-hosted `https://quotecraftstudio.ca/` has NOT been modified: its separate Cloudflare snippet still needs inserting into WHC's live HTML, with backups and validation, without changing DNS or hosting.
- The user ultimately wants a tiny Android phone counter showing date and aggregate visits for all websites. Cloudflare GraphQL `rumPageloadEventsAdaptiveGroups` may provide per-day count under appropriate account permissions; confirm free-plan access and proper server-side token security before building the phone UI. Never place a privileged Cloudflare API token in client-side code.
- No domains, SSL settings, billing, worker deployment or DNS changed.


## GitHub-only incremental saving policy — November 13, 2026
- Owner requested that all QuoteCraft project persistence be kept exclusively in GitHub, with each independent application/project using its own repository.
- Updated the root `AGENTS.md` to make GitHub the sole permanent source of truth for source files, progress, changelogs, checkpoints, test reports, recovery notes and handoff instructions.
- Removed the previous fallback that allowed local/PC or downloadable backup copies. If GitHub is unavailable or a push fails, stop and report the blocker rather than saving progress elsewhere.
- New work must be committed and pushed after each verified section; verify the remote commit before continuing. Temporary local working files may be used only for active editing/testing, not as persistent recovery.
- Verified `AGENTS.md` by fetching it again from GitHub. Commit: `ab461449d9204795ebb55b44a1cf041df74d66d9`; blob SHA: `2d4da6bf5d9086945bd471c20f41c1beabb6de1a`.
- Scope: documentation only. No application source, website content, connector, tunnel, deployment configuration, or production service was changed. No application tests were required for this instruction-only update.
- ChatGPT account Custom Instructions are not writable through the available settings integration. The exact text to add there is supplied separately to the owner.
- Next: owner may paste the supplied policy into ChatGPT Settings > Personalization > Custom Instructions. For PDF Studio work, locate the correct project repository and continue from its newest verified commit, adding project-specific progress/recovery records there.

## 2026-11-13 — Isolated QuoteCraft PDF Studio public preview

- Added `pdf-studio-preview/index.html` to the public GitHub Pages site as a separate preview copy from the dedicated private `QuoteCraftStudio/QuoteCraft-PDF-Studio` repository.
- Preview URL: https://quotecraftstudio.github.io/pdf-studio-preview/
- The preview copy has a visible PREVIEW COPY badge, a no-index directive, no PWA manifest/install registration, and links back to the main QuoteCraft Studio website for home/privacy/terms.
- Published commit: `e35fcb41fe6d06c58682de239dc596c319117695`.
- Verified public HTTP 200, expected title, preview badge and no-index marker. The existing WHC production page `https://quotecraftstudio.ca/pdf-studio/` still returned HTTP 200 with its original 56,189-byte HTML at verification time.
- Real Chrome smoke test against the exact public preview HTML: PDF.js/PDF-Lib loaded; blank, business-letter and invoice templates generated valid US Letter PDFs; preview PDF blob loaded and Print control enabled; 390px mobile controls rendered; preview closed. **Six functional test groups passed, zero failures.**
- A recovery branch `recovery/before-pdf-studio-preview-20261113` was created and read back before the new page was committed.
- Scope: one new preview path only. No existing root page, Idea Hub files, WHC production files, DNS, connector, MCP server or tunnel was changed.
- This is a preview copy, not the production PDF Studio release. Native printer-dialog testing and WHC production deployment remain separate outstanding steps.


## Google AdSense verification snippet — 2026-11-21
- Added the account's AdSense publisher script for `ca-pub-2323688612396528` to the `<head>` of the GitHub Pages root landing page, `index.html`.
- Commit: `3703ce0404217f3b576e08320b602099ebf34985`.
- Verified GitHub file readback and live public page `https://quotecraftstudio.github.io/`: HTTP 200; publisher ID and script both present inside `<head>`.
- This repository hosts the GitHub Pages Idea Hub landing page. The main `quotecraftstudio.ca` website is hosted separately and is not published from this repository.
- The main `.ca` site was rechecked and still does not contain the publisher script. The N95 Visual Editor computer connection was unavailable during this task; no WHC or main-domain files were changed.
- `idea-hub/index.html` retains its restrictive static CSP; it was not weakened or modified. The AdSense script is currently installed on the GitHub Pages root landing page for verification. Additional CSP-aware work is needed before placing the script on the forum application page for ad delivery.
- No application logic, backend, authentication, privacy, security, or deployment settings were changed. Automated test suite not run; live HTML verification passed.


## 2026-12-08 — Idea Hub CI repair (owner-approved release)
- Failed baseline: commit a8542520d73c531545cf973192abc873f47d44e0; GitHub Actions run 47905508895 had 49 passing tests and one failing static-asset test.
- Root cause: tests/static.test.mjs included cache-busting query parameters in local filesystem paths, so the valid stylesheet reference ./idea-hub-v2.css?v=20261207-r1 was reported missing.
- Fix: normalize local asset paths by removing URL query/fragment before resolving; retain directory-index resolution and add regression coverage for valid versioned assets, directory URLs and genuinely missing files.
- Verified local full suite: node --test tests/*.test.mjs — 51 passed, 0 failed. No application, design, backend, moderation, authentication or deployment configuration changed.
- Recovery branch created before release: recovery/idea-hub-ci-before-fix-20261208, based on a8542520d73c531545cf973192abc873f47d44e0.
- Guardian note: run 48098626756 was manually dispatched as a read-only hourly check after a 144.8-minute gap and was still in progress at the last inspection. Scheduled Guardian checks have been irregular; this repair does not change monitoring schedules or claim a permanent scheduler fix.
- Next: verify the main-branch CI result and confirm the Pages deployment remains successful.


## 2026-12-08 — Idea Hub CI repair published and verified
- Existing QCS Idea Hub visual redesign remains the published R1 design; no redesign files were changed in this CI-only repair.
- The approved repair is on main at commit 6daf61f954c4ab9b91085a8d8a9936b2c8ff0dea (Fix Idea Hub static asset CI validation).
- Local verification on Node v26.13.0: node --test tests/*.test.mjs — 51 passed, 0 failed.
- GitHub Actions workflow "Idea Hub checks", run 48104324957, completed with conclusion success.
- Read-only live checks: https://quotecraftstudio.github.io/idea-hub/ HTTP 200; versioned stylesheet https://quotecraftstudio.github.io/idea-hub/idea-hub-v2.css?v=20261207-r1 HTTP 200; mobile page https://quotecraftstudio.github.io/idea-hub/mobile/ HTTP 200.
- Commit scope: tests/static.test.mjs, CODEX_PROGRESS.md and CODEX_RECOVERY.md only. The UI, Cloudflare Worker, authentication, moderation, privacy, consent, and production data were not changed.
- Live page and assets are verified, but real member sign-in/posting and scheduled Guardian cadence were not exercised by this check.
- Next: preserve the published R1 design; do not repeat the makeover. Investigate Guardian schedule irregularity only as a separate task with read-only checks first.


## 2026-12-08 — Live Idea Hub deployment and backend CORS audit
- Confirmed the latest GitHub Pages deployment record (deployment 8384864017) completed successfully for main commit 01fb78702b37fe84de310400e724f6bdf79425ab.
- Read-only live GET checks: GitHub Pages home, desktop Idea Hub, R1 stylesheet, app.js, mobile page, Privacy, Terms, Guidelines and Safety all returned HTTP 200. The QuoteCraft Studio homepage and Apps page returned HTTP 200. All linked external privacy destinations (GitHub, Cloudflare and Google) and the GitHub support/issues destination returned HTTP 200.
- Read-only backend checks: Worker /api/health returned HTTP 200 with status=ok and termsVersion=2026-10-17; public /api/discussions returned HTTP 200 with three published discussions. CORS correctly allowed the exact GitHub Pages origin.
- Important live/source mismatch: app.js sends X-Idea-Hub-Agreement when consentProof is present; tracked backend/worker.mjs reads this header and line 212 advertises it in Access-Control-Allow-Headers. However, live OPTIONS /api/session requesting Authorization and X-Idea-Hub-Agreement returned HTTP 204 with Access-Control-Allow-Headers limited to Content-Type, Authorization. The custom header is missing from the live response. This can block authenticated browser requests that carry consentProof; the deployed Worker appears behind or different from tracked source.
- No sign-in, verification email, password reset, profile write, post, reply, report, moderation action, account change or database mutation was attempted. No public test content was created. No Worker, D1, Firebase, secrets, DNS, billing or hosting configuration was changed.
- Backend deployment instructions are in backend/README.md; backend/wrangler.toml identifies the separate idea-hub-github Worker and its dedicated D1 binding. Do not deploy or change secrets/database without separate explicit approval.
- Next: obtain owner approval to deploy the already-tracked Worker source to the existing idea-hub-github Worker, preserving the existing D1 database, encrypted secrets, keep_vars setting and free-plan configuration. Then repeat the CORS preflight and read-only health/feed checks before considering real member-flow tests.


## 2026-12-09 — QCS Learn HTML R17 and Idea Hub Worker deployment

### QCS Learn HTML R17
- Published the R17 HTML learning app to the existing WHC production site, preserving the supplied MDN-style three-column learning layout, lesson navigation, workshop and references.
- Four site paths changed: resources/build-your-first-webpage.html, apps.html, resources/index.html, and privacy.html. The other 126 files in the 130-file release manifest were unchanged; no files were deleted.
- Live SFTP readback: 130/130 manifest hashes passed. Public HTTPS: 6/6 checks passed. Page/listing/privacy checks: 9/9 passed. Chrome browser tests covered seven lesson routes, workshop preview, HTML download, sandbox isolation, search, theme toggle and mobile navigation.
- Privacy disclosures cover local-only draft/theme storage, shared-browser visibility, sandbox restrictions, advertising and downloaded HTML risks. No personal data is collected by the learning app.

### Idea Hub Worker deployment
- Owner authorized a one-time local Wrangler installation and deployment. Wrangler 4.172.1 was installed in the isolated QCS tools prefix under LOCALAPPDATA; the Idea Hub package.json was unchanged. Windows keyring support was installed in the same isolated prefix, and Wrangler OAuth credentials are stored encrypted in the Windows keyring-backed default.enc file. OAuth scopes were limited to account:read, user:read and workers_scripts:write. Correct Cloudflare account ID verified: 2398529848b00c6cf053cae402077a72.
- Deployment source was verified against GitHub main commit e1074a87584f3ddf365699f8c31ec80b2d01071a. Local Git blob hashes for backend/worker.mjs, backend/moderation.mjs, backend/wrangler.toml and package.json matched the corresponding GitHub main files exactly.
- Local regression suite: 52 passed, 0 failed. Wrangler dry-run compiled 28.84 KiB (8.07 KiB gzip) and showed only the existing DB, AI and SITE_ORIGIN bindings.
- Before deployment, active Worker version was bdc44715-4d54-485f-8518-de5a362c7190. Deployed the existing idea-hub-github Worker with --keep-vars and --strict. Worker version c2e0369d-839a-4dfb-8fbd-180d6d67836e; deployment 98638113-b3da-44c8-99d2-b7427314217a; 100% traffic.
- Existing D1 database binding DB (a9303e61-9ebf-4ccb-a73c-900db6bf962c), Workers AI binding, SITE_ORIGIN and secret names ADMIN_UIDS, FIREBASE_API_KEY and RATE_LIMIT_SALT remain present. Scheduled trigger 0 3 * * * remains configured. No D1 migrations, secret replacement, billing changes, account permission changes or new infrastructure.
- Post-deployment live checks passed: /api/health HTTP 200, status ok, termsVersion 2026-10-17; public discussions HTTP 200 with the same three existing entries; approved-site OPTIONS preflight HTTP 204 includes Content-Type, Authorization and X-Idea-Hub-Agreement; foreign-origin preflight returns HTTP 403 with no Access-Control-Allow-Origin.
- No member posts or comments were created or changed during testing. Actual signed-in member posting/commenting remains a separate acceptance test requiring explicit approval for clearly labelled temporary content and cleanup.
- A local-only CORS preflight regression test was added to tests/backend.test.mjs for the 52-test run; it was not pushed to GitHub. The deployed Worker source itself matches GitHub main. The local project folder has no .git metadata and Git was not installed.

## 2026-12-09 — Policy generator and reduced-motion accessibility (local, pending release approval)
- QCS quality standard reviewed before work: `C:\QCS Development\QCS-WEBSITE-QUALITY-STANDARD.md`. Applied focused-change, preserve-design, test, accessibility, responsive, privacy/security, and audit-record requirements.
- Project: QuoteCraft Studio Idea Hub policy generator and mobile PWA. Repository: `QuoteCraftStudio/QuoteCraftStudio.github.io`; production routes: `https://quotecraftstudio.github.io/idea-hub/` and `https://quotecraftstudio.github.io/idea-hub/mobile/`.
- Current GitHub baseline: `main` at `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`. Local ZIP snapshot base: `a8542520d73c531545cf973192abc873f47d44e0`; compare showed main 9 commits ahead, 0 behind. Reconciled the local copy with all five paths changed by those commits, preserving current R17 deployment notes and merging the policy-generator regression test into the latest main `tests/static.test.mjs`.
- Local changes: `tools/policies.mjs` now has a read-only `--check` mode and reproduces the four published October 17 policy pages plus current sitemap dates; `idea-hub/mobile/mobile.css` honours `prefers-reduced-motion: reduce` and disables the spinner animation; regression tests updated in `tests/static.test.mjs` and `tests/mobile.test.mjs`; `DEVELOPMENT.md`, `CHANGELOG.md`, this record and `QUALITY-AUDIT-2026-12-09.md` updated. Two deployment documents were synchronized locally from current main and are not part of the proposed change set.
- Local verification: Node v26.13.0; Chrome 158.0.8127.108; syntax checks passed; `node tools/policies.mjs --check` passed; `node --test tests/*.test.mjs` — **54 passed, 0 failed**.
- Live read-only verification: root landing page, forum, mobile PWA, Privacy, Terms, Guidelines, Safety, sitemap and robots.txt all HTTP 200. Worker health HTTP 200 / `status: ok` / `termsVersion: 2026-10-17`; public discussions returned three existing entries; configured-origin consent CORS preflight HTTP 204 and allowed `X-Idea-Hub-Agreement`. No content changed.
- Responsive checkpoint already recorded on 2026-12-09: desktop/tablet/mobile at 1440px, 768px and 390px rendered without horizontal overflow; sign-in dialog opened. Not repeated during this code-only check. Source inspection confirms visible focus styling, skip link, labelled controls/status regions, and reduced-motion support; keyboard-only runtime testing was not performed.
- Lighthouse category scores: **Not tested / Blocked**. Lighthouse CLI is not installed and Chrome has no active DevTools remote-debugging endpoint. PageSpeed Insights API returned HTTP 429. No software was installed. Console inspection and a fresh signed-in member-flow test were not performed.
- No published policy HTML, sitemap, Idea Hub layout, frontend application JS, backend Worker, authentication, D1 data, secrets, production settings, connectors or tunnels were changed. No GitHub branch, commit, upload, merge or deployment was performed. Local Git is unavailable and was not installed.
- Current main CI run #279 and Pages build/deployment run #81 both completed successfully for `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`.
- Next: obtain owner approval to create a feature branch and upload the reviewed local change set to the existing repository. Do not merge to main or deploy without separate approval.

## 2026-12-09 — Lighthouse 13.8 audit and local accessibility corrections
- Re-read and applied the mandatory reference `C:\QCS Development\QCS-WEBSITE-QUALITY-STANDARD.md` before work.
- Owner authorized Lighthouse installation. Installed Lighthouse **13.8.0** only under `$env:LOCALAPPDATA\QCS\tools\lighthouse`, using an isolated npm prefix/cache and `--ignore-scripts`. No global npm prefix, user npm configuration, project `package.json`, Node installation, Chrome installation, connectors, tunnels, or MCP settings were changed.
- Environment: Node v26.13.0, npm 11.20.0, Chrome 158.0.8127.108. Raw HTML/JSON reports saved under `$env:LOCALAPPDATA\QCS\tools\lighthouse\reports\2026-12-09`.
- Live production Lighthouse baseline (Performance / Accessibility / Best Practices / SEO): root landing mobile **100/100/73/100**, root desktop **100/100/73/100**; main forum mobile **100/100/100/100**, forum desktop **97/100/100/100**; mobile PWA mobile **98/96/100/63**, PWA desktop **100/96/100/63**.
- Live findings: mobile PWA contrast failures and two visible-label/accessibility-name mismatches were fixed locally. Its SEO score of 63 is caused by its deliberate `noindex,follow` meta directive; retained to avoid indexing a duplicate forum interface. Root best-practices warnings include Google's AdSense `test_cookie`/third-party-cookie issue; AdSense was not removed or changed. Root `/favicon.ico` returned 404 and was fixed locally by referencing the existing QCS WebP logo; this has not yet been deployed or rechecked on production.
- Local candidate Lighthouse (same four categories): root mobile and desktop **100/100/73/100**; main forum mobile and desktop **99/100/96/100**; mobile PWA mobile and desktop **100/100/96/63**. The local preview's 96 scores include preview-only Cloudflare RUM CORS errors because the origin is localhost and back/forward-cache warnings because `tools/preview.mjs` sends `Cache-Control: no-store`. These are test-harness conditions; live main forum and mobile PWA both scored 100 Best Practices. The local root also retains the real AdSense third-party test cookie. No production analytics, ads, or cache headers were altered.
- Local corrections: root `index.html` now links to existing `/idea-hub/qcs-logo.webp`; mobile `index.html` brand link derives its accessible name from visible text and Donate's `aria-label` includes “Donate”; mobile CSS uses darker light-theme muted text colors meeting 4.5:1 WCAG AA contrast for the audited labels, dates, metadata, pagination, footer, donation note and bottom navigation; dark-theme pagination contrast was strengthened. Existing layout and branding preserved.
- Added regression coverage in `tests/mobile.test.mjs` for visible accessible names and computed color-contrast thresholds, and in `tests/static.test.mjs` for the QCS favicon. Existing reduced-motion support remains in place.
- Local verification: `node --check` passed for the changed JS/test files; `node tools/policies.mjs --check` passed; `node --test tests/*.test.mjs` — **57 passed, 0 failed**.
- Manual Chrome DevTools Protocol check on an isolated headless Chrome profile: keyboard Tab reached the skip link, brand, layout control, fullscreen control, theme selector and New discussion button; each showed visible 3px focus outline. Enter opened the sign-in dialog and focused the email field; Escape closed it and restored focus to New discussion. Emulated `prefers-reduced-motion: reduce` returned true and the spinner computed to `animation-name:none`, `animation-duration:0s`.
- Previous responsive checkpoint remains: 1440px, 768px and 390px had no horizontal overflow. Live public routes, sitemap, robots.txt, Worker health, public feed and consent CORS preflight had already returned successful HTTP statuses in the prior checkpoint. No signed-in production account, post, comment, or moderation action was performed.
- Local mock preview used synthetic fixture data only, bound to `127.0.0.1:4173`; preview server and isolated Chrome/CDP process were stopped after testing. No production page, Worker, D1, authentication, user data, secrets, connectors, tunnels, or deployment settings were changed. No GitHub branch, commit, upload, merge, or deployment was made.
- Current remote baseline remains `main` at `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`; CI run #279 and Pages run #81 passed on that commit. The local source was reconciled with the nine-commit remote advance recorded above.
- Proposed local change set now includes `index.html`, `idea-hub/mobile/index.html`, `idea-hub/mobile/mobile.css`, `idea-hub/mobile/idea-hub-mobile-theme.css`, `tools/policies.mjs`, `tests/static.test.mjs`, `tests/mobile.test.mjs`, `DEVELOPMENT.md`, `CHANGELOG.md`, `CODEX_PROGRESS.md`, `CODEX_RECOVERY.md`, and `QUALITY-AUDIT-2026-12-09.md`. The two backend deployment notes are synchronized to main and unchanged relative to main.
- Next: present the existing repository, proposed feature branch `feature/idea-hub-policy-generator-reduced-motion-20261209`, and exact file list for owner approval. Do not create the branch, upload, merge, or deploy until separately authorized.

## 2026-12-09 — Lighthouse 13.8 audit and local accessibility corrections
- Re-read and applied the mandatory reference `C:\QCS Development\QCS-WEBSITE-QUALITY-STANDARD.md` before work.
- Owner authorized Lighthouse installation. Installed Lighthouse **13.8.0** only under `$env:LOCALAPPDATA\QCS\tools\lighthouse`, using an isolated npm prefix/cache and `--ignore-scripts`. No global npm prefix, user npm configuration, project `package.json`, Node installation, Chrome installation, connectors, tunnels, or MCP settings were changed.
- Environment: Node v26.13.0, npm 11.20.0, Chrome 158.0.8127.108. Raw HTML/JSON reports saved under `$env:LOCALAPPDATA\QCS\tools\lighthouse\reports\2026-12-09`.
- Live production Lighthouse baseline (Performance / Accessibility / Best Practices / SEO): root landing mobile **100/100/73/100**, root desktop **100/100/73/100**; main forum mobile **100/100/100/100**, forum desktop **97/100/100/100**; mobile PWA mobile **98/96/100/63**, PWA desktop **100/96/100/63**.
- Live findings: mobile PWA contrast failures and two visible-label/accessibility-name mismatches were fixed locally. Its SEO score of 63 is caused by its deliberate `noindex,follow` meta directive; retained to avoid indexing a duplicate forum interface. Root best-practices warnings include Google's AdSense `test_cookie`/third-party-cookie issue; AdSense was not removed or changed. Root `/favicon.ico` returned 404 and was fixed locally by referencing the existing QCS WebP logo; this has not yet been deployed or rechecked on production.
- Local candidate Lighthouse (same four categories): root mobile and desktop **100/100/73/100**; main forum mobile and desktop **99/100/96/100**; mobile PWA mobile and desktop **100/100/96/63**. The local preview's 96 scores include preview-only Cloudflare RUM CORS errors because the origin is localhost and back/forward-cache warnings because `tools/preview.mjs` sends `Cache-Control: no-store`. These are test-harness conditions; live main forum and mobile PWA both scored 100 Best Practices. The local root also retains the real AdSense third-party test cookie. No production analytics, ads, or cache headers were altered.
- Local corrections: root `index.html` now links to existing `/idea-hub/qcs-logo.webp`; mobile `index.html` brand link derives its accessible name from visible text and Donate's `aria-label` includes “Donate”; mobile CSS uses darker light-theme muted text colors meeting 4.5:1 WCAG AA contrast for the audited labels, dates, metadata, pagination, footer, donation note and bottom navigation; dark-theme pagination contrast was strengthened. Existing layout and branding preserved.
- Added regression coverage in `tests/mobile.test.mjs` for visible accessible names and computed color-contrast thresholds, and in `tests/static.test.mjs` for the QCS favicon. Existing reduced-motion support remains in place.
- Local verification: `node --check` passed for the changed JS/test files; `node tools/policies.mjs --check` passed; `node --test tests/*.test.mjs` — **57 passed, 0 failed**.
- Manual Chrome DevTools Protocol check on an isolated headless Chrome profile: keyboard Tab reached the skip link, brand, layout control, fullscreen control, theme selector and New discussion button; each showed visible 3px focus outline. Enter opened the sign-in dialog and focused the email field; Escape closed it and restored focus to New discussion. Emulated `prefers-reduced-motion: reduce` returned true and the spinner computed to `animation-name:none`, `animation-duration:0s`.
- Previous responsive checkpoint remains: 1440px, 768px and 390px had no horizontal overflow. Live public routes, sitemap, robots.txt, Worker health, public feed and consent CORS preflight had already returned successful HTTP statuses in the prior checkpoint. No signed-in production account, post, comment, or moderation action was performed.
- Local mock preview used synthetic fixture data only, bound to `127.0.0.1:4173`; preview server and isolated Chrome/CDP process were stopped after testing. No production page, Worker, D1, authentication, user data, secrets, connectors, tunnels, or deployment settings were changed. No GitHub branch, commit, upload, merge, or deployment was made.
- Current remote baseline remains `main` at `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`; CI run #279 and Pages run #81 passed on that commit. The local source was reconciled with the nine-commit remote advance recorded above.
- Proposed local change set now includes `index.html`, `idea-hub/mobile/index.html`, `idea-hub/mobile/mobile.css`, `idea-hub/mobile/idea-hub-mobile-theme.css`, `tools/policies.mjs`, `tests/static.test.mjs`, `tests/mobile.test.mjs`, `DEVELOPMENT.md`, `CHANGELOG.md`, `CODEX_PROGRESS.md`, `CODEX_RECOVERY.md`, and `QUALITY-AUDIT-2026-12-09.md`. The two backend deployment notes are synchronized to main and unchanged relative to main.
- Next: present the existing repository, proposed feature branch `feature/idea-hub-policy-generator-reduced-motion-20261209`, and exact file list for owner approval. Do not create the branch, upload, merge, or deploy until separately authorized.

## 2026-12-09 — Authorized feature-branch upload completed
- The owner's “Continue” response followed an explicit request to create the named feature branch and upload the reviewed 12-file change set; it was treated as authorization for those actions only.
- Created `feature/idea-hub-policy-generator-reduced-motion-20261209` from `main` at `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`.
- Uploaded the reviewed 12-file set to the existing repository `QuoteCraftStudio/QuoteCraftStudio.github.io`. All 12 branch files were fetched back and compared against the local project contents; all 12 matched.
- GitHub comparison: branch is **12 commits ahead, 0 behind** `main`; comparison reports exactly 12 changed files. The Contents API created sequential file commits; the final file-upload commit was `fef953550681a151a6ba48d985e0c42f9e7476d3`.
- GitHub Actions workflow **Idea Hub checks**, run **#292**, completed with conclusion **success** for the branch push.
- No pull request was opened, no commit was merged into `main`, and no production Pages/Worker deployment was performed. The main branch remains at the recorded baseline commit.
- Next release decision is separate: wait for owner instruction before opening a PR, merging, or deploying.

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
