import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {build} from 'esbuild';
import {reading} from '../activities.js';

const out='preview/try/';
const binary=url=>Buffer.from(url.split(',')[1],'base64');

export async function buildExample(pack,room,license) {
  await mkdir(out,{recursive:true});
  const files={};
  const [page,css]=await Promise.all(['index.html','style.css'].map(name=>readFile('example/'+name,'utf8')));
  files['index.html']=page.replace('<!--STYLE-->',()=>'<style>'+css+'</style>');
  for(const name of ['practice','viewer']) {
    const bundle=await build({entryPoints:['example/'+name+'.js'],bundle:true,write:false,
      external:name==='practice'?['./viewer.js']:[],platform:'browser',format:'esm',
      target:'es2020',minify:true,legalComments:'inline'});
    files[name+'.js']=(name==='viewer'?'/*! Three.js\n'+license+'*/\n':'')+bundle.outputFiles[0].text;
  }
  const needed=['flask','burette','fill','tap'];
  files['apparatus.json']=JSON.stringify(Object.fromEntries(needed.map(id=>[id,pack.meshes[id]])));
  files['room.webp']=binary(room);
  for(const [name,volume] of Object.entries({clear:2400,pink:2435,over:2440})) {
    files[name+'.webp']=binary(pack.stills[reading({volume}).tint]);
  }
  for(const [name,bytes] of Object.entries(files)) await writeFile(out+name,bytes);
  const report=(label,keys)=>{
    const raw=keys.reduce((sum,key)=>sum+Buffer.byteLength(files[key]),0);
    const compressed=keys.reduce((sum,key)=>sum+(key.endsWith('.webp')?
      files[key].length:gzipSync(files[key],{level:9}).length),0);
    console.log(label+' '+raw+' bytes ('+compressed+' with gzip on text)');
  };
  report('Initial page',['index.html','practice.js','clear.webp']);
  report('Endpoint image',['pink.webp']);
  report('Overshoot image',['over.webp']);
  report('Optional 3D',['viewer.js','apparatus.json','room.webp']);
}
