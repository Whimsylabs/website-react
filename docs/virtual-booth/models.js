import * as T from 'three';

function decode(text,Type) {
  const data=atob(text);
  const bytes=Uint8Array.from(data,c=>c.charCodeAt(0));
  return new Type(bytes.buffer);
}

function makePart(part,images,kind) {
  const geo=new T.BufferGeometry();
  const position=decode(part.position,Float32Array);
  const normals=decode(part.normal,Int8Array);
  const palette=part.color && decode(part.color,Uint8Array);
  const glass=kind==='glass';
  const colors=new Float32Array(position.length);
  const c=new T.Color();
  const opacity=[];
  for(let i=0;i<position.length;i+=3) {
    const x=normals[i]/127,y=normals[i+1]/127,z=normals[i+2]/127;
    const sun=Math.max(0,-.4*x+.8*y+.4*z);
    if (palette) {
      c.setRGB(palette[i]/255,palette[i+1]/255,palette[i+2]/255,T.SRGBColorSpace);
    } else if (glass) {
      const shine=Math.max(0,1-Math.abs(x+.56)*6)*.8;
      const edge=Math.max(0,1-Math.abs(z));
      c.setRGB(.52+shine,.77+shine,.96+shine);
      opacity.push(Math.min(.96,.07+.62*edge**3+shine));
    } else {
      c.setScalar(.59+.17*y+.51*sun);
    }
    c.toArray(colors,i);
  }
  geo.setIndex(new T.BufferAttribute(decode(part.index,Uint16Array),1));
  geo.setAttribute('position',new T.BufferAttribute(position,3));
  if(glass) {
    const rgba=new Float32Array(opacity.length*4);
    for(let i=0;i<opacity.length;i++) rgba.set([...colors.subarray(3*i,3*i+3),opacity[i]],4*i);
    geo.setAttribute('color',new T.BufferAttribute(rgba,4));
  } else geo.setAttribute('color',new T.BufferAttribute(colors,3));
  if(part.uv) geo.setAttribute('uv',new T.BufferAttribute(decode(part.uv,Float32Array),2));
  const map=images[part.texture]||null;
  const mat=new T.MeshBasicMaterial({
    map, vertexColors:true, alphaTest:map?.image ? .42 : 0,
    side:map ? T.DoubleSide : T.FrontSide, transparent:glass, depthWrite:!glass
  });
  const obj=new T.Mesh(geo,mat);
  obj.name=part.mat;
  return obj;
}

function rig(mesh,part,pivot) {
  const pos=mesh.geometry.attributes.position;
  const rest=pos.array.slice(),blink=decode(part.blink,Float32Array),head=decode(part.head,Uint8Array);
  const p=new T.Vector3(),q=new T.Vector3(),centre=new T.Vector3(...pivot);
  const rotation=new T.Quaternion();
  // The original Head bone weights and Blink blend shape share the same rest pose.
  return (yaw,tilt,closed)=>{
    rotation.setFromEuler(new T.Euler(0,yaw,tilt));
    for(let i=0;i<pos.count;i++) {
      if(!head[i]) continue;
      p.fromArray(rest,i*3);
      if(closed) p.addScaledVector(q.fromArray(blink,i*3),closed);
      q.copy(p).sub(centre).applyQuaternion(rotation).add(centre);
      p.lerp(q,head[i]/255).toArray(pos.array,3*i);
    }
    pos.needsUpdate=true;
  };
}

export async function modelKit({meshes,images},load,makeCanvas) {
  const maps={};
  await Promise.all(Object.entries(images).map(async ([id,src])=>{
    const img=await load(src);
    const canvas=makeCanvas(img.width,img.height);
    canvas.getContext('2d').drawImage(img,0,0);
    const texture=new T.CanvasTexture(canvas);
    texture.colorSpace=T.SRGBColorSpace;
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    texture.anisotropy=4;
    maps[id]=texture;
  }));
  const templates=new Map();
  function add(parent,id,x,y,z,h,paint={},turn=0) {
    const info=meshes[id], g=new T.Group();
    g.name=id;
    g.scale.setScalar(h);
    g.position.set(x,y,z);
    g.rotation.y=turn;
    parent.add(g);
    info.parts.forEach((part,index)=>{
      const key=id+'-'+index+'-'+(paint==='glass'?'glass':'solid');
      if(!templates.has(key)) templates.set(key,makePart(part,maps,paint));
      const mesh=templates.get(key).clone();
      mesh.material=mesh.material.clone();
      if(paint!=='glass') mesh.material.color.set(paint[part.mat]||paint.base||'#ffffff');
      if(info.pivot) {
        mesh.geometry=mesh.geometry.clone();
        g.pose=rig(mesh,part,info.pivot);
      }
      g.add(mesh);
    });
    return g;
  }
  return {add,maps};
}
