import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import {build} from 'esbuild'
import qr from 'qrcode'
import {collect} from './unity.mjs'

const read=file=>readFile(file,'utf8')
const file='preview/bett/tour'
const site='preview/site/bett/tour'
await Promise.all([file,site].map(dir=>mkdir(dir,{recursive:true})))
const key=(await read('../../src/Components/BettPage.js')).match(/access_key:\s*["']([^"']+)["']/)?.[1]
if(!key)throw new Error('Configure the Bett form before building the tour')
const encode=async(src,quality)=>{
  const img=await loadImage(src)
  const c=createCanvas(img.width,img.height)
  c.getContext('2d').drawImage(img,0,0)
  return c.toBuffer('image/webp',quality)
}
const uri=(type,body)=>'data:'+type+';base64,'+body.toString('base64')
const src='../../public'
const resources={
  fallback:['stand.webp','image/webp',await encode('tour/stand.png',86)],
  logo:['cat.png','image/png',await readFile(src+'/images/cat_beaker.png')],
  ufi:['funded.png','image/png',await readFile('Funded.png')],
  detail:['detail.png','image/png',await readFile('tour/detail.png')],
  hall:['hall.png','image/png',await readFile('tour/hall.png')],
  lab:['lab.webm','video/webm',await readFile(src+'/videos/placeholder.webm')],
  titration:['titration.mp4','video/mp4',await readFile(src+'/labs/titration/tour.mp4')]
}
const assets={
  key,kit:await collect(),
  pilotQR:await qr.toDataURL('mailto:inquiries@whimsylabs.ai?subject=Bett%20SM72%20SafeLab%20pilot',{margin:4,width:350}),
  qr:await qr.toDataURL('mailto:inquiries@whimsylabs.ai?subject=Bett%20SM72%20Founding%20Schools',{margin:4,width:560,color:{dark:'#231858'}})
}
const js=await build({entryPoints:['tour/client.js'],bundle:true,minify:true,write:false,target:'es2022',
  loader:{'.png':'dataurl','.jpg':'dataurl'},legalComments:'inline',
  plugins:[{name:'web-screen-textures',setup(builder){
    builder.onLoad({filter:/(testLab\.png|Sandbox\.jpg)$/},async({path})=>({
      contents:'export default '+JSON.stringify(uri('image/webp',await encode(path,82))),loader:'js'
    }))
  }}]})
const css=await read('tour/style.css')+await read('tour/focus.css')
const template=(await read('tour/page.html')).replace('/*css*/',()=>css)
const license='<!-- Three.js\n'+await read('node_modules/three/LICENSE')+'-->'
const code=js.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
for(const [name,type,bytes] of Object.values(resources)){
  if(!type.startsWith('video/'))await writeFile(site+'/'+name,bytes)
}
// Same Cloudinary account and clip as LandingDemo. Replace the public ID
// when the Bett recording is available. Both VR screens share one decoder.
const cloud='https://res.cloudinary.com/dgrrhld5t/video/upload/'
const clip='Whimsylabs_Short_1_ushm4f'
const hosted={
  lab:cloud+'q_auto/'+clip+'.webm',
  labFallback:cloud+'q_auto,f_auto/'+clip,
  titration:'/labs/titration/tour.mp4'
}
await writeFile(site+'/tour.js',code)
for(const offline of [true,false]){
  const vars=Object.fromEntries(Object.entries(resources).map(([id,[name,type,bytes]])=>[id,offline?uri(type,bytes):name]))
  const {hall,lab,titration,detail}=vars
  const payload=JSON.stringify({...assets,hall,detail,...(offline?{lab,titration}:hosted)}).replaceAll('<','\\u003c')
  const html=template.replace(/{{(\w+)}}/g,(_,key)=>vars[key])
    .replace('<!--licence-->',()=>license+'<script type="application/json" id="data">'+payload+'</script>')
    .replace('<script>/*script*/</script>',()=>offline?'<script>'+code+'</script>':'<script src="tour.js"></script>')
  await writeFile((offline?file:site)+'/index.html',html)
  if(offline)console.log('Single file',Buffer.byteLength(html),'bytes')
  else {
    const initial=resources.fallback[2].length+resources.ufi[2].length+resources.logo[2].length
    console.log('Initial transfer with gzip',initial+gzipSync(html).length+gzipSync(code).length,'bytes')
  }
}
