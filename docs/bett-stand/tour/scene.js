import {interactions} from './focus.js'
import * as T from 'three'
import {makeStand} from '../stand.js'
import {loadArt} from '../art.js'
import {modelKit} from './models.js'
import {tourArt,load} from './graphics.js'
import drawing from '../../../public/images/Transbackground.png'

// A continuous path in metres. Each chapter has a moving approach and time
// to inspect the screens. The focus shifts away from the live copy panel.
const tour=[
  [0,1.41,3.28, 0,1.00,-.72, 52,0],
  [.04,1.42,1.87, -1.39,1.40,-.41, 52,-1],
  [-.15,1.27,.37, -.59,1.22,-.57, 32,-1],
  [.37,1.42,.44, .71,1.27,-.66, 40,1],
  [.32,1.27,1.99, 1.36,.99,.65, 36,1],
  [.1,1.51,1.72, 1.65,1.47,-.13, 55,1],
  [-.18,1.16,1.22, 0,1.17,-.95, 53,-1]
]
const smooth=t=>t*t*(3-2*t)
const clamp=n=>Math.min(1,Math.max(0,n))
const blends=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t)

function frame(value,small,paused) {
  const index=Math.min(5,Math.floor(value))
  const a=tour[index], b=tour[index+1]
  const local=value-index
  if(paused)return local<.5?a:b
  const t=smooth(clamp((local-.12)/.77))
  const result=blends(a,b,t)
  // Pull back when crossing the aisle between the front and rear monitors.
  const arc=4*t*(1-t)
  result[2]+=arc*[.14,.035,.55,.28,.66,.48][index]
  result[1]+=arc*[.12,.04,.16,.17,.22,.06][index]
  result[6]+=arc*(small?6:4)
  return result
}

export async function setup(host,assets,media,move) {
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(52,1,.02,25)
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
  renderer.setPixelRatio(Math.min(1.75,devicePixelRatio,2600/innerWidth))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.needsUpdate=true
  scene.add(new T.HemisphereLight(0xfffbff,0xeeeaff,2.52))
  const key=new T.DirectionalLight(0xfffbf0,1.12)
  key.position.set(-1.2,5,3.8)
  key.castShadow=true
  key.shadow.mapSize.set(1536,1536)
  Object.assign(key.shadow.camera,{left:-3,right:3,top:3.5,bottom:-2,near:.1,far:14})
  key.shadow.normalBias=.006
  key.shadow.bias=-.00022
  scene.add(key)
  const [photos,pattern,qr,kit]=await Promise.all([
    loadArt(),load(drawing),load(assets.qr),modelKit(assets.kit)
  ])
  const art=tourArt(photos,pattern,qr)
  const booth=makeStand(scene,photos,art)
  booth.number('SM72')
  // The first-person view starts below the fascia. Keep only its bottom rail.
  const fascia=booth.roof.children.filter(obj=>obj.position.y>2.19)
  // Flat signup cards anchored to the existing laptop counter.
  const cards=[['schools',.465],['safe',1.12]].map(([id,x])=>{
    const img=document.createElement('img')
    img.className='desk-card'
    img.src=id==='safe'?assets.pilotQR:assets.qr
    img.alt=''
    img.onclick=e=>{e.stopPropagation();move(id)}
    host.append(img)
    return {img,base:new T.Vector3(x,1.10,-.489),top:new T.Vector3(x,1.23,-.489)}
  })
  const cats=[
    kit.add(scene,-.57,1.10,-.59,.225,-Math.PI+.84),
    kit.add(scene,1.025,1.10,-.68,.20,-Math.PI+.86)
  ]
  for(const cat of cats){
    cat.pose(-.73,.025,0)
    cat.children.forEach(m=>{m.castShadow=true})
  }
  const updateFocus=interactions(host,scene,camera,booth,cats,move)
  const clips=[]
  function attach(video,screen) {
    const map=new T.VideoTexture(video)
    map.colorSpace=T.SRGBColorSpace
    const original=screen.material.map
    clips.push({video,map,original,screen})
  }
  attach(media.lab,booth.displays.vr)
  attach(media.titration,booth.displays.desktop)
  attach(media.lab,booth.displays.replay)
  host.append(renderer.domElement)
  let width,height,previous=-1,playing='',redraw=true
  const mobile=matchMedia('(max-width:850px)')
  const films=[...new Set(clips.map(c=>c.video))]
  let pendingPlay
  function play(id){
    playing=id
    clearTimeout(pendingPlay)
    for(const v of films)if(v!==media[id])v.pause()
    // Skip downloading films when a visitor jumps directly to a later stop.
    if(id)pendingPlay=setTimeout(()=>media[id].play().catch(()=>{}),350)
    redraw=true
  }
  window.addEventListener('resize',()=>{redraw=true})
  const base=new T.Vector3(),top=new T.Vector3()
  function render(progress,paused,now) {
    const run=!paused&&!document.hidden
    const film=progress>2.4&&progress<3.65?'titration':progress>.45&&progress<4.6?'lab':''
    if((run?film:'')!==playing)play(run?film:'')
    if(!redraw&&progress===previous&&(!run||now-last<50))return
    last=now
    const changed=progress!==previous
    previous=progress
    redraw=false
    const small=mobile.matches
    const w=host.clientWidth,h=host.clientHeight
    if(changed||w!==width||height!==h)updateFocus(progress)
    if(w!==width||height!==h){
      width=w;height=h
      renderer.setSize(w,h,false)
    }
    const aspect=w/h
    const [x,y,z,tx,ty,tz,fov,side]=frame(progress,small,paused)
    camera.aspect=aspect
    const overview=1-smooth(clamp((progress-.08)/.68))
    const vertical=2*Math.atan(Math.tan(fov*Math.PI/360)*Math.max(1,(small?1.45:1.37)/aspect))*180/Math.PI
    camera.fov=Math.min(116,vertical)
    camera.position.set(x,y,z)
    camera.lookAt(tx,ty,tz)
    camera.updateProjectionMatrix()
    if(small) {
      camera.projectionMatrix.elements[9]=-((1-overview)*.55+overview*.04)
    } else {
      const occupied=Math.max(330,Math.min(500,w*.33))
      camera.projectionMatrix.elements[8]=-side*(occupied/w+.044)
    }
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    camera.updateMatrixWorld()
    for(const obj of fascia)obj.visible=small&&aspect<1
    for(const card of cards){
      base.copy(card.base).project(camera)
      top.copy(card.top).project(camera)
      const size=(top.y-base.y)*h*.5
      card.img.hidden=progress>3.5||progress>0.8&&progress<2.5||size<8||base.z>1
      if(!card.img.hidden){
        card.img.style.width=size*.78+'px'
        card.img.style.transform='translate('+((1+base.x)*w*.5-size*.39)+'px,'+((1-top.y)*h*.5)+'px)'
      }
    }
    for(const {video,map,original,screen} of clips) {
      screen.material.map=video===media[playing]&&video.readyState>=2?map:original
    }
    const time=now/1000
    if(run)cats.forEach((cat,i)=>{
      const blink=Math.max(0,1-Math.abs(((time+1.43*i)%4.9)-2.45)*11)
      cat.pose(-.73+.12*Math.sin(time*1.16+i),.055*Math.sin(time*1.4+i),blink)
    })
    renderer.render(scene,camera)
  }
  let last=0
  return render
}
