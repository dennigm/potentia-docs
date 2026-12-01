import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('docs');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.name.startsWith('.')?[]:x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
const pages=walk(root).filter(f=>f.endsWith('.md'));
let errors=[]; let checked=0;
for(const file of pages){
  const text=fs.readFileSync(file,'utf8');
  const refs=[...text.matchAll(/\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)].map(x=>x[1]);
  refs.push(...[...text.matchAll(/href="([^"]+)"/g)].map(x=>x[1]));
  for(const ref of refs){
    if(/^(?:https?:|mailto:|#)/.test(ref))continue;
    const clean=decodeURIComponent(ref.split('#')[0]);
    const target=clean.startsWith('/')?path.join(root,clean):path.resolve(path.dirname(file),clean);
    const candidates=[target,target+'.md',path.join(target,'index.md')];
    if(!candidates.some(p=>fs.existsSync(p)&&fs.statSync(p).isFile()))errors.push(path.relative(root,file)+': '+ref);
    checked++;
  }
}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`Checked ${checked} internal links across ${pages.length} Markdown pages.`);
