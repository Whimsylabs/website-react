import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

const finish = new T.MeshBasicMaterial({ vertexColors: true });
function shape(parent, geom, color, x, y, z) {
  const mesh = new T.Mesh(geom, finish);
  mesh.userData.paint = color;
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

export function box(parent, color, x,y,z, w,h,d, bevel = 0) {
  return shape(parent, bevel ? new RoundedBoxGeometry(w,h,d,1,bevel) :
    new T.BoxGeometry(w,h,d), color, x,y,z);
}

export function oval(parent, color, x,y,z, w,h=w,d=w) {
  const m = shape(parent, new T.SphereGeometry(1,22,14), color, x,y,z);
  m.scale.set(w,h,d);
  return m;
}

export function drum(parent, color, x,y,z, r,h, top=r, sides=36) {
  return shape(parent, new T.CylinderGeometry(top,r,h,sides), color, x,y,z);
}

export function bar(parent, color, start, end, radius) {
  const p = new T.Vector3(...start), q = new T.Vector3(...end);
  const m = drum(parent, color, ...p.clone().lerp(q,.5).toArray(), radius, p.distanceTo(q),radius,10);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0), q.sub(p).normalize());
  return m;
}

export function tubing(parent, color, points, radius) {
  const curve = new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  return shape(parent, new T.TubeGeometry(curve,points.length*5,radius,10,false),color,0,0,0);
}

export function decal(parent, canvas, x,y,z,w,h) {
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const mesh = new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,alphaTest:.45}));
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}

// Shade static parts once, then combine their triangles. Hinges, moving eyes,
// and other independently animated pieces stay in their own coordinate systems.
export function bake(parent) {
  const chunks = [];
  const key = new T.Vector3(-.48,.82,.48).normalize();
  const rim = new T.Vector3(.8,.4,-.4).normalize();
  const n = new T.Vector3(), p = new T.Vector3(), c = new T.Color();
  const warm = new T.Color(0xffc688), cold = new T.Color(0x93b6dd);
  parent.updateWorldMatrix(true,true);
  const inverse = parent.matrixWorld.clone().invert();
  const meshes = [];
  parent.traverse(m=>{ if(m.userData.paint) meshes.push(m); });
  for(const m of meshes) {
    const source = m.geometry;
    const geo = source.index ? source.toNonIndexed() : source;
    geo.applyMatrix4(m.matrixWorld);
    const base = new T.Color(m.userData.paint);
    const colors = new Float32Array(geo.attributes.position.count*3);
    for(let i=0;i<colors.length/3;i++){
      n.fromBufferAttribute(geo.attributes.normal,i);
      p.fromBufferAttribute(geo.attributes.position,i);
      const lambert = Math.max(0,n.dot(key));
      const edge = Math.max(0,n.dot(rim));
      const ambient = .56 + .11*n.y;
      const wash = Math.max(0,1 - Math.abs(p.y-3.42)*.66) * Math.max(0,1-(p.z+1.6)*.55);
      c.copy(base).multiplyScalar(ambient+.58*lambert+.25*edge);
      c.r *= .9+.17*lambert;
      c.b *= .98;
      const bounce = .006*edge + .003*(1-lambert);
      c.r += warm.r*wash*.028+cold.r*bounce;
      c.g += warm.g*wash*.028+cold.g*bounce;
      c.b += warm.b*wash*.028+cold.b*bounce;
      if(m.userData.glow) c.copy(base);
      c.toArray(colors,3*i);
    }
    geo.setAttribute('color',new T.BufferAttribute(colors,3));
    geo.deleteAttribute('normal');
    geo.deleteAttribute('uv');
    geo.applyMatrix4(inverse);
    chunks.push(geo);
    m.removeFromParent();
    source.dispose();
  }
  const result = new T.Mesh(mergeGeometries(chunks),finish);
  parent.add(result);
  chunks.forEach(c=>c.dispose());
  return result;
}

export function lit(mesh) {
  mesh.traverse(m=>{ m.userData.glow=true; });
  return mesh;
}

export function randomSequence(seed) {
  return ()=> ((seed = Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
