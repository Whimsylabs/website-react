import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {makeStand} from './stand.js'
import {paint,type,loadArt} from './art.js'
import {defaultAngle} from './layout.js'

const $=selector=>document.querySelector(selector)
function save(picture,name) {
  // An exported sheet is a picture, the drawn artwork a canvas.
  const canvas=picture instanceof HTMLCanvasElement?picture:
    paint(picture.width,picture.height,null,c=>c.drawImage(picture,0,0))
  const a=document.createElement('a')
  a.href=canvas.toDataURL()
  a.download='WhimsyLabs-Bett-'+name+'.png'
  a.click()
}

function dimensions(scene) {
  const img=paint(4096,2830,null,c=>{
    c.scale(4096/4200,4096/4200)
    c.translate(2100,1450)
    c.lineWidth=9
    c.strokeStyle='#302069'
    c.fillStyle='#302069'
    function measure(w,t){
      c.stroke(new Path2D('M-'+w+' -40 v80 M-'+w+' 0 H'+w+' m0 -40 v80'))
      c.fillStyle='#f4f1fc'
      c.fillRect(-198,-65,396,130)
      type(c,t,0,35,105,undefined,380,'center')
    }
    c.save()
    c.translate(0,-1190)
    measure(1750,'3.5 m')
    c.restore()
    c.save()
    c.translate(-1910,0)
    c.rotate(-Math.PI/2)
    measure(1000,'2 m')
    c.restore()
    function tag(text,x,y,w,bg='#221865',fg='white'){
      c.fillStyle=bg
      c.beginPath()
      c.roundRect(x-w/2,y-74,w,148,36)
      c.fill()
      type(c,text,x,y+28,82,fg,w-86,'center')
    }
    tag('Main screen',-1025,-685,667)
    tag('Education',715,-685,510,'#4c2eb6')
    tag('SafeLab',1335,-685,478,'#ffda36','#1d2046')
    tag('VR mirror',1380,1150,592)
    tag('1.16 × 1.06 m',-1000,1150,790)
    type(c,'↑  Entrance',153,1168,104,undefined,730,'center')
  })
  const map=new T.CanvasTexture(img)
  map.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(4.2,2.9),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
  m.rotation.x=-Math.PI/2
  m.position.y=2.6
  scene.add(m)
  return m
}

async function init() {
  const photos=await loadArt()
  $('#logo').src=photos.logo.src
  const stage=$('#stage')
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
  renderer.setPixelRatio(Math.min(2,4096/Math.max(innerWidth,innerHeight)))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  stage.append(renderer.domElement)
  const scene=new T.Scene()
  scene.fog=new T.FogExp2(0xeeeef9,.023)
  scene.add(new T.HemisphereLight(0xfffdff,0xe7e7ff,2.58))
  const key=new T.DirectionalLight(0xfff8ea,1.04)
  key.position.set(-1.7,5,3.8)
  key.castShadow=true
  key.shadow.mapSize.set(2048,2048)
  Object.assign(key.shadow.camera,{left:-3,right:3,top:3.5,bottom:-2,near:.1,far:14})
  key.shadow.normalBias=.008
  key.shadow.bias=-.00022
  scene.add(key)
  const stand=makeStand(scene,photos)
  const dims=dimensions(scene)
  const front=new T.PerspectiveCamera(31,1,.015,60)
  const ortho=new T.OrthographicCamera(-2,2,2,-2,.015,60)
  let camera,controls,mode
  const hints={
    aisle:'Drag to orbit  ·  Scroll or pinch to zoom',
    walk:'1.55 m eye height  ·  2.20 m from the stand  ·  Slide to move',
    open:'Cutaway  ·  Near wall and fascia removed for visibility',
    plan:'Proposed VR footprint only  ·  Check clearance before use',
    school:'Left wall  ·  School science',
    safe:'Right wall  ·  Vocational training'
  }
  function draw(shadow=false) {
    if(shadow)renderer.shadowMap.needsUpdate=true
    const roof=mode==='walk'||(mode==='aisle' && $('#fascia').checked)
    if(roof!==stand.roof.visible)renderer.shadowMap.needsUpdate=true
    stand.roof.visible=roof
    for(const {wall,s} of stand.entries) {
      const visible=mode==='walk'||mode==='plan'||(mode==='school'?s===-1:mode==='safe'?s===1:
        camera.position.x*s < (mode==='open' ? .02 : 1.75))
      if(wall.visible!==visible)renderer.shadowMap.needsUpdate=true
      wall.visible=visible
    }
    renderer.render(scene,camera)
  }
  function view(id) {
    mode=id
    $('#walkway').hidden=id!=='walk'
    const {clientWidth:w,clientHeight:h}=stage
    const aspect=w/h
    renderer.setSize(w,h,false)
    controls?.dispose()
    const aisle=id==='aisle',plan=id==='plan',open=id==='open'
    const focus=new T.Vector3(0,1.23,0)
    camera=(open||plan)?ortho:front
    front.aspect=aspect
    front.fov=31
    if(id==='walk') {
      camera.position.set(Number($('#position').value)/100,1.55,3.2)
      focus.set(.30,1.20,.16)
      front.fov=2*Math.atan(Math.max(.657,1.027/aspect))*180/Math.PI
      $('#position').setAttribute('aria-valuetext',Math.abs(camera.position.x)+' m '+(camera.position.x<0?'left':'right')+' of centre')
    } else if(aisle) {
      front.position.set(0,1.64,1+Math.max(1.40,1.97/aspect)/Math.tan(front.fov*Math.PI/360))
    } else if (!open&&!plan) {
      const s=id==='school'?-1:1
      focus.set(s*1.69,1.32,.085)
      camera.position.set(-s*1.57,1.46,.10)
      camera.fov=2*Math.atan(Math.max(1.21,1.04/aspect)/3.26)*180/Math.PI
    } else {
      const extent=plan?Math.max(1.43,2.14/aspect):Math.max(2.10,2.36/aspect)
      Object.assign(ortho,{left:-extent*aspect,right:extent*aspect,top:extent,bottom:-extent,zoom:1})
      if(plan) {
        focus.set(0,0,0)
        camera.position.set(0,9,.0001)
      } else {
        camera.position.set(-4.8,5.4,7.4)
      }
    }
    camera.updateProjectionMatrix()
    dims.visible=plan
    controls=new OrbitControls(camera,renderer.domElement)
    controls.target.copy(focus)
    controls.enablePan=false
    controls.enableRotate=aisle||open
    controls.minZoom=.65
    controls.maxZoom=3
    controls.minDistance=1.85
    controls.maxDistance=aisle?Math.max(22,front.position.z*1.5):6
    controls.enableZoom=id!=='walk'
    controls.minPolarAngle=.01
    controls.maxPolarAngle=Math.PI/2
    controls.minAzimuthAngle=-Math.PI/2
    controls.maxAzimuthAngle=Math.PI/2
    controls.update()
    controls.addEventListener('change',()=>draw())
    $('nav').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn.id===id))
    $('#hint').textContent=hints[id]
    draw(true)
  }

  for(const id in hints)$('#'+id).onclick=()=>view(id)
  const sheet=$('#sheet')
  let design='split'
  for(const id of ['split','original']){
    $('#'+id).onclick=()=>{
      if(id===design)return
      design=id
      const split=id==='split'
      $('#original').setAttribute('aria-pressed',String(!split))
      $('#split').setAttribute('aria-pressed',String(split))
      stand.useDesign(split)
      for(const key of ['header','laptop','invitation']){
        sheet.querySelector('[value="'+key+'"]').hidden=!split
        if(!split && sheet.value===key)sheet.value='back'
      }
      draw(true)
    }
  }
  $('#position').oninput=()=>view('walk')
  $('#save').onclick=()=>{
    const canvas=renderer.domElement
    save(paint(canvas.width,canvas.height,'#f3f1fc',c=>c.drawImage(canvas,0,0)),design+'-'+mode)
  }
  const edit=$('#edit')
  function toggle(){
    edit.hidden=!edit.hidden
    $('#settings').setAttribute('aria-expanded',String(!edit.hidden))
  }
  $('#settings').onclick=$('#edit .close').onclick=toggle
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!edit.hidden&&!$('dialog').open)toggle()
  })
  const angle=$('#angle')
  angle.value=defaultAngle
  function rotate() {
    const n=Number(angle.value)
    $('#degrees').value=Math.abs(n)+'° '+(n>0?'left':n<0?'right':'ahead')
    stand.turn(n)
    draw(true)
  }
  angle.oninput=rotate
  $('#credit').onchange=e=>{stand.useLogo(e.target.value);draw()}
  $('#number').oninput=e=>{stand.number(e.target.value.trim());draw()}
  $('#drawn').onchange=e=>{stand.back.visible=e.target.checked;draw()}
  $('#fascia').onchange=()=>draw(true)
  const dialog=$('dialog')
  // A copy, so the picture the textures use is never moved into the page. A
  // cloned canvas is empty, so a drawn sheet is painted onto its copy.
  function proof() {
    const picture=stand.images[sheet.value], copy=picture.cloneNode()
    if(picture instanceof HTMLCanvasElement)copy.getContext('2d').drawImage(picture,0,0)
    $('#paper').replaceChildren(copy)
  }
  $('#art').onclick=()=>{proof();dialog.showModal()}
  sheet.onchange=proof
  $('dialog .close').onclick=()=>dialog.close()
  $('#download').onclick=()=>save(stand.images[sheet.value],design+'-'+sheet.value)
  window.addEventListener('resize',()=>view(mode))
  view('aisle')
  rotate()
  document.body.classList.add('ready')
}
init().catch(error=>{
  console.error(error)
  $('#status').textContent='Could not display the model. Open this file in a WebGL 2 browser with hardware acceleration enabled.'
})
