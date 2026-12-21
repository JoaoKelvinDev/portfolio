const cp=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const port=4186,base=`http://127.0.0.1:${port}`;
const child=cp.spawn(process.execPath,['scripts/serve.cjs'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe'],windowsHide:true});
let passed=0;
(async()=>{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Servidor não iniciou')),10000);child.stdout.on('data',data=>{if(data.toString().includes('Portfólio:')){clearTimeout(timer);resolve();}});child.on('exit',()=>reject(Error('Servidor encerrou antes de iniciar')));child.stderr.on('data',data=>reject(Error(data.toString())));});
 const pages=['index.html',...fs.readdirSync('projetos').filter(n=>n.endsWith('.html')).map(n=>'projetos/'+n)];
 const urls=new Set(pages);
 for(const file of pages){const html=fs.readFileSync(file,'utf8');for(const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){const ref=match[1];if(/^(https?:|mailto:|#|data:)/.test(ref))continue;urls.add(path.posix.normalize(path.posix.join(path.posix.dirname(file),ref.split('#')[0])));}for(const match of html.matchAll(/\bsrcset="([^"]+)"/g))for(const item of match[1].split(',')){const ref=item.trim().split(/\s+/)[0];urls.add(path.posix.normalize(path.posix.join(path.posix.dirname(file),ref)));}}
 const styles=fs.readFileSync('assets/portfolio.css','utf8');for(const match of styles.matchAll(/url\('([^']+)'\)/g))urls.add('assets/'+match[1]);
 for(const url of urls){const r=await fetch(base+'/'+url);if(r.status!==200)throw Error(url+': HTTP '+r.status);await r.arrayBuffer();passed++;}
 for(const url of ['/.git/config','/arquivo-inexistente.html']){const r=await fetch(base+url);if(r.status!==404)throw Error(url+': deveria retornar 404');passed++;}
 console.log(`${passed} respostas HTTP verificadas; ${pages.length} páginas e recursos locais acessíveis, com 404 para caminhos inválidos e metadados Git.`);
})().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>child.kill());
