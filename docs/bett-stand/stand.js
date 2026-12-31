import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {shell,benches,cast,zone,poster,sheets,defaultAngle,monitorShape,laptopLid} from './layout.js'
import * as art from './art.js'
import * as zones from './zones.js'

const rail=0xc2c7d1, white=0xfdfbff, black=0x191b2b
const ink='#241c65'
const {paint,type,sheet}=art
function group(parent,x=0,y=0,z=0,angle=0) {
  const g=new T.Group()
  parent.add(g)
  g.position.set(x,y,z)
  g.rotation.y=angle
  return g
}
function mesh(g,geo,material,x,y,z) {
  const m=new T.Mesh(geo,material)
  m.position.set(x,y,z)
  g.add(m)
  return m
}
function box(g,w,h,d,x,y,z,color,r=0) {
  const geo=r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)
  const m=mesh(g,geo,new T.MeshStandardMaterial({color,roughness:.72}),x,y,z)
  m.castShadow=m.receiveShadow=true
  return m
}
function texture(img) {
  const map=new T.CanvasTexture(img)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  return map
}
function panel(g,img,w,h,x,y,z,unlit=false,alpha=false) {
  const Material=unlit?T.MeshBasicMaterial:T.MeshLambertMaterial
  const material=new Material({map:texture(img),transparent:alpha,depthWrite:!alpha})
  const m=mesh(g,new T.PlaneGeometry(w,h),material,x,y,z)
  m.receiveShadow=!unlit
  return m
}
function mat(...args) {
  const m=panel(...args)
  m.rotation.x=-Math.PI/2
  return m
}
function replace(m,img) {
  m.material.map.dispose()
  m.material.map=texture(img)
}

const shade=paint(256,256,null,c=>{
  const gradient=c.createRadialGradient(128,128,0,128,128,128)
  gradient.addColorStop(0,'rgba(22,15,43,.48)')
  gradient.addColorStop(.65,'rgba(23,17,55,.22)')
  gradient.addColorStop(1,'rgba(22,15,43,0)')
  c.fillStyle=gradient
  c.fillRect(0,0,256,256)
})
function shadow(g,w,d,x,y,z) {
  return mat(g,shade,w,d,x,y,z,true,true)
}

function carpet(tour) {
  return paint(1750,1000,'#999aa4',(c,w,h)=>{
    let seed=184
    const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
    const data=c.getImageData(0,0,w,h)
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const tile=(Math.floor(i/250)+Math.floor(j/250))%2
      const fibre=Math.sin((tile?i:j)*1.6)*3
      const seam=i%250<2||j%250<2
      const value=136+fibre+rnd()*36+(tile?6:0)-(seam?14:0)
      const k=(j*w+i)*4
      data.data.set([value,value+1,value+7,255],k)
    }
    c.putImageData(data,0,0)
    if(tour){ c.fillStyle="#ffcf4a"; c.fillRect(1378,277,22,467) }
  })
}
function vrArea() {
  return paint(1160,1060,null,c=>{
    c.beginPath()
    c.roundRect(17,17,1126,1026,170)
    c.fillStyle='#36248abc'
    c.fill()
    c.strokeStyle='#dabeff'
    c.lineWidth=17
    c.setLineDash([64,32])
    c.stroke()
    for(const x of [-1,1]){
      c.save()
      c.translate(580+x*99,455)
      c.rotate(.18*x)
      c.fillStyle='white'
      c.beginPath()
      c.ellipse(0,-57,61,102,0,0,2*Math.PI)
      c.ellipse(0,103,48,46,0,0,2*Math.PI)
      c.fill()
      c.restore()
    }
    type(c,'VR DEMO',580,829,102,'white',990,'center')
  })
}

function makeCase(scene,images) {
  const {w,d,h,frame}=shell
  const roof=group(scene)
  const entries=[]
  const signs=group(scene)
  const rear=(img,{x,y,w,h})=>{
    box(signs,w,h,.008,x,y,-.943,white)
    return panel(signs,img,w,h,x,y,-.938)
  }
  const laptopSign=rear(images.laptop,sheets['poster-laptops'])
  const labSign=rear(images.header,sheets['sign-screen'])
  box(scene,w,.03,d,0,-.016,0,0x69697b)
  mat(scene,carpet(images.tour),w,d,0,0,0)
  const vrMat=mat(scene,vrArea(),zone.w,zone.d,zone.x,.002,zone.z,false,true)
  shadow(scene,5.35,3.49,0,-.032,0)
  shadow(scene,5,2.97,0,-.031,.02)
  shadow(scene,4.1,.32,0,-.030,1)
  box(scene,w,h,.027,0,h/2,-.985,white)
  const back=panel(scene,images.back,w,h,0,h/2,-.97)
  box(scene,w,.065,frame,0,.033,-.98,rail)
  box(scene,w,.053,frame,0,h-.027,-.98,rail)
  for(const x of [-.875,0,.875]) {
    box(scene,.024,h,.019,x,h/2,-.96,rail)
    box(scene,.004,h,.003,x-.007,h/2,-.949,white)
  }
  panel(scene,shade,1.37,1.51,0,poster.y-.037,-.948,true,true).material.opacity=.55
  box(scene,poster.w+.021,poster.h+.022,.027,0,poster.y,-.926,rail,.009)
  const centre=panel(scene,images.centre,poster.w,poster.h,0,poster.y,-.911)
  if(images.tour){
    centre.scale.y=1.70/poster.h
    centre.position.y=poster.y+poster.h/2-.85
    centre.material.alphaTest=.5
  }
  let school,original,yellow
  for(const s of [-1,1]){
    const wall=group(scene,s*1.73,0,0,-s*Math.PI/2)
    const display=group(wall)
    const entry={wall,s,display}
    entries.push(entry)
    const shellSide=box(wall,d,h,.026,0,h/2,-.005,white)
    if(images.tour) {
      shellSide.material.map=texture(images.tour.sides[s===1?1:0])
      shellSide.material.color.setHex(0xffffff)
    }
    for(const x of [-.98,0,.98]){
      box(wall,frame,h,.049,x,h/2,0,rail)
      box(wall,.008,h,.003,x-.011,h/2,.026,white)
    }
    for(const y of [.03,h-.03]) box(wall,d,.059,frame,0,y,0,rail)
    panel(display,shade,2.5,2.94,-s*.085,1.255,.029,true,true).material.opacity=.36
    box(display,1.45,1.84,.014,-s*.085,1.29,.033,white)
    if(s===1) {
      // Local X runs from the back panel towards the aisle on the right.
      const corner=group(wall)
      original=panel(display,images.safe,1.44,1.83,-.085,1.29,.041)
      const big=sheets['wall-safelab']
      box(corner,big.w,big.h,.009,big.x,big.y,.033,white)
      yellow=panel(corner,images.safe,big.w,big.h,big.x,big.y,.039)
      entry.corner=corner
      entry.poster=yellow
    } else {
      const left=sheets['wall-school']
      school=panel(display,images.school,left.w,left.h,left.x,left.y,.041)
      entry.poster=school
    }
    shadow(wall,2.85,.33,0,.001,.027)
  }
  shadow(scene,4.9,.47,0,.001,-.935)
  box(roof,w-.07,.323,.044,0,h-.172,.976,white)
  for(const y of [h-.021,h-.334]) box(roof,w,.04,.057,0,y,.97,rail)
  const sign=str=>paint(3500,268,'white',c=>{
    type(c,(str?str+'    ':'')+'WhimsyLabs',132,176,110,'#171825',3100)
  })
  const name=panel(roof,sign(''),3.42,.268,0,h-.177,.999,true)
  // The Original design has no signs on the back wall, and one sheet size for
  // both side walls. The split design has a larger sheet on the right wall.
  function selectPanels(split) {
    signs.visible=split
    for (const {display,corner} of entries) {
      if(!corner)continue
      display.visible=!split
      corner.visible=split
    }
  }
  return {entries,roof,back,centre,school,original,yellow,labSign,laptopSign,vrMat,selectPanels,number:str=>replace(name,sign(str))}
}

function table(scene,{x,z,w,d,h},image) {
  const g=group(scene,x,0,z)
  shadow(g,w*1.56,d*2.25,0,.003,.015)
  for(const sx of [-1,1])for(const sz of [-1,1]){
    box(g,.046,h-.035,.046,sx*(w/2-.064),h/2-.0175,sz*(d/2-.057),rail,.006)
    shadow(g,.24,.21,sx*(w/2-.064),.004,sz*(d/2-.057))
  }
  const cloth=box(g,w-.028,h-.08,d-.028,0,h/2+.005,0,0x281e70,.008)
  const wrap=panel(g,image,w-.033,h-.087,0,h/2+.005,d/2-.012)
  box(g,w,.037,d,0,h-.0185,0,0xfafaff,.008)
  box(g,w-.014,.009,d-.013,0,h-.04,0,0xba9eea,.003)
  return {wrap,cloth,top:group(g,0,h)}
}

function monitor(g,w,img) {
  const h=w*monitorShape.h, base=w*monitorShape.base
  shadow(g,w*.64,w*.26,0,.002,0)
  box(g,w*.37,.016,w*.20,0,.009,0,black,.007)
  box(g,.046,base+h/2,.036,0,(base+h/2)/2,-.038,black)
  box(g,w,h,.038,0,base+h/2,0,black,.012)
  const display=panel(g,img,w*.965,h*.926,0,base+h/2+.003,.020,true)
  box(g,.009,.003,.002,w*.43,base+.006,.020,0x49e8eb)
  return display
}
function laptop(top,x,img) {
  const g=group(top,x,0,.025)
  shadow(g,.58,.364,0,.002,0)
  box(g,.374,.016,.25,0,.012,0,rail,.006)
  mat(g,paint(760,500,'#a8a8be',c=>{
    c.fillStyle='#242336'
    for(let y=0;y<6;y++)for(let i=0;i<15;i++){
      c.fillRect(30+i*47,29+y*48,42,41)
    }
    c.fillStyle='#8f8fa6'
    c.fillRect(260,336,240,146)
  }),.368,.243,0,.021,0)
  const lid=group(g,0,laptopLid.lift,-.117)
  lid.rotation.x=-laptopLid.lean
  box(lid,.374,laptopLid.h,.012,0,laptopLid.h/2,0,black,.005)
  return panel(lid,img,.356,.20,0,.115,.007,true)
}

// A small display headset resting on the rear worktop.
function headset(top) {
  const g=group(top,-.428,.003,.098,-.32)
  shadow(g,.35,.224,0,.001,0)
  box(g,.197,.101,.10,0,.054,0,white,.037)
  box(g,.171,.082,.07,0,.054,-.038,black,.027)
  for(const i of [-1,0,1])box(g,.018,.047,.007,i*.054,.055,.049,black,.007)
  return g
}

export function makeStand(scene,photos,tour=null) {
  let split=true, credit='funded'
  // The artwork of every surface in each design. show() puts it on the model
  // and into `images`, which the viewer's artwork dialog and PNG export read,
  // so the two cannot disagree. The Original design has nothing on the back
  // wall signs or the side of the front table.
  const artwork=()=>split?{
    header:sheet('signScreen'),laptop:sheet('posterLaptops'),school:sheet('wallSchool'),safe:sheet('wallSafelab'),
    left:sheet('drapeVr'),right:sheet('drapeLaptops'),front:sheet('drapeFront'),invitation:sheet('drapeSide'),
    centre:tour?.centre || art.centre()
  }:{
    school:art.side(false,null),safe:art.side(true,credit),left:art.counter(false),right:art.counter(true,credit),
    front:art.front(),centre:tour?.centre || art.centre()
  }
  const images={tour,back:tour?.back || art.mural(),...artwork()}
  const shellParts=makeCase(scene,images)
  const left=table(scene,benches[0],images.left)
  const right=table(scene,benches[1],images.right)
  const small=table(scene,cast,images.front)
  const invite=panel(small.top,images.invitation,cast.d-.033,cast.h-.087,
    -cast.w/2+.012,-cast.h/2+.005,0)
  invite.rotation.y=-Math.PI/2
  const surfaces={header:shellParts.labSign,laptop:shellParts.laptopSign,school:shellParts.school,
    centre:shellParts.centre,left:left.wrap,right:right.wrap,front:small.wrap,invitation:invite}
  function arrange() {
    invite.visible=split
    shellParts.selectPanels(split)
    right.cloth.material.color.setHex(split?0x1f1968:0x281e70)
  }
  function show() {
    const next=artwork()
    // A surface the design leaves bare keeps its last texture, unseen, and
    // drops out of `images` so the viewer cannot offer it.
    for(const [key,mesh] of Object.entries(surfaces)) {
      if(key in next)replace(mesh,next[key])
      else delete images[key]
    }
    Object.assign(images,next)
    replace(split?shellParts.yellow:shellParts.original,images.safe)
    arrange()
  }
  const useDesign=isSplit=>{split=isSplit;show()}
  // Only the Original design draws the funder's mark from this choice.
  const useLogo=name=>{credit=name;if(!split)show()}
  arrange()
  const pivot=group(small.top)
  const turn=angle=>{pivot.rotation.y=-angle*Math.PI/180}
  turn(defaultAngle)
  const mirror=art.mirror(photos.lab)
  const vr=monitor(group(left.top,0,0,-.061),1.105,mirror)
  const goggles=headset(left.top)
  const replay=monitor(pivot,cast.screen,mirror)
  const screens=zones.laptopScreens(photos)
  const desktop=laptop(right.top,-.31,screens.education)
  const safe=laptop(right.top,.31,screens.safe)
  return {...shellParts,images,turn,useLogo,useDesign,displays:{vr,replay,desktop,safe},
    counters:{left,right,small},invite,goggles}
}
