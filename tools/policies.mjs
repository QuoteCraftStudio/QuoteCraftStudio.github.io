import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const csp = "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; style-src 'self'; object-src 'none'; base-uri 'self'";

// Keep this source synchronized with the published October 17, 2026 policies.
// The --check mode verifies every generated page and the sitemap without writing.
const pages = {
  terms: {
    title: 'Terms of Use',
    lastmod: '2026-12-19',
    content: `<h1>Terms of Use</h1><p>Effective October 17, 2026. Idea Hub is a community service operated by QuoteCraft Studio. When creating an account or signing in, you are asked to read and accept these Terms and the Community Guidelines once for that signed-in session. You do not need to repeat the checkbox for each discussion or comment.</p><h2>Your account</h2><p>You must be at least 18 to register. Use an email address you control, verify it, and protect your password. Do not impersonate others or share your account. Display names are public and are not verified identities. Browsing does not require an account.</p><h2>What you share</h2><p>Post only content you are entitled to share. You retain ownership of your content and give QuoteCraft Studio permission to store, display, format, and moderate it to operate Idea Hub. This permission does not transfer ownership or grant other members rights to commercialize your work.</p><p>This is a public discussion space, not a confidential invention submission service. Public disclosure may affect your intellectual property interests. Do not post trade secrets, private information, or material you need to keep confidential.</p><h2>Moderation and removal</h2><p>Posts, comments, and edits cleared by safety screening can appear publicly right away. Content flagged by the automated screen remains private for moderator review. An administrator may explicitly override a mistaken safety flag after reviewing it. We may remove content, lock discussions, or suspend accounts for abuse, spam, illegal activity, or violations of the guidelines. You can edit or delete your own content through My content. Removal hides it from public view, but records may remain as described in the Privacy Policy.</p><h2>Use your judgment</h2><p>Members are responsible for their contributions. Information may be incomplete or inaccurate. Community posts are not professional advice. Check safety instructions and qualified sources before attempting projects. We do not promise uninterrupted service or a response within a particular time. Nothing here removes rights that applicable law gives you.</p><h2>Changes and contact</h2><p>Changes will be dated on these pages. The submission form asks you to accept the current version. Use Account support on Idea Hub for questions, appeals, privacy requests, or account deletion requests. If you cannot sign in, use password reset or the fallback route on the safety page. You may also email <a href="mailto:support@quotecraftstudio.ca">support@quotecraftstudio.ca</a>.</p>`
  },
  privacy: {
    title: 'Privacy Policy',
    lastmod: '2026-12-19',
    content: `<h1>Privacy Policy</h1><p>Effective October 17, 2026. This policy applies to Idea Hub at quotecraftstudio.github.io/idea-hub/. QuoteCraft Studio operates the community.</p><h2>What is public</h2><p>Your display name, bio, profile join date, approved discussions and replies, and content timestamps are public. Anyone may read, copy, or share public content. Search engines may discover it. Avoid real names or personal details you do not want published.</p><h2>What we collect and why</h2><p>Firebase Authentication handles your email address, password authentication, verification, and password reset. Your sign-in details pass over HTTPS through our Cloudflare Worker to Firebase. We do not store your password in the discussion database.</p><p>The community database stores your authentication identifier, a separate public profile identifier, display name, bio, posts, replies, timestamps, policy version associated with contributions, moderation role, and suspension state. These support accounts, ownership checks, discussions, and moderation. The agreement is accepted at registration and on each sign-in rather than on every post or comment. The service returns a short-lived, cryptographically signed proof of that acceptance tied to your signed-in session. The proof is kept in your browser tab's memory, not persistent browser storage; discussions and replies still record their associated agreement version.</p><p>Private reports and account support requests are visible to moderators. Do not include passwords or sensitive personal information. Moderation actions and the acting account identifier are recorded for accountability. Administrators can use the Firebase dashboard to manage authentication accounts.</p><h2>Providers and technical information</h2><p>GitHub Pages hosts public site files. Cloudflare hosts the API and D1 database. Google Firebase provides authentication and transactional email. These providers process connection information, including IP addresses, under their own policies, and may process data outside your country. Our application uses a secret-based hash of your IP address and account identifier for short-lived rate limits; it does not store raw IP addresses in its database.</p><p>Authentication tokens stay in this tab's memory and are cleared when you reload or sign out. The Idea Hub application at /idea-hub/ does not currently load AdSense ad code or display advertisements. The public landing page at https://quotecraftstudio.github.io/ includes Google AdSense code for site verification and advertising setup. If advertising is enabled on any page, Google and other third-party vendors may use cookies, web beacons, IP addresses, or similar identifiers to deliver, measure, and personalize ads. Third-party vendors, including Google, may use cookies to serve ads based on a user's prior visits to this website or other websites. You can manage personalized advertising through Google Ads Settings at https://adssettings.google.com/ and opt out of some third-party vendors' use of cookies for personalized advertising at https://www.aboutads.info/choices/. Learn how Google uses data on partner sites at https://policies.google.com/technologies/partner-sites, review Google's privacy policy at https://policies.google.com/privacy, and see information about Google's ad technology partners at https://support.google.com/adsense/answer/9012903. We use Cloudflare Web Analytics to measure aggregate page views and visits without tracking individual visitors. Cloudflare may collect website performance and usage information for this purpose; see its privacy policy. We do not use analytics to identify members or read their discussions. Providers may also use their own operational and security systems.</p><h2>Automated screening</h2><p>Cloudflare Workers AI screens submitted display names, biographies, discussion titles, messages, and edits for prohibited content. Only that submitted public text is sent for screening; our application does not include account emails, passwords, authentication tokens, or private reports in AI requests. Avoid including private information in public text. Automated decisions can be mistaken; use Account support to request review. Posts, comments, and edits cleared by automated screening become public without advance human approval. Flagged submissions are kept private for moderator review. Automated screening is imperfect; report content that should be removed.</p><h2>Retention and control</h2><p>Profiles and contributions remain while the account and community need them. Deleting a post removes its message text from the active database and public view; titles, attribution, status, timestamps, and related records may remain. Copies in provider backups, caches, or copies held by other people may persist. Rate-limit records expire by hour and are cleaned up daily when the maintenance schedule is enabled.</p><p>Reports, moderation records, and account information may remain until reviewed for removal, including where needed to investigate abuse or meet legal obligations. Use Account support to request access, correction, account deletion, or removal of identifying information. Requests require identity verification. Do not submit new content if you do not want it processed as described.</p><h2>Privacy questions</h2><p>Use Account support after signing in. Suspended accounts can still submit support requests. If sign-in fails, use the fallback route on the safety page and ask for a private contact method without including personal data publicly. This is a community for adults; we do not knowingly seek registrations from children.</p><p>Provider policies: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>, <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a>, and <a href="https://policies.google.com/privacy">Google</a>.</p>`
  },
  guidelines: {
    title: 'Community Guidelines',
    lastmod: '2026-12-19',
    content: `<h1>Community Guidelines</h1><p>Effective October 17, 2026. Help make Idea Hub a useful place to learn and build together.</p><h2>Choose a space</h2><ul><li><strong>Ideas &amp; Inventions:</strong> useful concepts, improvements, and thoughtful feedback.</li><li><strong>Projects &amp; DIY:</strong> making, repairing, experimenting, and sharing progress.</li><li><strong>Technology &amp; Apps:</strong> software, devices, digital tools, and practical techniques.</li><li><strong>Questions &amp; Help:</strong> clear questions and patient, helpful answers.</li></ul><h2>Make your contribution useful</h2><p>Give your discussion a descriptive title, enough context, and a specific question or idea. Credit sources and distinguish facts from opinions. Explain risks when sharing projects. Disagree with ideas respectfully and welcome beginners.</p><h2>What is not allowed</h2><p>No profanity, personal insults, bullying, harassment, threats, hate, sexual exploitation, illegal content, impersonation, scams, spam, malicious code, or attempts to bypass account or moderation controls. Do not publish other people's personal information, private messages, copyrighted content without permission, or confidential ideas.</p><h2>Automated screening</h2><p>Submitted public text, including profiles and edits, is screened using Cloudflare Workers AI and basic language/spam rules. Submissions flagged as potentially prohibited stay private for moderator review. Clearly unsuitable content must not be shared. If screening is unavailable or inconclusive, changes are not saved; try again later or contact Account support. No account is automatically suspended by AI. Screening is imperfect and does not replace human judgment.</p><h2>Agreement on sign-in</h2><p>Read and accept the Terms and Community Guidelines once when registering or signing in. You will not need to tick the agreement checkbox for each discussion, comment, or edit during that signed-in session.</p><h2>Moderation</h2><p>Safe posts, comments, and edits appear once screening clears them. Flagged content stays private until reviewed; moderators can remove it, and an administrator can explicitly approve a false positive. Moderators may approve or remove content, lock or pin discussions, and review reports. Administrators can suspend accounts and appoint moderators. Approval does not mean the content is endorsed or verified.</p><h2>Help us improve the community</h2><p>Use Report on a discussion or reply when something violates these rules. Use Account support for an appeal or privacy concern. Do not retaliate or repeat harmful content in another public post.</p>`
  },
  safety: {
    title: 'Reporting & Safety',
    lastmod: '2026-12-19',
    content: `<h1>Reporting & Safety</h1><p>Idea Hub is moderated, but it is not monitored continuously and cannot guarantee a response time.</p><h2>Report a discussion or reply</h2><p>Sign in with a verified email address, open the discussion, and select Report or Report reply. Explain the issue without repeating unnecessary personal information. Your report goes to the private moderator queue. Moderators can remove the content and administrators can suspend accounts.</p><h2>Account support, privacy, and appeals</h2><p>Choose Account support in the footer to request account deletion, correction of information, assistance, or an appeal. Suspended members can use this form. If you cannot sign in, try Forgot password first. You may also email <a href="mailto:support@quotecraftstudio.ca">support@quotecraftstudio.ca</a> for assistance.</p><p>Fallback: open an issue in the <a href="https://github.com/QuoteCraftStudio/QuoteCraftStudio.github.io/issues">Idea Hub repository</a> asking for a private contact method. GitHub issues are public: do not include your email, password, identifiers, private information, or details of a sensitive report. A GitHub account is required for that fallback.</p><h2>Immediate danger</h2><p>Contact local emergency services if someone is in immediate danger. Do not rely on this community or its reporting form for emergency help.</p><h2>Protect yourself</h2><p>Never share passwords, authentication links, account recovery codes, precise location, financial details, or other sensitive information. Display names are not proof of identity. Be cautious of requests for money and off-site links. Verify instructions before starting electrical, mechanical, chemical, or other potentially dangerous projects.</p><h2>Security concerns</h2><p>Do not post exploit details or credentials publicly. Use Account support to request a private security contact, or the public fallback only to request that contact. Describe the affected page without including secrets.</p>`
  }
};

const policyLinks = Object.entries(pages)
  .map(([slug, page]) => `<a href="./${slug}.html">${page.title}</a>`)
  .join('');
const footer = `<footer><nav aria-label="Policies">${policyLinks}<a href="https://www.paypal.com/ncp/payment/W82M2TVHZ4KUY" rel="noopener noreferrer">Donate</a><a href="https://quotecraftstudio.ca/contact.html">Support</a></nav><p>© 2026 QCS</p></footer><!-- Aggregate, cookie-free Cloudflare Web Analytics -->
<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"6d8d6cce56524bafa3096c35221ce2cf"}'></script>
</body></html>
`;

function renderPage(slug, page) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${page.title} | Idea Hub</title><meta name="description" content="${page.title} for the QuoteCraft Studio Idea Hub community."><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="${csp}"><link rel="canonical" href="https://quotecraftstudio.github.io/idea-hub/${slug}.html"><link rel="stylesheet" href="./app.css">
<link rel="stylesheet" href="./idea-hub-v2.css"><link rel="preload" href="./inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="./qcs.css?v=37.1"><link rel="icon" href="./qcs-logo.webp"><script src="./idea-hub-theme.js?v=37.1" defer></script></head><body><header class="top"><a class="brand" href="https://quotecraftstudio.ca/" aria-label="QCS home"><img src="./qcs-logo.webp" alt="QCS" width="36" height="36"></a><nav aria-label="Main"><a href="../">Idea Hub</a><a href="../#guides">Guides</a><a href="./">Discussions</a></nav></header><main class="policy">${page.content}</main>${footer}`;
}

const sitemapEntries = [
  {path: '/', lastmod: '2026-12-19'},
  {path: '/idea-hub/', lastmod: '2026-12-19'},
  {path: '/idea-hub/test-an-idea.html', lastmod: '2026-12-19'},
  {path: '/idea-hub/drawer-divider.html', lastmod: '2026-12-19'},
  {path: '/idea-hub/check-a-pdf.html', lastmod: '2026-12-19'},
  {path: '/idea-hub/report-a-problem.html', lastmod: '2026-12-19'},

  ...Object.entries(pages).map(([slug, page]) => ({path: `/idea-hub/${slug}.html`, lastmod: page.lastmod}))
];
function renderSitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(({path, lastmod}) => `<url><loc>https://quotecraftstudio.github.io${path}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
}

const generated = new Map([
  ...Object.entries(pages).map(([slug, page]) => [`idea-hub/${slug}.html`, renderPage(slug, page)]),
  ['sitemap.xml', renderSitemap()]
]);

if (process.argv.includes('--check')) {
  const mismatches = [];
  for (const [relativePath, expected] of generated) {
    let actual;
    try {
      actual = readFileSync(resolve(root, relativePath), 'utf8');
    } catch {
      mismatches.push(`${relativePath} (missing)`);
      continue;
    }
    if (actual !== expected) {
      let index = 0;
      while (index < actual.length && index < expected.length && actual[index] === expected[index]) index++;
      mismatches.push(`${relativePath} (first difference at character ${index})`);
    }
  }
  if (mismatches.length) {
    console.error(`Policy generator is out of sync: ${mismatches.join(', ')}. Run node tools/policies.mjs to regenerate these files.`);
    process.exitCode = 1;
  } else {
    console.log('Policy generator check passed: four policy pages and the sitemap match the current published content.');
  }
} else {
  for (const [relativePath, content] of generated) {
    writeFileSync(resolve(root, relativePath), content, 'utf8');
    console.log(`Generated ${relativePath}`);
  }
}