// Offline only. Extract selected visual parts from the art library, with no
// Unity project code, scenes, prefab data or original FBXs in the web build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LoadingManager, Texture, Vector3 } from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import canvas from '../docs/virtual-booth/node_modules/@napi-rs/canvas/index.js';

const project = process.argv[2];
if (!project) throw new Error('Pass the Unity project root');
const directory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/Components/miniLabs');
const atlas = await canvas.loadImage(path.join(project, 'Assets/Textures/Color_schemes.png'));
const ctx = canvas.createCanvas(atlas.width, atlas.height).getContext('2d');
ctx.drawImage(atlas, 0, 0);
const pixels = ctx.getImageData(0, 0, atlas.width, atlas.height).data;
function colour(uv, i) {
  const x = Math.min(atlas.width - 1, Math.floor(uv.getX(i) * atlas.width));
  const y = Math.min(atlas.height - 1, Math.floor((1 - uv.getY(i)) * atlas.height));
  const start = 4 * (x + y * atlas.width);
  return pixels[start] * 65536 + pixels[start + 1] * 256 + pixels[start + 2];
}

// FBXLoader runs offline without a DOM. Discard all linked textures and sample
// only the approved palette. World positions are in metres or centimetres.
const loader = new FBXLoader(new LoadingManager().addHandler(/.*/, {
  setPath() {}, load: () => new Texture(),
}));
const parts = {};
function unpack(file, scale, names) {
  const data = fs.readFileSync(path.join(project, 'Assets/3D models', file + '.fbx'));
  const source = loader.parse(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength), '');
  source.updateMatrixWorld(true);
  for (const [id, destination] of Object.entries(names)) {
    const mesh = source.getObjectByName(id);
    if (!mesh?.isMesh || mesh.geometry.index) throw new Error('Unexpected mesh ' + id);
    const { position, uv } = mesh.geometry.clone().applyMatrix4(mesh.matrixWorld).attributes;
    const origin = mesh.getWorldPosition(new Vector3());
    const entries = new Map();
    for (let i = 0; i < position.count; i += 3) {
      const material = mesh.geometry.groups.find(g => g.start <= i && i < g.start + g.count)?.materialIndex;
      const rgb = colour(uv, i);
      const key = typeof destination === 'function' ? destination(rgb, material) : destination;
      if (!entries.has(key)) {
        parts[key] = { points: [], faces: [] };
        entries.set(key, new Map());
      }
      const { points, faces } = parts[key];
      const map = entries.get(key);
      for (let index = i; index < i + 3; index++) {
        const row = new Vector3().fromBufferAttribute(position, index).sub(origin)
          .toArray().map(v => Math.round(v * scale * 10000)).concat(rgb);
        const hash = row.join(',');
        if (!map.has(hash)) {
          map.set(hash, points.length / 4);
          points.push(...row);
        }
        faces.push(map.get(hash));
      }
    }
  }
}
unpack('Circuitry/Bulb', 0.01, {
  Filament_Bulb_LOD0: (rgb, group) => group === 1 ? 'filament' :
    rgb === 0xcccccc ? 'glass' : rgb === 0x222222 ? 'stem' : 'base',
});
unpack('Equipment/PSU', 1, {
  PSU_LOD1: 'supply', PSU_handle_LOD1: 'handle', PSU_knob2_LOD0: 'knob',
  PSU_IO_LOD0: 'rocker', PSU_ACDC_LOD1: 'selector',
});
unpack('Circuitry/Switch', 0.01, { Switch_Box_LOD0: 'box', Switch_LOD0: 'lever' });

function save(file, names, limit) {
  const subset = Object.fromEntries(names.map(key => [key, parts[key]]));
  const triangles = Object.values(subset).reduce((n, part) => n + part.faces.length / 3, 0);
  if (triangles > limit) throw new Error('Unexpected level of detail for ' + file);
  fs.writeFileSync(path.join(directory, file + '.json'), JSON.stringify(subset) + '\n');
  console.log(file, triangles + ' triangles');
}
save('bulb', ['base', 'glass', 'stem', 'filament'], 900);
save('powerSupply', ['supply', 'handle', 'knob', 'rocker', 'selector', 'box', 'lever'], 1000);
