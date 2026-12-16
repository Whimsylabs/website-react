import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const port=Number(process.env.PORT || 4177);
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',
  json:'application/json',webp:'image/webp'};
const pages=new Map([['/','index.html'],['/index.html','index.html'],['/booth.webp','booth.webp'],['/try/','try/index.html']]);
for(const name of ['index.html','practice.js','viewer.js','apparatus.json','room.webp','clear.webp','pink.webp','over.webp']) {
  pages.set('/try/'+name,'try/'+name);
}
createServer(async (req,res)=>{
  const path=req.url.split('?')[0];
  const file=pages.get(path);
  if(!file) {
    res.writeHead(404).end();
    return;
  }
  try {
    const type=file.split('.').pop();
    const raw=await readFile('preview/'+file);
    const gzip=type!=='webp' && /\bgzip\b/.test(req.headers['accept-encoding']||'');
    const bytes=gzip?gzipSync(raw,{level:9}):raw;
    res.writeHead(200,{'Content-Type':types[type],'Vary':'Accept-Encoding',
      ...(gzip?{'Content-Encoding':'gzip'}:{}),'Cache-Control':'no-cache','Content-Length':bytes.length});
    res.end(bytes);
  } catch {
    res.writeHead(503).end('Build the booth first.');
  }
}).listen(port,'127.0.0.1',()=>console.log('WhimsyLabs booth at http://127.0.0.1:'+port+'/'));
