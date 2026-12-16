// Build-time only. Read the Unity sources in place. No copy of the FBXs in the website.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import * as T from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const project = process.env.WHIMSY_UNITY || fileURLToPath(new URL('../../../Whimsylabs-Main/', import.meta.url));
const path = file => resolve(project,'Assets',file);
const magic = 'Laboratories/Magic Lab/';
const files = {
  '3D models/Whimsycat': { cat:['Whimsycat'] },
  '3D models/Glassware/ErlenFlask': { flask:['Erlen1001'] },
  '3D models/Glassware/Burette/Burette_glass': {
    burette:['GlassTop_LOD0','GlassCenter_LOD0','GlassBottom_LOD0'],
    fill:['Liquid_LOD0','LiquidBottom_LOD0']
  },
  '3D models/Glassware/Burette/Burette_tap': { tap:['Tap_LOD0'] },
  '3D models/Circuitry/Bulb': { bulb:['Filament_Bulb_LOD0'] },
  '3D models/Equipment/Test_tubes_and_rack': { rack:['Test_tube_rack_LOD0'], tube:['Test_tube_LOD0'] },
  [magic+'FBX/Furniture']: { shelves:['Bookcase_Large'], pot:['Pot_LOD_1'] },
  [magic+'FBX/Plants']: { plant:['Monstera_LOD_1'], ivy:['Ivy_Plain_LOD_1'] }
};
const zUp = new Set(['shelves','pot','tube','rack']);
const mapped = { NewBooks:'books', 'Leaves 1':'ivy', 'Leaves 2':'leaf', 'Metal Clay':'clay' };
const textures = {
  banner:['WhimsyCat',650], books:['NEW_Books',640],
  ivy:['Leaves',384], leaf:['Leaves2',384], clay:['Lab Metal and Clay',256]
};
const encode = array => Buffer.from(array.buffer,array.byteOffset,array.byteLength).toString('base64');

function readModel(file) {
  const b = readFileSync(path(file+'.fbx'));
  // Texture references in Unity are resolved by the prefab, not the FBX import path.
  const prev = T.TextureLoader.prototype.load;
  const oldWindow = globalThis.window;
  globalThis.window ??= { innerWidth:1280, innerHeight:720, URL };
  T.TextureLoader.prototype.load = () => new T.Texture();
  try {
    const model = new FBXLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
    model.updateMatrixWorld(true);
    return model;
  } finally {
    T.TextureLoader.prototype.load = prev;
    if (oldWindow === undefined) delete globalThis.window;
  }
}

function addCatChannels(mesh, geometry, linear, transform) {
  const blink = mesh.geometry.morphAttributes.position[mesh.morphTargetDictionary.Blink].clone();
  blink.applyMatrix3(linear);
  geometry.setAttribute('blink',blink);
  const { skinIndex, skinWeight } = mesh.geometry.attributes;
  const head = mesh.skeleton.bones.find(b => b.name==='Head');
  const weights = new Float32Array(blink.count);
  for(let i=0;i<weights.length;i++) {
    for(let j=0;j<4;j++) {
      const bone = mesh.skeleton.bones[skinIndex.getComponent(i,j)];
      if (bone === head || bone.parent === head) weights[i] += skinWeight.getComponent(i,j);
    }
  }
  geometry.setAttribute('head',new T.Float32BufferAttribute(weights,1));
  return head.getWorldPosition(new T.Vector3()).applyMatrix4(transform).toArray();
}

function packModel(scene,id,names,atlas) {
  const rotate = new T.Matrix4().makeRotationX(zUp.has(id) ? -Math.PI/2 : 0);
  const bounds = new T.Box3(), meshes = names.map(name => {
    const mesh = scene.getObjectByName(name);
    if(!mesh?.isMesh) throw Error('Missing FBX mesh '+name);
    const matrix = new T.Matrix4().multiplyMatrices(rotate,mesh.matrixWorld);
    const geo = mesh.geometry.clone().applyMatrix4(matrix);
    bounds.union(new T.Box3().setFromBufferAttribute(geo.attributes.position));
    return {mesh,geo};
  });
  const centre = bounds.getCenter(new T.Vector3());
  const size = bounds.getSize(new T.Vector3());
  const height = size.y;
  const normalise = new T.Matrix4().makeScale(1/height,1/height,1/height)
    .multiply(new T.Matrix4().makeTranslation(-centre.x,-bounds.min.y,-centre.z));
  const data = { aspect:size.x/height, depth:size.z/height, parts:[] };
  for(const {mesh,geo} of meshes) {
    geo.applyMatrix4(normalise);
    const source = new T.BufferGeometry();
    const {position,normal,uv} = geo.attributes;
    source.setAttribute('position',position);
    source.setAttribute('normal',normal);
    if (id==='cat') {
      const linear = new T.Matrix3().setFromMatrix4(normalise.clone().multiply(mesh.matrixWorld));
      data.pivot = addCatChannels(mesh,source,linear,normalise);
      const colours = new Uint8Array(position.count*3);
      for(let i=0;i<position.count;i++) {
        const index = 4*(Math.floor(uv.getX(i)*atlas.width)+Math.floor((1-uv.getY(i))*atlas.height)*atlas.width);
        colours.set(atlas.data.subarray(index,index+3),i*3);
      }
      source.setAttribute('color',new T.Uint8BufferAttribute(colours,3,true));
    }
    const materials = [mesh.material].flat().map(m => m.name);
    if(materials.some(name=>mapped[name])) source.setAttribute('uv',uv);
    const g=mergeVertices(source,0.00001);
    const groups=geo.groups.length ? geo.groups : [{start:0,count:position.count,materialIndex:0}];
    const index=g.getIndex().array;
    for(const k of new Set(groups.map(group=>group.materialIndex))) {
      const faces = groups.filter(s=>s.materialIndex===k).flatMap(s=>Array.from(index.subarray(s.start,s.start+s.count)));
      const mat=materials[k];
      const part = { mat, texture:mapped[mat], index:encode(Uint16Array.from(faces)) };
      const attrs=g.attributes;
      for(const key of ['position','normal','uv','blink','head','color']) {
        if(!attrs[key]) continue;
        const a=attrs[key].array;
        if(key==='normal') part.normal=encode(Int8Array.from(a,n=>Math.round(n*127)));
        else if(key==='head') part.head=encode(Uint8Array.from(a,n=>Math.round(n*255)));
        else if(key==='color') part.color=encode(a);
        else part[key]=encode(a);
      }
      data.parts.push(part);
    }
  }
  return data;
}

async function texture(source,width) {
  const img=await loadImage(path(source));
  const w=width||img.width, h=Math.round(w*img.height/img.width);
  const canvas=createCanvas(w,h);
  canvas.getContext('2d').drawImage(img,0,0,w,h);
  return canvas;
}

export async function collect() {
  const colors=await texture('Textures/Color_schemes.png');
  const atlas=colors.getContext('2d').getImageData(0,0,colors.width,colors.height);
  const meshes={}, images={};
  for (const [file,models] of Object.entries(files)) {
    const scene=readModel(file);
    for(const [id,names] of Object.entries(models)) meshes[id]=packModel(scene,id,names,atlas);
  }
  for(const [id,[name,width]] of Object.entries(textures)) {
    const canvas=await texture(magic+'Textures/'+name+'.png',width);
    images[id]=canvas.toDataURL('image/webp',0.9);
  }
  const face=(await texture('Textures/UI/WhimsycatFace.png',128)).toDataURL('image/png');
  return {meshes,images,face};
}
