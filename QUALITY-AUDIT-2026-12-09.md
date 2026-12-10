# QCS Idea Hub quality audit — 2026-12-09

**Status: Local audit complete; production release not deployed.** The QCS quality reference was read and applied. The main forum meets the four-category target on the live site. Mobile PWA accessibility corrections pass locally. Two exceptions are intentional or external: the PWA's noindex directive and Google's AdSense test cookie.

## Scope, source and environment

- Standard: `C:\QCS Development\QCS-WEBSITE-QUALITY-STANDARD.md`.
- Project: QCS Idea Hub, landing page, main forum and mobile PWA.
- Live URLs: https://quotecraftstudio.github.io/ ; https://quotecraftstudio.github.io/idea-hub/ ; https://quotecraftstudio.github.io/idea-hub/mobile/.
- Local source: `C:\Quotecraft Production\Idea Hub GitHub Pages\QuoteCraftStudio.github.io-main`.
- Repository: https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io.
- Remote baseline: `main` at `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`. The local ZIP base was `a8542520d73c531545cf973192abc873f47d44e0`; main had advanced 9 commits and was 0 commits behind. The local source was reconciled with the five changed remote paths before editing.
- Lighthouse 13.8.0 installed only under `$env:LOCALAPPDATA\QCS\tools\lighthouse`. No global npm prefix, user npm config, project `package.json`, Node, Chrome, connector or tunnel was changed.
- Runtime: Node v26.13.0; npm 11.20.0; Chrome 158.0.8127.108.
- Raw Lighthouse HTML/JSON reports: `$env:LOCALAPPDATA\QCS\tools\lighthouse\reports\2026-12-09`.

## Live production Lighthouse baseline

Scores are Performance / Accessibility / Best Practices / SEO.

| Page | Device | Scores |
|---|---|---:|
| Idea Hub landing page | Mobile | **100 / 100 / 73 / 100** |
| Idea Hub landing page | Desktop | **100 / 100 / 73 / 100** |
| Main Idea Hub forum | Mobile | **100 / 100 / 100 / 100** |
| Main Idea Hub forum | Desktop | **97 / 100 / 100 / 100** |
| Mobile PWA | Mobile | **98 / 96 / 100 / 63** |
| Mobile PWA | Desktop | **100 / 96 / 100 / 63** |

### Live findings and decisions

1. **Mobile PWA contrast and accessible names — corrected locally.** Lighthouse found small muted labels, dates, metadata, footer text and navigation labels below WCAG AA contrast, plus two visible-label/accessibility-name mismatches on the brand and Donate links.
2. **Mobile PWA SEO 63 — intentional.** The page contains `<meta name="robots" content="noindex,follow">`. The mobile PWA is a second interface to the same forum, so it remains excluded from indexing to avoid a duplicate forum page. Do not remove this directive simply to increase the score.
3. **Landing-page Best Practices 73 — external AdSense issue plus missing icon.** Lighthouse found Google's `test_cookie` from `googleads.g.doubleclick.net`, which also appears in Chrome's Issues panel, and a missing `/favicon.ico` request. AdSense is intentionally installed for monetization and was not removed or changed. A link to the existing QCS WebP logo was added locally; the live page has not yet been updated, so its post-release score is not claimed.
4. **Main forum desktop CLS 0.104.** Performance remained 97, above the 90 target. No layout-height workaround was introduced because it could alter the approved design. Revisit only if a dedicated performance trace confirms a material user-facing problem.

## Local candidate Lighthouse results

The local preview used `IDEA_HUB_MOCK=1`, synthetic fixture data, and a server bound only to `127.0.0.1:4173`. It did not use member accounts or write production data.

| Page | Device | Scores |
|---|---|---:|
| Idea Hub landing page | Mobile | **100 / 100 / 73 / 100** |
| Idea Hub landing page | Desktop | **100 / 100 / 73 / 100** |
| Main Idea Hub forum | Mobile | **99 / 100 / 96 / 100** |
| Main Idea Hub forum | Desktop | **99 / 100 / 96 / 100** |
| Mobile PWA | Mobile | **100 / 100 / 96 / 63** |
| Mobile PWA | Desktop | **100 / 100 / 96 / 63** |

The local-preview Best Practices differences are test-harness effects, not production regressions: the preview origin is localhost, so the Cloudflare RUM beacon reports a CORS origin mismatch; and the local preview server deliberately sends `Cache-Control: no-store`, which disables back/forward cache. Live main forum and mobile PWA Best Practices both scored 100. The local landing page also loads the real AdSense script, so the expected third-party test cookie remains visible. These external integrations and production settings were not altered.

The local mobile PWA now scores **100 Accessibility** in both device modes, confirming the contrast and accessible-name fixes in the candidate source. Its SEO score remains 63 for the intentional noindex directive.

## Local corrections

- `index.html`: added `/idea-hub/qcs-logo.webp` as the landing-page favicon. The existing image is served as `image/webp` on the live site.
- `idea-hub/mobile/index.html`: removed the brand link's mismatched `aria-label` so its visible text supplies the accessible name; updated Donate's accessible name to include the visible word “Donate”.
- `idea-hub/mobile/mobile.css`: darkened light-theme muted labels, dates, item metadata, loading text, pagination, footer, donation note and bottom navigation so the audited text meets at least 4.5:1 contrast.
- `idea-hub/mobile/idea-hub-mobile-theme.css`: improved dark-theme pagination text contrast.
- `tests/mobile.test.mjs`: added regression checks for visible link names and WCAG AA color-contrast thresholds.
- `tests/static.test.mjs`: added a regression check for the existing QCS favicon.
- The earlier policy-generator `--check` mode and reduced-motion implementation remain in place. Published policy HTML and sitemap were not rewritten. The visual layout and navigation were preserved.

## Verification

| Check | Status | Evidence |
|---|---|---|
| JavaScript syntax | **Passed** | `node --check` on changed JS/test files. |
| Policy generator | **Passed** | `node tools/policies.mjs --check`; four policy pages and sitemap match published content. |
| Full regression suite | **Passed** | `node --test tests/*.test.mjs`: **57 passed, 0 failed**. |
| Lighthouse four-category audit | **Passed with documented exceptions** | Six live baseline runs and six local candidate runs completed; all four categories recorded. |
| Keyboard-only focus | **Passed** | Tab sequence reached skip link, brand, layout/fullscreen controls, theme selector and New discussion. Each had a visible 3px focus outline. |
| Keyboard dialog workflow | **Passed** | Enter opened sign-in dialog and focused the email field; Escape closed it and restored focus to New discussion. No sign-in or write request was made. |
| Reduced motion | **Passed** | Emulated `prefers-reduced-motion: reduce`; media query matched and spinner computed to `animation-name:none`, `animation-duration:0s`. |
| Responsive layout | **Passed — prior checkpoint** | Existing 1440px, 768px and 390px checks had no horizontal overflow; not repeated during this pass. |
| Live routes and Worker | **Passed — prior checkpoint** | Landing page, forum, mobile PWA, policy pages, sitemap and robots.txt HTTP 200; Worker health 200; feed GET and configured-origin consent CORS preflight passed. |
| Real signed-in member workflow | **Not tested** | No production sign-in, profile, post, reply, report or moderation action was performed. |
| Production deployment | **Not performed** | No GitHub branch, commit, upload, merge, Pages deployment or Worker deployment. |

## Privacy, security and release boundary

- Local preview used synthetic test fixtures only; preview server and isolated headless Chrome/CDP process were stopped after testing.
- No production page, Worker, D1 database, authentication flow, secrets, user content, billing, account permissions, connectors, tunnels or deployment settings were changed.
- AdSense remains installed. Its third-party test cookie was not hidden by removing advertising.
- No software was installed globally. Lighthouse was isolated; project dependencies were unchanged.
- GitHub main remains `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`. Existing CI run #279 and Pages deployment run #81 succeeded on that commit.
- Proposed feature branch, not created: `feature/idea-hub-policy-generator-reduced-motion-20261209`.
- Proposed local change set: root `index.html`; mobile `index.html`, `mobile.css`, `idea-hub-mobile-theme.css`; `tools/policies.mjs`; `tests/static.test.mjs`; `tests/mobile.test.mjs`; `DEVELOPMENT.md`; `CHANGELOG.md`; `CODEX_PROGRESS.md`; `CODEX_RECOVERY.md`; this audit file. The two backend deployment notes are synchronized with main and unchanged relative to main.

## Next action and release gate

Obtain owner approval to create the proposed feature branch and upload the reviewed local change set to the existing repository. Verify the new commit and CI. Do not merge to main or deploy to production without separate approval.

**Overall:** the main forum meets the target. The local mobile PWA now passes Accessibility 100 and retains its deliberate noindex setting. The remaining landing-page Best Practices exception is tied to AdSense's third-party test cookie and local-preview conditions; AdSense has been preserved. Production must be re-audited after an authorized upload/deployment before claiming the fixes are live.

## Release update — 2026-12-09 (after owner authorization)

The earlier “proposed branch / awaiting approval” release gate above is superseded by this update.

- Owner authorized creation of the proposed feature branch and upload of the reviewed change set.
- Branch: `feature/idea-hub-policy-generator-reduced-motion-20261209`, created from `main` at `4bcfb623ed1e9476e1c1ec8398a4f7043da05d26`.
- All 12 reviewed files were uploaded to the existing repository `QuoteCraftStudio/QuoteCraftStudio.github.io`. Every file was fetched back from the branch and matched the local source content exactly.
- GitHub compare reports 12 commits ahead, 0 behind, and exactly 12 changed files. The contents API created sequential commits; final file-upload commit: `fef953550681a151a6ba48d985e0c42f9e7476d3`.
- GitHub Actions `Idea Hub checks` run **#292** completed successfully for the branch push.
- No pull request was opened, no merge to `main` occurred, and no production Pages or Worker deployment was performed. The main branch and live website remain untouched.
- Next step: await separate owner instruction before opening a pull request, merging, or deploying. Local and branch changes are available for review.
