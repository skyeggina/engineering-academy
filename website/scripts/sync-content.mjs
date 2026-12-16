import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siKubernetes, siDocker, siGithub } from 'simple-icons';
const web = fileURLToPath(new URL('../', import.meta.url));
const root = path.resolve(web, '..');
const docs = path.join(web, 'src/content/docs');
const assets = path.join(web, 'public/content-assets');
const base = '/engineering-academy/';
const repo = 'https://github.com/skyeggina/engineering-academy/blob/main/';
const roots = ['getting-started','courses','docs','projects','system-design','cheat-sheets'];
const files = [];
async function walk(dir) {
  for (const e of await fs.readdir(path.join(root,dir), {withFileTypes:true})) {
    const rel = path.posix.join(dir,e.name);
    if (e.name.startsWith('.') || ['node_modules','starter','solution','tests','src'].includes(e.name)) continue;
    if(e.isDirectory()) await walk(rel);
    else if(e.isFile() && /\.md$/i.test(e.name)) files.push(rel);
  }
}
for(const dir of roots) await walk(dir);
await fs.rm(docs,{recursive:true,force:true});
await fs.rm(assets,{recursive:true,force:true});
await fs.mkdir(docs,{recursive:true}); await fs.mkdir(assets,{recursive:true});
const slug = f => f.replace(/(?:^|\/)README\.md$/i,'/index.md').replace(/\.md$/i,'').replace(/\/index$/,'').replace(/^\//,'');
const routes = new Map(files.map(f=>[f,slug(f)]));
const titles = new Map();
const copied = new Set();
const links = [];
for(const f of files) {
  let text=await fs.readFile(path.join(root,f),'utf8');
  const fm=text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const meta=fm?.[1]||'';
  if(fm) text=text.slice(fm[0].length);
  const heading=text.match(/^# (.+)$/m);
  const title=(meta.match(/^title:\s*(.+)$/m)?.[1]||heading?.[1]||path.basename(f,'.md')).replace(/^["']|["']$/g,'');
  titles.set(f,title);
  const status=meta.match(/^status:\s*(.+)$/m)?.[1]?.trim();
  if(heading) text=text.replace(heading[0],'');
  // Preserve fenced code verbatim, including Markdown examples.
  const chunks=text.split(/(^ {0,3}(?:\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}(?:\x60{3,}|~{3,})[ \t]*$)/gm);
  for(let i=0;i<chunks.length;i+=2){
    const matches=[...chunks[i].matchAll(/(!?\[[^\]\n]*\]\()([^)\s]+)(\))/g)];
    let out=chunks[i];
    for(const m of matches.reverse()){
      const url=m[2]; if(/^(?:[a-z]+:|#|\/)/i.test(url)) continue;
      const [raw,hash]=url.split('#',2);
      let target; try {target=path.posix.normalize(path.posix.join(path.posix.dirname(f),decodeURIComponent(raw)));}catch{continue;}
      if(target.startsWith('../')) continue;
      let dest;
      if(target==='README.md') dest=base;
      else if(routes.has(target)) dest=base+routes.get(target)+'/';
      else if(routes.has(target+'/README.md')) dest=base+routes.get(target+'/README.md')+'/';
      else if(/\.(svg|gif|png|jpe?g|webp|drawio|yaml|yml|mp4)$/i.test(target)){
        try{
          const stat=await fs.stat(path.join(root,target));
          if(stat.isFile()){
            if(!copied.has(target)){const to=path.join(assets,target);await fs.mkdir(path.dirname(to),{recursive:true});await fs.copyFile(path.join(root,target),to);copied.add(target);}
            dest=base+'content-assets/'+target.split('/').map(encodeURIComponent).join('/');
          }
        }catch{}
      }
      if(!dest) dest=repo+target.split('/').map(encodeURIComponent).join('/');
      if(hash) dest+='#'+hash;
      out=out.slice(0,m.index)+m[1]+dest+m[3]+out.slice(m.index+m[0].length);
    }
    chunks[i]=out;
  }
  text=chunks.join('');
  const route=routes.get(f);
  const output=path.join(docs,route+'.md');
  await fs.mkdir(path.dirname(output),{recursive:true});
  await fs.writeFile(output,'---\ntitle: '+JSON.stringify(title)+'\n---\n\n'+(status==='planned'?'**Status: Planned curriculum — lessons and labs are being developed.**\n\n':'')+text.trim()+'\n');
}
const groups=[];
for(const dir of roots){
  if(dir==='courses'){
    const courses=files.filter(f=>/^courses\/[^/]+\/README\.md$/.test(f)).sort();
    groups.push({label:'Courses',collapsed:false,items:courses.map(f=>({label:titles.get(f),collapsed:true,items:files.filter(x=>x.startsWith(path.posix.dirname(f)+'/')).sort((a,b)=>a===f?-1:b===f?1:a.localeCompare(b)).map(x=>({label:x===f?'Overview':titles.get(x),slug:routes.get(x)}))}))});
  } else {
    const list=files.filter(f=>f.startsWith(dir+'/') && !f.includes('/diagrams/')).sort((a,b)=>a===dir+'/README.md'?-1:b===dir+'/README.md'?1:a.localeCompare(b));
    if(list.length)groups.push({label:({'getting-started':'Getting started',docs:'Existing lessons',projects:'Projects','system-design':'System design','cheat-sheets':'Cheat sheets'})[dir],collapsed:dir!=='getting-started',items:list.map(f=>({label:titles.get(f),slug:routes.get(f)}))});
  }
}
await fs.mkdir(path.join(web,'src/generated'),{recursive:true});
await fs.writeFile(path.join(web,'src/generated/sidebar.json'),JSON.stringify(groups,null,2));
await fs.writeFile(path.join(web,'src/generated/courses.json'),JSON.stringify(files.filter(f=>/^courses\/[^/]+\/README\.md$/.test(f)).sort().map(f=>({title:titles.get(f),slug:routes.get(f)})),null,2));
// Self-contained sample SVG. Technology logos retain their own trademark terms.
const icon=(i,x,y)=>'<g transform="translate('+x+' '+y+') scale(1.3)"><path fill="#'+i.hex+'" d="'+i.path+'"/></g>';
const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 180" role="img" aria-labelledby="title desc"><title id="title">Local container lab</title><desc id="desc">Source code from GitHub is built into containers and deployed to Kubernetes.</desc><style>text{font:600 16px system-ui;fill:#e2e8f0} .packet{animation:travel 4s linear infinite}@keyframes travel{from{transform:translateX(0)}to{transform:translateX(440px)}}@media(prefers-reduced-motion:reduce){.packet{animation:none}}</style><rect width="640" height="180" rx="12" fill="#101827"/><path d="M100 90H540" stroke="#8da2c0" stroke-width="2" stroke-dasharray="6 4"/>'+[[100,'GitHub',siGithub],[320,'Docker',siDocker],[540,'Kubernetes',siKubernetes]].map(([x,t,i])=>'<rect x="'+(x-75)+'" y="25" width="150" height="105" rx="9" fill="#1e293b" stroke="#64748b"/>'+icon(i,x-15,42)+'<text x="'+x+'" y="113" text-anchor="middle">'+t+'</text>').join('')+'<circle class="packet" cx="100" cy="148" r="5" fill="#60a5fa"/><path d="M100 148H540" stroke="#60a5fa" opacity=".35"/></svg>';
await fs.writeFile(path.join(assets,'local-lab.svg'),svg);
await fs.mkdir(path.join(assets,'roadmap'),{recursive:true});
await fs.copyFile(path.join(root,'assets/roadmap/engineering-roadmap.svg'),path.join(assets,'roadmap/engineering-roadmap.svg'));
console.log('Synced '+files.length+' pages and '+copied.size+' referenced assets.');
