import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const read=path=>readFileSync(path,'utf8');
const html=read('idea-hub/mobile/index.html');
const app=read('idea-hub/mobile/mobile.js');
const style=read('idea-hub/mobile/mobile.css');
const theme=read('idea-hub/mobile/idea-hub-mobile-theme.css');
const manifest=JSON.parse(read('idea-hub/mobile/manifest.webmanifest'));

test('mobile app is compact, responsive and works on the actual forum origin',()=>{
 assert.match(html,/id="category"/);
 assert.match(html,/id="feed"/);
 assert.match(html,/id="nav-post"/);
 assert.match(html,/id="fullscreen-toggle"/);
 assert.match(html,/id="layout-toggle"/);
 assert.match(html,/class="donate-tiny"/);
 assert.match(html,/https:\/\/www\.paypal\.com\/ncp\/payment\/W82M2TVHZ4KUY/);
 assert.match(html,/href="\.\/readme\.html"/);
 assert.match(html,/href="\.\.\/privacy\.html"/);
 assert.match(read('idea-hub/mobile/readme.html'),/Privacy Policy/);
 assert.match(style,/max-width:500px/);
 assert.match(style,/\.app-shell\.wide/);
 assert.match(html,/https:\/\/idea-hub-github\.quotecraft300\.workers\.dev/);
});
test('all local mobile files exist and parse',()=>{
 for(const path of ['idea-hub/mobile/mobile.js','idea-hub/mobile/sw.js','idea-hub/session-agreement.js'])
  execFileSync(process.execPath,['--check',path],{stdio:'pipe'});
 for(const p of ['idea-hub/mobile/mobile.css','idea-hub/mobile/manifest.webmanifest','idea-hub/mobile/icon.svg'])assert.ok(read(p).length>100);
 assert.equal(manifest.display,'standalone');
 assert.equal(manifest.start_url,'./');
});
test('mobile app shares the current Idea Hub backend and protects sessions',()=>{
 assert.match(app,/import \{API\} from '\.\.\/config\.js'/);
 assert.match(app,/withSessionAgreement/);
 assert.match(app,/auth\.proof/);
 assert.match(app,/X-Idea-Hub-Agreement/);
 assert.match(app,/credentials:'omit'/);
 for(const name of ['localStorage','sessionStorage','innerHTML','outerHTML','eval('])assert.ok(!app.includes(name),name);
 assert.match(app,/composeDiscussion/);
 assert.match(app,/composeReply/);
 assert.match(app,/loadThread/);
 assert.match(app,/reportDialog/);
 assert.match(app,/loadFeed/);
});
test('service worker only caches static GET files inside mobile scope',()=>{
 const sw=read('idea-hub/mobile/sw.js');
 assert.match(sw,/e\.request\.method!=='GET'/);
 assert.match(sw,/u\.origin!==self\.location\.origin/);
 assert.match(sw,/u\.pathname\.startsWith\(/);
 assert.doesNotMatch(sw,/api\/discussions|api\/auth|firebase/i);
});
test('mobile PWA respects reduced-motion accessibility preferences',()=>{
 assert.match(html,/class="spinner"/);
 assert.match(style,/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
 assert.match(style,/animation-duration:\s*0\.01ms\s*!important/);
 assert.match(style,/animation-iteration-count:\s*1\s*!important/);
 assert.match(style,/transition-duration:\s*0\.01ms\s*!important/);
 assert.match(style,/scroll-behavior:\s*auto\s*!important/);
 assert.match(style,/\.spinner\s*\{\s*animation:\s*none\s*!important;\s*\}/);
});
function relativeLuminance(hex){
 const channels=hex.match(/[a-f0-9]{2}/gi).map(value=>parseInt(value,16)/255);
 const linear=channels.map(value=>value<=0.04045?value/12.92:((value+0.055)/1.055)**2.4);
 return 0.2126*linear[0]+0.7152*linear[1]+0.0722*linear[2];
}
function contrastRatio(foreground,background){
 const [lighter,darker]=[relativeLuminance(foreground),relativeLuminance(background)].sort((a,b)=>b-a);
 return (lighter+0.05)/(darker+0.05);
}

test('mobile PWA accessible names include their visible link labels',()=>{
 assert.match(html,/<a class="brand" href="\.\.\/">/);
 assert.doesNotMatch(html,/<a class="brand"[^>]*aria-label=/);
 assert.match(html,/aria-label="Donate — optional support for QuoteCraft Studio through PayPal"/);
});

test('mobile PWA light-theme text colours meet WCAG AA contrast',()=>{
 const rules=[
  [/\.eyebrow\.muted\{color:(#[a-f0-9]{6})\}/i,'#f7f9f6'],
  [/\.small-pill\{[^}]*color:(#[a-f0-9]{6})/i,'#e2efe5'],
  [/\.filter-label\{[^}]*color:(#[a-f0-9]{6})/i,'#ffffff'],
  [/\.date\{[^}]*color:(#[a-f0-9]{6})/i,'#ffffff'],
  [/\.item-bottom\{[^}]*color:(#[a-f0-9]{6})/i,'#ffffff'],
  [/\.loading,\.empty\{color:(#[a-f0-9]{6})/i,'#ffffff'],
  [/\.pagination\{[^}]*color:(#[a-f0-9]{6})/i,'#f7f9f6'],
  [/\.bottom-note\{[^}]*color:(#[a-f0-9]{6})/i,'#f7f9f6'],
  [/\.bottom-note a\{[^}]*color:(#[a-f0-9]{6})/i,'#f7f9f6'],
  [/\.donate-note\{[^}]*color:(#[a-f0-9]{6})/i,'#f7f9f6'],
  [/\.nav-btn\{[^}]*color:(#[a-f0-9]{6})/i,'#ffffff']
 ];
 for(const [pattern,background] of rules){
  const match=style.match(pattern);
  assert.ok(match,'Expected light-theme colour rule: '+pattern);
  assert.ok(contrastRatio(match[1],background)>=4.5,match[1]+' on '+background+' must meet 4.5:1');
 }
 assert.match(theme,/:root\[data-effective-theme="dark"\] \.pagination\{color:#c2d1e3\}/);
});
