import { mkdir,readFile,writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { collect } from './unity.mjs';
import { poster,illustrations } from './poster.mjs';
import { buildExample } from './example/build-example.mjs';

const source=name=>readFile(name,'utf8');
const [pack,bundle,html,css,license]=await Promise.all([
  collect(),build({entryPoints:['app.js'],bundle:true,format:'iife',target:'es2020',
    minify:true,write:false,platform:'browser',legalComments:'inline'}),
  source('index.html'),source('style.css'),source('node_modules/three/LICENSE')
]);
const picture=await poster(pack,1920,1200);
const {stills,room}=await illustrations(pack);
pack.stills=stills;
const posterURL=picture.toDataURL('image/webp',.94);
const data=JSON.stringify(pack).replaceAll('<','\\u003c');
const js=bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const page=html.replace('<!--STYLE-->',()=>'<style>'+css+'</style>')
  .replace('<!--POSTER-->',()=>posterURL)
  .replace('<!--APP-->',()=>'<script type="application/json" id="assets">'+data+'</script>\n'+
    '<!-- Three.js\n'+license+'-->\n<script>'+js+'</script>');
await mkdir('preview',{recursive:true});
await writeFile('preview/index.html',page);
await writeFile('preview/booth.webp',Buffer.from(posterURL.split(',')[1],'base64'));
console.log('Built preview/index.html ('+(Buffer.byteLength(page)/1e6).toFixed(2)+' MB) and preview/booth.webp');
await buildExample(pack,room,license);
