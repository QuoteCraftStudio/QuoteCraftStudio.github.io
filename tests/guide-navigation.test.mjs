import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=file=>readFileSync(file,'utf8');
const topics={ideas:'test-an-idea',projects:'drawer-divider',technology:'check-a-pdf',questions:'report-a-problem'};
test('each guide has a canonical URL, sitemap entry, checklist and matching topic',()=>{
  const home=read('index.html'), map=read('sitemap.xml');
  for(const [topic,name] of Object.entries(topics)){
    const path='/idea-hub/'+name+'.html', guide=read(path.slice(1));
    assert.ok(home.includes('href="'+path+'"'));
    assert.ok(home.includes('/idea-hub/?topic='+topic));
    assert.ok(guide.includes('./?topic='+topic));
    assert.ok(guide.includes('rel="canonical" href="https://quotecraftstudio.github.io'+path+'"'));
    assert.ok(map.includes(path+'</loc>'));
    assert.equal(guide.match(/type="checkbox"/g)?.length,3);
    assert.doesNotMatch(guide,/<form|<script/);
  }
});
test('topic links select the intended feed and reject unknown keys',async t=>{
  const elements=new Map();
  const make=()=>({children:[],value:'',append(...nodes){this.children.push(...nodes)},replaceChildren(...nodes){this.children=nodes},addEventListener(k,f){this[k]=f},setAttribute(k,v){this[k]=v}});
  const get=k=>{if(!elements.has(k))elements.set(k,make());return elements.get(k)};
  const calls=[];
  let current;
  const mocked={document:{querySelector:get,createElement:make},location:{pathname:'/idea-hub/',hash:''},history:{replaceState(a,b,url){current=url}},fetch:async url=>{
    calls.push(new URL(url));
    return {ok:true,json:async()=>({status:'ok',discussions:[],hasMore:false})};
  }};
  for(const [k,v] of Object.entries(mocked)){
    const old=Object.getOwnPropertyDescriptor(globalThis,k);
    Object.defineProperty(globalThis,k,{value:v,configurable:true});
    t.after(()=>{if(old)Object.defineProperty(globalThis,k,old);else delete globalThis[k]});
  }
  for(const topic of [...Object.keys(topics),'constructor','unknown','']){
    elements.clear();
    mocked.location.search='?topic='+topic;
    await import('../idea-hub/app.js?test='+topic);
    await new Promise(resolve=>setImmediate(resolve));
    const expected=Object.hasOwn(topics,topic)?topic:'';
    assert.equal(calls.at(-1).searchParams.get('category'),expected);
    assert.equal(current,'/idea-hub/'+(expected?'?topic='+expected:''));
    assert.equal(get('#categories').children.filter(el=>el['aria-pressed']==='true').length,1);
    await get('#categories').children[0].click();
    assert.equal(current,'/idea-hub/');
  }
});
