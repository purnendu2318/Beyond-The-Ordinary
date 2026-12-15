import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const live = process.argv.includes('--live');
const base = 'https://purnendu2318.github.io/Beyond-The-Ordinary/';
const html = readFileSync('index.html','utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,'Duplicate IDs');
const paths = new Set(['','docs/social-preview.jpg']);
for(const [,ref] of html.matchAll(/\s(?:src|href)="([^"]+)"/g)){
  if(ref.startsWith('#')) {if(ref.length>1) assert(ids.includes(ref.slice(1)),ref);}
  else if(!ref.includes(':')) paths.add(ref);
}
for(const path of paths) if(path) assert(existsSync(path),path);
for(const dialog of html.match(/<dialog\b[^>]*>/g)||[]) assert(dialog.includes('aria-label'),dialog);
for(const img of html.match(/<img\b[^>]*>/g)||[]) assert(img.includes('alt='),img);
assert(html.includes('property="og:image"'));
if(live) await Promise.all([...paths].map(async path=>{
  const response=await fetch(base+path,{signal:AbortSignal.timeout(20000)});
  assert(response.ok,path+' returned '+response.status);
  if(!path) assert((await response.text()).includes('property="og:image"'),'Missing social metadata');
}));
console.log('Passed',paths.size,'paths',live?'including deployment':'locally');
