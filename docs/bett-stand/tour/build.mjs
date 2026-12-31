import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises'
import {basename} from 'node:path'
import {gzipSync} from 'node:zlib'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import {build} from 'esbuild'
import qr from 'qrcode'
import {collect} from './unity.mjs'

const read=file=>readFile(file,'utf8')
const file='preview/bett/tour'
const site='preview/site/bett/tour'
await Promise.all([file,site].map(dir=>mkdir(dir,{recursive:true})))
// Export a self-contained web runtime for the site. CI has no Unity checkout.
const publish=process.argv.includes('--site')
const target='../../public/bett-stand'
if(publish)await mkdir(target,{recursive:true})
// The site build supplies its own endpoint. Local preview configuration must
// never be written to the tracked public copy of the stand.
const previewUrl=process.env.REACT_APP_FORM_SCRIPT_URL||''
const encode=async(src,quality,width)=>{
  const img=await loadImage(src)
  const w=width||img.width
  const c=createCanvas(w,Math.round(img.height*w/img.width))
  c.getContext('2d').drawImage(img,0,0,c.width,c.height)
  return c.toBuffer('image/webp',quality)
}
const uri=(type,body)=>'data:'+type+';base64,'+body.toString('base64')
const src='../../public'
const resources={
  fallback:['stand.webp','image/webp',await encode('tour/stand.png',78,760)],
  logo:['cat.png','image/png',await readFile(src+'/images/cat_beaker.png')],
  ufi:['funded.png','image/png',await readFile('Funded.png')],
  detail:['detail.png','image/png',await readFile('tour/detail.png')],
  hall:['hall.png','image/png',await readFile('tour/hall.png')],
  lab:['lab.webm','video/webm',await readFile(src+'/videos/placeholder.webm')],
  titration:['titration.mp4','video/mp4',await readFile(src+'/labs/titration/tour.mp4')]
}
const assets={
  kit:await collect(),
  pilotQR:await qr.toDataURL('mailto:inquiries@whimsylabs.ai?subject=Bett%20SM72%20SafeLab%20pilot',{margin:4,width:350}),
  qr:await qr.toDataURL('mailto:inquiries@whimsylabs.ai?subject=Bett%20SM72%20Founding%20Schools',{margin:4,width:560,color:{dark:'#231858'}})
}
const options={bundle:true,minify:true,write:false,target:'es2022',
  define:{STAND_ASSETS:JSON.stringify(assets)},
  loader:{'.png':'dataurl','.jpg':'dataurl','.webp':'dataurl'},legalComments:'inline',
  plugins:[{name:'web-screen-textures',setup(builder){
    builder.onLoad({filter:/(testLab\.png|Sandbox\.jpg)$/},async({path})=>({
      contents:'export default '+JSON.stringify(uri('image/webp',await encode(path,82))),loader:'js'
    }))
  }}]}
const css=await read('tour/style.css')+await read('tour/focus.css')+await read('tour/guide.css')
const template=(await read('tour/page.html')).replace('/*css*/',()=>css)
const license='/*! Three.js\n'+await read('node_modules/three/LICENSE')+'*/\n'
for(const [name,type,bytes] of Object.values(resources)){
  if(type.startsWith('video/'))continue
  await writeFile(site+'/'+name,bytes)
  if(publish)await writeFile(target+'/'+name,bytes)
}
// The picture that social networks show for /bett/ (scripts/seo-social-image.js)
// is the same view of the stand at full size, as a JPEG to keep it small.
if(publish)await copyFile('tour/stand.jpg',target+'/sm72.jpg')
// Same Cloudinary account and clip as LandingDemo. Replace the public ID
// when the Bett recording is available. Both VR screens share one decoder.
const cloud='https://res.cloudinary.com/dgrrhld5t/video/upload/'
const clip='Whimsylabs_Short_1_ushm4f'
const hosted={
  lab:cloud+'q_auto/'+clip+'.webm',
  labFallback:cloud+'q_auto,f_auto/'+clip,
  titration:'/labs/titration/tour.mp4'
}
// The exported sheets are the heaviest textures. The website serves them as
// files next to the page, so the browser fetches them side by side, caches
// them apart from the code, and has far less script to read before the 3D
// starts. The single-file copies below still carry them inline.
const sheets=new Map()
const sheetsAsFiles={name:'sheets-as-files',setup(builder){
  builder.onLoad({filter:/artwork[\\/]posters[\\/][\w-]+\.webp$/},async({path})=>{
    sheets.set(basename(path),await readFile(path))
    return {contents:'export default '+JSON.stringify(basename(path)),loader:'js'}
  })
}}
const scene=await build({...options,plugins:[...options.plugins,sheetsAsFiles],entryPoints:['tour/client.js'],format:'esm'})
const chunk=license+scene.outputFiles[0].text
for(const [name,bytes] of [['tour.js',chunk],...sheets]){
  await writeFile(site+'/'+name,bytes)
  if(publish)await writeFile(target+'/'+name,bytes)
}
for(const offline of [true,false]){
  // The online guide must not pull in any of the 3D code, textures or model data.
  // The single-file copy keeps the same click gate but needs no module server.
  const web={format:'esm',plugins:[{name:'lazy-tour',setup(builder){
    builder.onResolve({filter:/^\.\/client\.js$/},()=>({path:'./tour.js',external:true}))
  }}]}
  const {outputFiles:[entry]}=await build({...options,entryPoints:['tour/guide.js'],...(offline?{}:web)})
  const code=((offline?license:'')+entry.text).replace(/<\/script/gi,'<\\/script')
  const vars=Object.fromEntries(Object.entries(resources).map(([id,[name,type,bytes]])=>[id,offline?uri(type,bytes):name]))
  const {hall,lab,titration,detail}=vars
  const payload=JSON.stringify({sheetUrl:previewUrl,hall,detail,...(offline?{lab,titration}:hosted)}).replaceAll('<','\\u003c')
  const html=template.replace(/{{(\w+)}}/g,(_,key)=>vars[key])
    .replace('<!--robots-->',offline||publish?'<meta name="robots" content="noindex">':'')
    .replace('<!--scripts-->',()=>'<script type="application/json" id="data">'+payload+'</script>'+
      '<script'+(offline?'':' type="module"')+'>'+code+'</script>')
  await writeFile((offline?file:site)+'/index.html',html)
  if(offline)console.log('Single file',Buffer.byteLength(html),'bytes')
  else {
    if(publish){
      const published=html.replace(payload,()=>JSON.stringify({sheetUrl:'__BETT_SHEET_URL__',hall,detail,...hosted}).replaceAll('<','\\u003c'))
      await writeFile(target+'/visit.html',published)
    }
    const images=resources.fallback[2].length+resources.ufi[2].length+resources.logo[2].length
    console.log('Guide with images (gzip)',images+gzipSync(html).length,'bytes')
    console.log('3D on demand (gzip)',gzipSync(chunk).length,'bytes of script and',
      [...sheets.values()].reduce((sum,bytes)=>sum+bytes.length,0),'bytes of sheets in',sheets.size,'files')
  }
}
