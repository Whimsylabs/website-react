import { prepare, optics, dial, moveStage, record } from './microscopeModel';
import { microscopeScene } from './microscopeScene';
import { Vector3 } from 'three';
import data from './microscope.json';

test('start low, refine focus at higher power and save independent views', () => {
  const start = prepare();
  expect(record(start)).toBe(start);
  expect(optics(start).hint).toBe('coarseUp');
  expect(optics({ ...start, coarse: 52, fine: 50 }).hint).toBe('coarseUp');
  expect(optics({ ...start, coarse: 66, fine: -50 }).hint).toBe('coarseDown');
  const coarse = { ...start, coarse: 60 };
  expect(optics(coarse).hint).toBe('zoomIn');
  const high = { ...coarse, lens: 1 };
  expect(optics(high).hint).toBe('fineDown');
  const sharp = { ...high, fine: -8 };
  expect(optics(sharp).ready).toBe(true);
  for (const light of [0, 100]) expect(optics({ ...sharp, light }).ready).toBe(false);
  const onion = record(sharp);
  expect(onion.saved[0].lens).toBe(1);
  expect(record(onion)).toBe(onion);
  expect(optics({ ...onion, sample: 1 }).hint).toBe('coarseDown');
  const both = record({ ...onion, sample: 1, lens: 2, coarse: 38, fine: -9 });
  expect(both.saved.map(s => s.sample)).toEqual([0, 1]);
  expect(both.saved[0]).toEqual(onion.saved[0]);
  expect(prepare().saved.some(Boolean)).toBe(false);
});

test('physical limits keep the field within the slide at every objective', () => {
  expect(dial('coarse', 59.2)).toBe(60);
  expect(dial('fine', -130)).toBe(-50);
  expect(dial('light', 123)).toBe(100);
  [0.1, 0.3, 0.42].forEach((limit, lens) => {
    const { x, y } = moveStage({ lens }, 2, -2);
    expect(x).toBeCloseTo(limit);
    expect(y).toBeCloseTo(-limit);
  });
});

test('Unity microscope, stage and objective move without an idle loop', () => {
  const { scene, camera, update, advance, moving } = microscopeScene();
  const s = prepare();
  camera.updateMatrixWorld();
  const centre = new Vector3().project(camera);
  expect((centre.x + 1) / 2).toBeCloseTo(0.245, 2);
  expect(centre.y).toBeCloseTo(0, 2);
  let triangles = 0;
  for (const part of Object.values(data.parts)) {
    expect(part.points.every(Number.isFinite)).toBe(true);
    expect(Math.max(...part.faces)).toBeLessThan(part.points.length / 4);
    triangles += part.faces.length / 3;
  }
  expect(triangles).toBeLessThan(3100);
  const stage = scene.getObjectByName('stage'), lens = scene.getObjectByName('lens');
  update(s, false);
  const old = stage.getWorldPosition(new Vector3());
  expect(moving(s)).toBe(false);
  Object.assign(s, { coarse: 80, lens: 2, x: 0.1 });
  expect(moving(s)).toBe(true);
  for (let i = 0; i < 15; i++) advance(s, 0.05);
  update(s, false);
  expect(moving(s)).toBe(false);
  const after = stage.getWorldPosition(new Vector3());
  expect(after.y).toBeGreaterThan(old.y);
  expect(after.z).not.toEqual(old.z);
  expect(lens.quaternion.w).toBeCloseTo(-0.5);
  s.lens = 0;
  update(s, true);
  expect(moving(s)).toBe(false);
});
