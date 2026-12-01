import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(process.argv[2]||'docs/.vitepress/dist');
const base=process.argv[3]||'/';
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
const pages=walk(root).filter(f=>f.endsWith('.html'));
const problems=new Set();let checked=0;
for(const page of pages){
  const text=fs.readFileSync(page,'utf8');
  const url=new URL(base+path.relative(root,page).replaceAll('\\','/'),'https://preview.test');
  for(const match of text.matchAll(/(?:href|src)="([^"<>]+)"/g)){
    const ref=match[1].replaceAll('&amp;','&');
    if(/^(?:mailto:|data:|javascript:)/.test(ref))continue;
    const resolved=new URL(ref,url);
    if(resolved.origin!==url.origin)continue;
    if(!resolved.pathname.startsWith(base)){problems.add(`Outside base: ${ref}`);continue;}
    const target=path.resolve(root,decodeURIComponent(resolved.pathname.slice(base.length)));
    const file=[target,target+'.html',path.join(target,'index.html')].find(x=>fs.existsSync(x)&&fs.statSync(x).isFile());
    if(!file){problems.add(`Missing: ${path.relative(root,page)} -> ${ref}`);continue;}
    if(resolved.hash&&file.endsWith('.html')){
      const anchor=decodeURIComponent(resolved.hash.slice(1));
      if(!fs.readFileSync(file,'utf8').includes(`id="${anchor}"`))problems.add(`Missing anchor: ${path.relative(root,page)} -> ${ref}`);
    }
    checked++;
  }
}
if(problems.size){console.error([...problems].join('\n'));process.exit(1);}
console.log(`Verified ${checked} rendered links/assets and fragments across ${pages.length} HTML pages with base ${base}.`);
