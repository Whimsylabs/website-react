// Generate the no-WebGL view from exactly the same geometry as the interactive scene.
import * as T from 'three';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {modelKit} from './models.js';
import {createScene,compose,views,stationCamera} from './pavilion.js';
import {paintSky} from './sky.js';
import {display} from './exhibits.js';
import {reading} from './activities.js';

export async function poster(pack,width=1800,height=1100,view=0) {
  const kit=await modelKit(pack,loadImage,createCanvas);
  const {scene}=createScene(createCanvas,kit);
  return render(scene,width,height,view);
}

export async function illustrations(pack) {
  const kit=await modelKit(pack,loadImage,createCanvas);
  const parts=createScene(createCanvas,kit);
  const shots={};
  const take=view=>render(parts.scene,860,700,view,true).toDataURL('image/webp',.86);
  shots.cat=take(2);
  for(const volume of [2400,2435,2440]) {
    const {tint}=reading({volume});
    display(parts,tint,false,true);
    shots[tint]=take(1);
  }
  for(const parallel of [true,false]) for(const connected of [true,false]) {
    display(parts,'#d5f6ff',parallel,connected);
    shots[parallel+'-'+connected]=take(3);
  }
  parts.flask.rig.visible=false;
  return {stills:shots,room:take(1)};
}

function render(scene,width,height,view,centred=false) {
  const camera=centred ? stationCamera(view,width,height) : new T.PerspectiveCamera(29,1,.1,120);
  if(!centred) compose(camera,width,height,views[view],view ? 0 : .115);
  scene.updateMatrixWorld(true);
  const ctx=createCanvas(width,height).getContext('2d');
  paintSky(ctx.canvas);
  const frame=ctx.getImageData(0,0,width,height);
  const rgba=frame.data;
  const depth=new Float32Array(width*height).fill(1);
  const proj=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const vertices=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
  const rgb=new Uint8ClampedArray(4096);
  for(let i=0;i<4096;i++) rgb[i]=255*new T.Color(i/4095,0,0).convertLinearToSRGB().r;
  const channel=v=>rgb[Math.max(0,Math.min(4095,Math.round(v*4095)))];
  const queue=[];
  scene.traverseVisible(m=>{ if(m.isMesh) queue.push(m); });
  queue.sort((a,b)=>Number(a.material.transparent)-Number(b.material.transparent));
  for(const m of queue) {
    const mat=m.material, img=mat.map?.image;
    const tex=img?.getContext('2d').getImageData(0,0,img.width,img.height).data;
    const mvp=new T.Matrix4().multiplyMatrices(proj,m.matrixWorld);
    const {position,color,uv}=m.geometry.attributes;
    const idx=m.geometry.index;
    for(let i=0;i<(idx?.count??position.count);i+=3){
      for(let j=0;j<3;j++){
        const p=vertices[j],index=idx?idx.getX(i+j):i+j;
        p.fromBufferAttribute(position,index).applyMatrix4(mvp);
        p.x=(.5+p.x*.5)*width;p.y=(.5-p.y*.5)*height;
        p.u=uv?.getX(index);p.v=uv?.getY(index);
        p.r=mat.color.r*(color?.getX(index)??1);
        p.g=mat.color.g*(color?.getY(index)??1);
        p.b=mat.color.b*(color?.getZ(index)??1);
        p.opacity=mat.opacity*(color?.itemSize===4?color.getW(index):1);
      }
      const [a,b,c]=vertices;
      const den=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
      if(Math.abs(den)<.000001 || (den>0 && mat.side===T.FrontSide))continue;
      const x0=Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x))), x1=Math.min(width-1,Math.floor(Math.max(a.x,b.x,c.x)));
      const y0=Math.max(0,Math.ceil(Math.min(a.y,b.y,c.y))), y1=Math.min(height-1,Math.floor(Math.max(a.y,b.y,c.y)));
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const u=((b.y-c.y)*(x-c.x)+(c.x-b.x)*(y-c.y))/den;
        if(u<0)continue;
        const v=((c.y-a.y)*(x-c.x)+(a.x-c.x)*(y-c.y))/den,w=1-u-v;
        if(v<0||w<0) continue;
        const z=u*a.z+v*b.z+w*c.z,pixel=y*width+x;
        if(z>=depth[pixel]||z<-1)continue;
        let red=channel(a.r*u+b.r*v+c.r*w), green=channel(a.g*u+b.g*v+c.g*w), blue=channel(a.b*u+b.b*v+c.b*w);
        let mask=1;
        if(tex){
          const sx=u*a.u+v*b.u+w*c.u, sy=u*a.v+v*b.v+w*c.v;
          const tx=Math.round((sx-Math.floor(sx))*(img.width-1));
          const ty=Math.round((1-sy+Math.floor(sy))*(img.height-1));
          const offset=(ty*img.width+tx)*4;
          if(tex[offset+3]<255*mat.alphaTest)continue;
          if(mat.transparent) mask=tex[offset+3]/255;
          red*=tex[offset]/255;green*=tex[offset+1]/255;blue*=tex[offset+2]/255;
        }
        if(mat.depthWrite)depth[pixel]=z;
        const alpha=mask*(u*a.opacity+v*b.opacity+w*c.opacity);
        rgba[pixel*4]=red*alpha+(1-alpha)*rgba[pixel*4];
        rgba[pixel*4+1]=green*alpha+(1-alpha)*rgba[pixel*4+1];
        rgba[pixel*4+2]=blue*alpha+(1-alpha)*rgba[pixel*4+2];
      }
    }
  }
  ctx.putImageData(frame,0,0);
  return ctx.canvas;
}
