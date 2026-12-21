const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
let failures=0,refs=0,pages=0;
const fail=m=>{console.error('FALHA: '+m);failures++;};
for(const file of ['index.html',...fs.readdirSync('projetos').filter(p=>p.endsWith('.html')).map(p=>'projetos/'+p)]){
 const html=fs.readFileSync(file,'utf8');pages++;
 if(!html.includes('lang="pt-BR"'))fail(file+': idioma');
 if((html.match(/<h1\b/g)||[]).length!==1)fail(file+': h1');
 if(/\uFFFD|Lorem ipsum|href="#"|TODO/.test(html))fail(file+': conteúdo inválido');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);if(new Set(ids).size!==ids.length)fail(file+': IDs duplicados');
 for(const m of html.matchAll(/\b(src|href)="([^"]+)"/g)){
  const ref=m[2];if(/^(https?:|mailto:|data:)/.test(ref))continue;
  const [filePart,hash]=ref.split('#');const target=filePart?path.resolve(path.dirname(file),decodeURIComponent(filePart)):path.resolve(file);
  refs++;if(!fs.existsSync(target))fail(file+': '+ref);
  else if(hash&&path.extname(target)==='.html'&&!new RegExp('\\bid="'+hash.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"').test(fs.readFileSync(target,'utf8')))fail(file+': âncora '+ref);
 }
 for(const m of html.matchAll(/<img\b[^>]*>/g)){if(!/\balt=/.test(m[0])||!/\bwidth=/.test(m[0])||!/\bheight=/.test(m[0]))fail(file+': imagem sem atributos');}
 for(const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)){if(!/rel="[^"]*noopener/.test(m[0]))fail(file+': link externo inseguro');}
}
for(const f of ['assets/portfolio.js','scripts/build.cjs','scripts/serve.cjs']){try{cp.execFileSync(process.execPath,['--check',f],{stdio:'pipe'});}catch(e){fail(f+': sintaxe');}}
const all=JSON.parse(fs.readFileSync('assets/projects/projects.json','utf8'));
if(new Set(all.map(p=>p.id)).size!==all.length)fail('IDs de projetos duplicados');
for(const p of all){if(!p.status||!p.implementation.length||!p.source)fail(p.id+': escopo sem evidência');if(p.cover&&fs.statSync('assets/projects/'+p.cover).size>250000)fail(p.id+': capa acima de 250 KB');}
 for(const f of ['assets/fonts/urbanist-latin.woff2','assets/fonts/dm-mono-latin.woff2'])if(fs.readFileSync(f).subarray(0,4).toString('ascii')!=='wOF2')fail(f+': formato WOFF2 inválido');
console.log(`${pages} páginas, ${refs} referências locais e ${all.length} projetos; ${failures} falhas.`);
process.exitCode=failures?1:0;
