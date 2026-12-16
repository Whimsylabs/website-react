import * as T from 'three';
import { group,box,oval,bar,drum,lit,bake,decal,randomSequence } from './shapes.js';
import { exhibits } from './exhibits.js';

const oak='#49392e', walnut='#342722', trim='#745440', brass='#c79b58';
const stations = [-2.9,0,2.9];
const daylight='#fff7d6';

function arch(g,x,y,z,r,w,c) {
  const a=group(g,x,y,z);
  const curve=new T.Mesh(new T.TorusGeometry(r,w,7,40,Math.PI));
  curve.userData.paint=c;
  a.add(curve);
  return a;
}

function room(g,kit) {
  const rand=randomSequence(52);
  for(let i=-26;i<=25;i++) {
    const color=['#ba8159','#c99561','#cd9b6c','#c38c63'][Math.floor(rand()*4)];
    box(g,color,i*.481,-.116,-1,.478,.222,12);
    box(g,color,i*.481,-.116,11,.478,.222,12);
    box(g,color,i*.481,-.116,26,.478,.222,18);
  }
  box(g,walnut,0,1,-4.65,36,2,.55);
  // Portrait screens also see the gallery above the arch.
  box(g,oak,0,19,-4.65,48,25,.55);
  for(let j=-1;j<=1;j++) {
    kit.add(g,'shelves',j*7.84,6.52,-3.86,5.198,{Wood:oak,NewBooks:'#908075'});
  }
  for(const y of [6.8,7.91,11.72,12.18,14.89]){
    box(g,trim,0,y,-2.88,36,.121,.312);
    box(g,walnut,0,y+.092,-2.88,36,.064,.367);
  }
  for(let j=-24;j<=24;j++) box(g,oak,j*.481,7.34,-2.877,.054,1.131,.087);
  for(const s of [-1,1]){
    const x=s*3.898;
    box(g,walnut,x,10.43,-2.961,.431,7.23,.585);
    box(g,brass,x,8.2,-2.959,.488,.094,.624);
    box(g,trim,x,11.425,-2.967,.55,.257,.636);
  }
  for(let i=-5;i<=5;i++) {
    const x=i*3.38;
    box(g,oak,x,3.34,-4.1,.213,7.67,.56);
    for(let j=1;j<5;j++) box(g,trim,x+j*.677,4.22,-4.12,.04,5.22,.111);
    for(let j=1;j<7;j++) box(g,oak,x+1.69,1.43+j*.782,-4.12,3.38,.043,.098);
    box(g,trim,x,6.8,-3.98,.48,.161,.79);
  }
  box(g,oak,0,7,-3.95,36,.33,.55);
  for(const s of [-1,1]) {
    // The bookcases and trailing leaves are the meshes from the Magic Lab.
    kit.add(g,'shelves',s*4.18,.001,-2.991,5.198,{Wood:oak, NewBooks:'#c3b6a5'});
    kit.add(g,'shelves',s*11.975,.001,-2.991,5.198,{Wood:oak, NewBooks:'#b3a69a'});
    box(g,walnut,s*4.218,5.198,-2.913,8.07,.171,.81);
    for(let j=0;j<3;j++) {
      kit.add(g,'ivy',s*(1.99+j*3.79),4.16+j*.081,-2.46,1.44+j*.21,{base:'#95bf7f'},s*.05);
    }
    for(let j=0;j<2;j++) {
      const x=s*(5.09+3.15*j);
      box(g,walnut,x,3.26,-1.675,.362,6.52,.474);
      box(g,trim,x,3.16,-1.413,.237,6.228,.056);
      for(const y of [.148,.41,4.81,5.045,6.11]) {
        box(g,oak,x,y,-1.642,.527,.181,.67);
        box(g,brass,x,y+.096,-1.642,.532,.023,.677);
      }
    }
    for(const r of [1.44,1.55]) arch(g,6.647*s,3.98,-1.674,r,.067,oak);
    kit.add(g,'pot',5.56*s,0,.51,.771);
    kit.add(g,'plant',5.56*s,.644,.51,1.01,{base:'#abd798'},-.674*s);
  }
  box(g,oak,0,6.39,-1.63,32,.271,.526);
  for(const y of [6.188,6.589]) box(g,trim,0,y,-1.645,32,.119,.68);
  // Oak arch and diagonal lattice over the station.
  const archGroup=group(g,0,4.8,-1.576);
  archGroup.scale.y=.315;
  arch(archGroup,0,0,0,5.084,.266,oak);
  arch(archGroup,0,-.34,.01,5.016,.056,brass);
  for(let j=-13;j<=13;j++) {
    const h=Math.sqrt(Math.max(0,1-(j/13)**2))*1.216;
    for(const side of [-1,1]) bar(g,trim,[j*.385,4.892,-1.813],[j*.385+h*side,4.892+h,-1.813],.037);
  }
  box(g,walnut,0,4.85,-1.537,10.205,.163,.27);
  box(g,trim,0,4.728,-1.54,10.29,.083,.308);
  for(const s of [-1,1]) {
    kit.add(g,'ivy',s*3.721,3.83,-1.241,1.34,{base:'#abd58b'},s*.049);
  }
}

function signage(g,kit,makeCanvas) {
  // Two pointed pennants in the original deep plum, framing the three stations.
  for(const s of [-1,1]) {
    const x=s*5.942, y=3.202;
    const cloth=new T.Shape();
    cloth.moveTo(-.73,1.104);cloth.lineTo(.73,1.104);cloth.lineTo(.73,-.679);
    cloth.lineTo(0,-1.123);cloth.lineTo(-.73,-.679);cloth.closePath();
    const flag=new T.Mesh(new T.ShapeGeometry(cloth),new T.MeshBasicMaterial({color:'#190022'}));
    flag.position.set(x,y,-1.08);
    g.add(flag);
    bar(g,brass,[x-.842,y+1.156,-1.068],[x+.842,y+1.156,-1.068],.047);
    decal(g,kit.maps.banner.image,x,y+.254,-1.066,1.46,1.168);
  }
  box(g,walnut,0,2.356,-2.083,3.338,4.708,.309);
  for(let i=-6;i<=6;i++) box(g,i%2?'#493429':'#4a382f',i*.248,2.354,-1.908,.242,4.701,.045);
  for(const s of [-1,1]) box(g,trim,1.652*s,2.381,-1.781,.11,4.718,.24);
  box(g,walnut,0,4.142,-1.065,5.406,1.099,.17,.072);
  box(g,brass,0,4.142,-.958,5.275,.974,.082,.037);
  box(g,'#200f2e',0,4.142,-.902,5.21,.908,.066,.031);
  const logo=makeCanvas(1536,256), pen=logo.getContext('2d');
  pen.font='bold 223px "Trebuchet MS", Arial, sans-serif';
  pen.textAlign='center';
  pen.fillStyle='#ffffff';
  pen.fillText('WhimsyLabs',768,201,1480);
  decal(g,logo,0,4.163,-.859,4.43,.732);
  for(const x of [-2.426,2.426]) oval(g,brass,x,4.142,-.857,.048);
}

function benches(g,kit) {
  box(g,walnut,0,.639,.53,9.452,1.278,1.633);
  box(g,oak,0,.132,.541,9.577,.119,1.737);
  box(g,'#ad9586',0,1.289,.611,9.749,.083,1.904,.022);
  box(g,'#e2ded4',0,1.361,.611,9.766,.098,1.913,.028);
  for(const x of stations) {
    for(const y of [.362,.705,1.049]) {
      box(g,oak,x,y,1.393,2.756,.309,.111,.018);
      box(g,'#523c30',x,y,1.451,2.55,.198,.017);
      for(const dx of [-.84,.84]) {
        box(g,'#161721',x+dx,y,1.482,.292,.049,.04,.012);
        for(const s of [-1,1]) box(g,'#1f2029',x+dx+s*.12,y-.007,1.46,.027,.046,.087);
      }
    }
    for(const s of [-1,1]) box(g,'#3b2b24',x+1.431*s,.69,1.401,.071,1.078,.144);
  }
  for(const s of [-1,1]) {
    const shelf=group(g,s*3.235,0,-1.39);
    box(shelf,walnut,0,1.744,-.417,2.72,3.496,.09);
    for(const k of [-1,1]) box(shelf,oak,k*1.345,1.744,0,.114,3.5,.913);
    for(let i=0;i<3;i++) {
      const y=1.36+i*.687;
      box(shelf,oak,0,y,0,2.703,.087,.81);
      for(let j=0;j<6;j++) {
        if((i===1 && j<3) || (j===4 && !i)) continue;
        const x=(j-2.49)*.417, h=.23+((i*7+j*3)%5)*.037;
        const bottle=i===1?'#2e6771':j%3 ? '#804129':'#9b532a';
        drum(shelf,bottle,x,y+.051+h*.5,0,.133,h);
        drum(shelf,bottle,x,y+.068+h,0,.133,.051,.062);
        drum(shelf,'#211f23',x,y+.139+h,0,.064,.096);
        drum(shelf,'#e0d4be',x,y+.049+h*.52,0,.136,h*.47);
        box(shelf,'#786b58',x,y+.057+h*.52,.138,.136,.014,.004);
      }
    }
    box(shelf,oak,0,3.432,0,2.78,.115,.93);
    box(shelf,brass,0,3.438,.459,2.79,.019,.034);
    // Bench task light.
    lit(box(shelf,daylight,0,3.363,.291,2.527,.022,.113));
    kit.add(g,'pot',s*4.352,1.41,.386,.312);
    kit.add(g,'plant',s*4.352,1.665,.406,.396,{base:'#b8d98c'},s*.38);
  }
  kit.add(g,'rack',-1.839,1.41,.716,.361,{base:'#745439'},Math.PI/2);
  for(let i=0;i<5;i++) {
    const x=-2.17+i*.166;
    kit.add(g,'tube',x,1.45,.716,.471,'glass');
    drum(g,['#2bbbb9','#f3a53d','#cf4d68','#4a9ee1','#aa66d6'][i],x,1.61,.716,.04,.267);
  }
  bake(g);
}

// Contact shadows keep the equipment grounded without shadow-map passes.
function shadows(root,makeCanvas) {
  const canvas=makeCanvas(128,128), ctx=canvas.getContext('2d');
  const gradient=ctx.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'#100817');
  gradient.addColorStop(.62,'#1008179f');
  gradient.addColorStop(1,'#10081700');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,128,128);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  const shadow=(x,y,z,w,d,opacity)=>{
    const plane=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({
      map, transparent:true, opacity, depthWrite:false
    }));
    plane.position.set(x,y,z);
    plane.rotation.x=-Math.PI/2;
    plane.renderOrder=-2;
    root.add(plane);
  };
  shadow(.19,0,.28,13.4,5,.68);
  for(const s of [-1,1]){
    shadow(5.56*s,.003,.53,1.86,1.43,.48);
    shadow(4.352*s,1.412,.36,.85,.68,.41);
  }
  shadow(-2.988,1.412,.795,2.135,1.38,.63);
  shadow(-1.841,1.412,.69,1.37,.49,.48);
  shadow(.099,1.412,.668,2.92,1.76,.68);
  shadow(2.941,1.412,.791,3.03,1.44,.66);
}

export function createScene(makeCanvas,kit) {
  const scene = new T.Scene();
  const base = group(scene);
  room(base,kit);
  signage(base,kit,makeCanvas);
  benches(base,kit);
  shadows(base,makeCanvas);
  const parts = exhibits(scene,kit,makeCanvas);
  const targets=stations.map(x=>new T.Vector3(x,.72,1.506));
  return {scene,targets,...parts};
}

export function compose(cam,w,h,focus,angle=0) {
  const compact = (w<740 && h>540) || w/h<1.08;
  const {zoom,x,y,z}=focus;
  const radius=Math.max(8.56,(w/h<.9?11.8:13.73)*h/w)/(2*Math.tan(cam.fov*Math.PI/360));
  const distance=T.MathUtils.lerp(radius,compact?Math.max(10.3,5.44*h/w):Math.max(6.6,9.2*h/w),zoom);
  cam.aspect=w/h;
  cam.clearViewOffset();
  cam.position.set(x+Math.sin(angle)*distance,y+distance*.177,z+Math.cos(angle)*distance);
  cam.lookAt(x,y,z);
  if(compact) cam.setViewOffset(w,h,0,Math.round(h*.223*zoom),w,h);
  else cam.setViewOffset(w,h,Math.round(Math.min(448,w*.42)*.51*zoom),0,w,h);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
}

export const views = [
  {zoom:0,x:0,y:2.41,z:0},
  {zoom:1,x:-2.9,y:2.52,z:.88},
  {zoom:1,x:0,y:2.46,z:.7},
  {zoom:1,x:2.9,y:2.25,z:.88}
];

// Match the apparatus overlay exactly to the pre-rendered room behind it.
export function stationCamera(view,width=860,height=700) {
  const camera=new T.PerspectiveCamera(29,1,.1,120);
  compose(camera,width,height,views[view]);
  camera.clearViewOffset();
  camera.zoom=view===1 ? 1.37 : 1.56;
  camera.updateProjectionMatrix();
  return camera;
}
