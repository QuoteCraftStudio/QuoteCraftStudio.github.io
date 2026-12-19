# Changelog

## Unreleased — 2026-12-09
- Synchronized the Idea Hub policy generator with the published October 17, 2026 Terms, Privacy Policy, Community Guidelines, Reporting & Safety page, current page template, and existing sitemap dates.
- Added a read-only `node tools/policies.mjs --check` mode and regression coverage to prevent stale policy generation from overwriting current published wording.
- Added `prefers-reduced-motion: reduce` support to the mobile PWA, including disabling the loading spinner and minimizing animation, transition, and scrolling motion.
- Improved Idea Hub Mobile text contrast to WCAG AA, aligned the brand and Donate accessible names with visible labels, and improved dark-theme pagination contrast without changing the layout.
- Added the existing QCS logo as the Idea Hub landing-page favicon to eliminate the missing favicon request.
- Added regression tests for mobile contrast/accessibility names and the landing-page favicon; full suite now passes 57/57.
- Completed live and local four-category Lighthouse 13.8 audits; detailed scores, expected AdSense/noindex exceptions, preview-only limitations, and manual keyboard/reduced-motion checks are recorded in `QUALITY-AUDIT-2026-12-09.md`. Local changes are not yet published.

- **2026-12-09:** Uploaded the reviewed 12-file Idea Hub accessibility and quality update to `feature/idea-hub-policy-generator-reduced-motion-20261209`. All 12 remote files verified against local source; GitHub Actions run #292 passed. Main and production remain untouched.

## R36 — 2026-12-18
- Added four public QCS field guides with examples and printable checklists.
- Linked each topic to a filtered discussion feed and corrected the outdated landing page copy and guidelines link.
- Preloaded forum dependencies and prioritised the emblem. Updated sitemap generation and added navigation coverage.

## R37 — 2026-12-19
- Matched the QCS homepage typography, off-white page, text navigation and two-column introduction across Idea Hub.
- Added a Latin subset of Inter Variable from rsms/inter (docs/font-files/InterVariable.woff2) with its SIL OFL licence. Used the QCS-hosted homepage photograph and existing local emblem.
- Updated guide, policy, discussion and mobile presentation, policy templates, sitemap dates, mobile theme colour, shell cache version and layout regression tests.
