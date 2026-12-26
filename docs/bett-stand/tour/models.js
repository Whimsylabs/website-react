import * as T from 'three';

function decode(text,Type) {
  const data=atob(text);
  const bytes=Uint8Array.from(data,c=>c.charCodeAt(0));
  return new Type(bytes.buffer);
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

// Use only the original Whimsycat mesh, colour atlas, blink and bone weights.
export function modelKit({meshes}) {
  const info=meshes.cat
  const parts=info.parts.map(part=>{
    const geo=new T.BufferGeometry()
    geo.setIndex(new T.BufferAttribute(decode(part.index,Uint16Array),1))
    geo.setAttribute('position',new T.BufferAttribute(decode(part.position,Float32Array),3))
    geo.setAttribute('normal',new T.BufferAttribute(decode(part.normal,Int8Array),3,true))
    const rgb=decode(part.color,Uint8Array)
    const palette=new Float32Array(rgb.length)
    for(let i=0;i<rgb.length;i+=3){
      new T.Color().setRGB(rgb[i]/255,rgb[i+1]/255,rgb[i+2]/255,T.SRGBColorSpace).toArray(palette,i)
    }
    geo.setAttribute('color',new T.BufferAttribute(palette,3))
    return geo
  })
  function add(parent,x,y,z,h,turn) {
    const cat=new T.Group()
    cat.position.set(x,y,z)
    cat.rotation.y=turn
    cat.scale.setScalar(h)
    const poses=parts.map((geo,i)=>{
      const mesh=new T.Mesh(geo.clone(),new T.MeshStandardMaterial({vertexColors:true,roughness:.63}))
      cat.add(mesh)
      return rig(mesh,info.parts[i],info.pivot)
    })
    cat.pose=(...args)=>poses.forEach(pose=>pose(...args))
    parent.add(cat)
    return cat
  }
  return {add}
}
