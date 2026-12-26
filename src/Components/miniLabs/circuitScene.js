import {
  BoxGeometry, CubicBezierCurve3, CylinderGeometry, Group, Mesh, MeshPhongMaterial,
  OrthographicCamera, Scene, TubeGeometry, Vector3,
} from 'three';
import parts from './powerSupply.json';
import { modelPart, lightBench } from './benchParts';
import { makeBulb } from './bulbObject';
import { mountRenderer } from './labRenderer';
import { linkId } from './circuitModel';
import { cable, insulation } from './circuitLayout';

const finish = () => new MeshPhongMaterial({
  vertexColors: true, flatShading: true, shininess: 24, specular: 0x545464,
});
const plastic = color => new MeshPhongMaterial({ color, specular: 0x484152, shininess: 28 });

function block(parent, size, position, material) {
  const mesh = new Mesh(new BoxGeometry(...size), material);
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function supply(scene) {
  const root = new Group();
  const coating = finish();
  const box = modelPart(parts.supply, coating);
  const handle = modelPart(parts.handle, coating);
  const rocker = modelPart(parts.rocker, coating);
  const selector = modelPart(parts.selector, coating);
  root.add(box, handle, rocker, selector);
  root.position.set(462, -291, 0);
  root.rotation.x = Math.PI / 6;
  root.scale.set(1470, 1020, 790);
  handle.position.set(0.0125, 0.2446, 0);
  rocker.position.set(0.0594, 0.045, 0.1269);
  selector.position.set(0.0594, 0.0745, 0.1257);
  const dial = modelPart(parts.knob, coating);
  const current = dial.clone();
  root.add(dial, current);
  dial.position.set(0.0599, 0.19, 0.125);
  current.position.set(0.0599, 0.13, 0.125);
  for (const part of [dial, current]) {
    const cap = new Mesh(new CylinderGeometry(0.014, 0.015, 0.004, 16), plastic(0x2d374a));
    cap.rotation.x = Math.PI / 2;
    cap.position.z = 0.021;
    part.add(cap);
    block(part, [0.0036, 0.011, 0.001], [0, 0.008, 0.0235], plastic(part === dial ? 0xffc451 : 0xb4c7d9));
  }
  // Simplified front panel covers the unused third output in this DC exercise.
  block(root, [0.106, 0.075, 0.008], [-0.016, 0.051, 0.129], plastic(0x36425c));
  scene.add(root);
  return (volts, amps) => {
    dial.rotation.z = (3 - volts) * 0.77;
    current.rotation.z = (0.6 - amps) * 3.85;
  };
}

function lamp(scene, x) {
  const bulb = makeBulb();
  bulb.root.rotation.set(Math.PI / 6, Math.PI / 2, 0, 'XYZ');
  bulb.root.scale.setScalar(927);
  bulb.root.position.set(x, -512, 0);
  scene.add(bulb.root);
  return bulb;
}

function switchBox(scene) {
  const base = new Group();
  base.rotation.x = Math.PI / 6;
  base.position.set(480, -659, 0);
  base.scale.setScalar(1820);
  const toggle = modelPart(parts.lever, plastic(0x302940));
  toggle.position.set(0, 0.02, 0);
  base.add(modelPart(parts.box, finish()), toggle);
  scene.add(base);
  return toggle;
}

// Build each lead once, even when the dial turns. Removed leads release
// their individual buffers immediately. The renderer frees the rest on exit.
function wiring(scene) {
  const active = new Map();
  let previous;
  return pairs => {
    if (pairs === previous) return;
    previous = pairs;
    const keep = new Set();
    for (const [a, b] of pairs) {
      const key = linkId(a, b);
      keep.add(key);
      if (active.has(key)) continue;
      const points = cable(a, b).map(([x, y]) => new Vector3(x, -y, 240 + key * 1.5));
      const curve = new CubicBezierCurve3(...points);
      const lead = new Mesh(new TubeGeometry(curve, 24, 6, 7, false), plastic(insulation(a, b)));
      scene.add(lead);
      active.set(key, lead);
    }
    for (const [key, lead] of active) {
      if (keep.has(key)) continue;
      scene.remove(lead);
      lead.geometry.dispose();
      lead.material.dispose();
      active.delete(key);
    }
  };
}

export function circuitScene() {
  const scene = new Scene();
  const camera = new OrthographicCamera(0, 960, 0, -720, 1, 2000);
  camera.position.z = 1000;
  lightBench(scene);
  const adjust = supply(scene);
  const a = lamp(scene, 216), b = lamp(scene, 744);
  const toggle = switchBox(scene);
  const leads = wiring(scene);
  let lift = 0, flip = 0;
  return {
    scene, camera,
    advance(s, dt) {
      const step = (v, target, speed) =>
        v + Math.sign(target - v) * Math.min(Math.abs(target - v), dt * speed);
      lift = step(lift, Number(s.removed), 4);
      flip = step(flip, Number(s.closed), 8);
    },
    update(s, reduced) {
      if (reduced) { lift = Number(s.removed); flip = Number(s.closed); }
      leads(s.wires);
      adjust(s.volts, s.reading.amps);
      toggle.rotation.z = (0.5 - flip) * 1.16;
      a.adjust(s.reading.a, lift);
      b.adjust(s.reading.b, 0);
    },
    moving: s => lift !== Number(s.removed) || flip !== Number(s.closed),
  };
}

export const mount = (canvas, model, fail) =>
  mountRenderer(canvas, circuitScene, model, () => {}, fail);
