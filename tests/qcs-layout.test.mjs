import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const pages=['index.html',...['index','privacy','terms','safety','guidelines','test-an-idea','check-a-pdf','drawer-divider','report-a-problem','mobile/index','mobile/readme'].map(p=>'idea-hub/'+p+'.html')];
test('public pages share the QCS typeface, emblem and text links',()=>{
  for(const path of pages){
    const html=read(path);
    for(const piece of ['qcs.css?v=37.1','inter-latin.woff2','qcs-logo.webp','>Donate</a>','>Support</a>']) assert.ok(html.includes(piece),path+' '+piece);
    assert.equal(html.match(/<h1\b/g)?.length,1,path);
  }
  const font=readFileSync('idea-hub/inter-latin.woff2');
  assert.equal(font.toString('ascii',0,4),'wOF2');
  assert.ok(font.length<100000);
  assert.match(read('idea-hub/Inter-LICENSE.txt'),/SIL OPEN FONT LICENSE/i);
});
test('layout keeps theme support, phone breakpoints and keyboard focus',()=>{
  const css=read('idea-hub/qcs.css');
  assert.equal(css.split('{').length,css.split('}').length);
  for(const token of ['#f4f2ee','Inter','[data-effective-theme="dark"]',':focus-visible','max-width:600px','max-width:900px'])assert.ok(css.includes(token));
  assert.match(read('index.html'),/owner-homepage-showcase.jpg/);
  assert.doesNotMatch(read('index.html'),/class="card"|class="emoji"/);
});
test('QCS light default respects saved preferences and preloads the visible photo',()=>{
  const theme=read('idea-hub/idea-hub-theme.js');
  assert.ok(theme.includes("let selected = 'light'") && theme.includes("if (VALUES.has(stored)) selected = stored"));
  assert.ok(read('idea-hub/qcs.css').includes('html:root body.phone{background:var(--paper)'));
  const home=read('index.html');
  const photo=home.match(/as="image" href="([^"]+)"/)[1];
  assert.ok(home.includes('<img src="'+photo+'"'));
});
