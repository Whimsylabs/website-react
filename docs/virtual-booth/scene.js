import * as T from 'three';
import { createScene, compose, views } from './pavilion.js';
import { modelKit } from './models.js';
import { paintSky } from './sky.js';
import { reading } from './activities.js';
import { display } from './exhibits.js';

function makeCanvas(w,h) {
  const canvas=document.createElement('canvas');
  canvas.width=w;
  canvas.height=h;
  return canvas;
}
const load=src=>new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>resolve(img);
  img.onerror=reject;
  img.src=src;
});
const clamp=T.MathUtils.clamp;
const mix=T.MathUtils.lerp;

export async function mount(canvas,pack,visit,open,selection) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'});
  const camera=new T.PerspectiveCamera(29,1,.1,120);
  const kit=await modelKit(pack,load,makeCanvas);
  const {scene,mascot,flask,panel,targets}=createScene(makeCanvas,kit);
  const sky=makeCanvas(1000,800);
  paintSky(sky);
  scene.background=new T.CanvasTexture(sky);
  scene.background.colorSpace=T.SRGBColorSpace;
  const links=[...document.querySelectorAll('nav button')];
  const centres=views.slice(1).map(v=>new T.Vector3(v.x,v.y,v.z));
  let paused=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false;
  let w,h,frame,drag=null,angle=.115,orbit=.115,moved=false;
  let active=selection(),focus={...views[active]},start=focus,begin=-1000,startAngle=angle;
  let animation=0,last=0,dropTime=-1,look=0,stopped=false;
  if(active) angle=0;

  function request() {
    if(!frame && !stopped && !document.hidden) frame=requestAnimationFrame(draw);
  }
  function resize() {
    w=window.innerWidth;
    h=window.innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65,Math.sqrt(3000000/(w*h))));
    renderer.setSize(w,h,false);
    request();
  }
  const projected=new T.Vector3();
  function point(v) {
    projected.copy(v).project(camera);
    return {x:(projected.x+1)*w/2, y:(1-projected.y)*h/2};
  }
  function place() {
    targets.forEach((v,i)=>{
      const pos=point(v);
      links[i].style.setProperty('--x',pos.x+'px');
      links[i].style.setProperty('--y',pos.y+'px');
    });
  }
  function hit(x,y) {
    const unit=Math.min(h/8.56,w/(w/h<.9?11.8:13.73));
    const index=centres.findIndex(v=>{
      const pos=point(v);
      return Math.abs(pos.x-x)<1.31*unit && Math.abs(pos.y-y)<1.22*unit;
    });
    return index+1;
  }

  function draw(now) {
    frame=0;
    if(stopped || document.hidden) return;
    if(!paused && now-last<28 && !drag) { request();return; }
    const t=paused ? 1 : clamp((now-begin)/720,0,1);
    const easing=t*t*(3-2*t);
    if(!paused) animation+=Math.min((now-last)/1000,.06);
    last=now;
    focus={};
    for(const k of Object.keys(start)) focus[k]=mix(start[k],views[active][k],easing);
    angle=mix(startAngle,active?0:orbit,easing);
    compose(camera,w,h,focus,angle);
    if(!active) place();
    const blink=paused ? 0 : Math.max(0,1-Math.abs(animation%4.2-3.87)*10);
    const yaw=paused ? -.77 : -.77+.105*Math.sin(.89*animation)+look*.16;
    mascot.pose(yaw,paused ? .025 : .042*Math.cos(animation*1.35),blink);
    const dt=(now-dropTime)/310;
    flask.drop.visible=!paused && dropTime>0 && dt<1;
    if(flask.drop.visible) flask.drop.position.y=.869-.1*dt*dt;
    flask.tap.rotation.z=flask.drop.visible?Math.sin(dt*Math.PI)*.45:0;
    renderer.render(scene,camera);
    if(!paused) request();
  }

  function sync(action) {
    const sample=reading(visit.flask);
    const demo=!active && !visit.steps.length;
    display({flask,panel},demo?'#ffb2cc':sample.tint,visit.board.parallel,visit.board.connected);
    if(action==='drop'||action==='pair') dropTime=performance.now();
    request();
  }
  function focusOn(i) {
    start=focus;
    startAngle=angle;
    begin=performance.now();
    drag=null;
    active=i;
    canvas.style.cursor=active?'default':'grab';
    sync();
  }
  function turn(amount) {
    if(active) return;
    orbit=clamp(orbit+amount,-.34,.34);
    request();
  }
  canvas.addEventListener('pointerdown',e=>{
    if(active || !e.isPrimary || e.button!==0) return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,origin:orbit};
    moved=false;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    look=clamp(e.clientX/w*2-1,-1,1);
    if(active) return;
    if(drag && drag.id===e.pointerId) {
      moved ||= Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5;
      if(moved) orbit=clamp(drag.origin+(drag.x-e.clientX)/w,-.34,.34);
      canvas.style.cursor='grabbing';
      request();
    } else canvas.style.cursor=hit(e.clientX,e.clientY)?'pointer':'grab';
  });
  canvas.addEventListener('pointerup',e=>{
    if(!drag || drag.id!==e.pointerId) return;
    drag=null;
    const i=hit(e.clientX,e.clientY);
    canvas.style.cursor='grab';
    if(!moved && i) open(i);
  });
  canvas.addEventListener('pointercancel',()=>{drag=null;});
  const motion=document.querySelector('#motion');
  function updateButton() {
    motion.title=paused?'Play animation':'Pause animation';
    motion.setAttribute('aria-label',motion.title);
    motion.querySelector('use').setAttribute('href',paused?'#play':'#pause');
  }
  updateButton();
  motion.addEventListener('click',()=>{
    paused=!paused;
    dropTime=-1;
    updateButton();
    request();
  });
  window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',request);
  canvas.addEventListener('webglcontextlost',()=>{
    stopped=true;
  });
  resize();
  sync();
  cancelAnimationFrame(frame);
  last=-100;
  draw(performance.now());
  document.body.classList.remove('flat');
  return {sync,focusOn,turn};
}
