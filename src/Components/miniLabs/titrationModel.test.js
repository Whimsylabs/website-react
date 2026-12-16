import {
  prepare, advance, moving, turn, record, toggleSwirl, stopMotion, pinkFraction, status, ENDPOINT, START, LIMIT,
  positionFor, angleFor, TAP_TRAVEL,
} from './titrationModel';
import { titrationScene } from './titrationScene';
import apparatus from './apparatus.json';
import { Vector3 } from 'three';

function run(s, seconds, fps = 60) {
  for (let i = 0; i < seconds * fps; i++) advance(s, 1 / fps);
}

test('fine travel near closed, full travel at 225px, no opening on a left drag from zero', () => {
  expect(angleFor(-50)).toBe(0);
  expect(Math.round(angleFor(10))).toBe(0);
  expect(Math.round(angleFor(34))).toBe(2);
  expect(angleFor(TAP_TRAVEL / 3)).toBeCloseTo(10);
  expect(angleFor(TAP_TRAVEL * 2)).toBe(90);
  for (let a = 0; a <= 90; a++) expect(Math.round(angleFor(Math.round(positionFor(a))))).toBe(a);
});

test.each([20, 30, 60, 120])('one wheel notch gives time to stop on the seventh drop at %i fps', fps => {
  const s = prepare();
  expect(moving(s)).toBeFalsy();
  toggleSwirl(s);
  turn(s, 2);
  run(s, 13.35, fps);
  expect(s.reading).toBe(ENDPOINT);
  expect(pinkFraction(s)).toBe(0);
  run(s, 1, fps); // allow a full second to react to the colour change
  expect(s.reading).toBe(ENDPOINT);
  record(s);
  expect(status(s)).toBe('closeFirst');
  turn(s, 0);
  record(s);
  expect(s.result).toBe('success');
  turn(s, 80);
  run(s, 4);
  expect(s.reading).toBe(ENDPOINT);
  expect(moving(s)).toBeFalsy();
});

test('a released drop lands after closing and needs mixing before recording', () => {
  const s = prepare();
  record(s);
  expect(status(s)).toBe('early');
  turn(s, 2);
  run(s, 12.75);
  turn(s, 0);
  expect(s.landed).toBeLessThan(ENDPOINT);
  run(s, 1);
  record(s);
  expect(s.result).toBe('');
  expect(status(s)).toBe('mixFirst');
  expect(pinkFraction(s)).toBe(1);
  toggleSwirl(s);
  run(s, 1);
  expect(status(s)).toBe('ready');
  record(s);
  expect(s.result).toBe('success');
});

test('the practice limit cuts flow and a clear overshoot receives feedback', () => {
  const s = prepare();
  turn(s, 120);
  expect(s.angle).toBe(90);
  run(s, 3);
  expect(s.reading).toBe(LIMIT);
  expect(s.angle).toBe(0);
  toggleSwirl(s);
  run(s, 1);
  record(s);
  expect(status(s)).toBe('late');
  expect(prepare().reading).toBe(START);
});

test('losing focus closes the tap and stops swirling without changing a reading', () => {
  const s = prepare();
  toggleSwirl(s);
  turn(s, 2);
  run(s, 0.75);
  stopMotion(s);
  run(s, 120);
  expect(s.reading).toBe(START);
  expect(moving(s)).toBeFalsy();
});

test('the real low-detail geometry projects onto the Unity capture points', () => {
  const { camera, scene, update } = titrationScene();
  camera.updateMatrixWorld(true);
  for (const [key, y] of [['tap', 0.18831], ['nozzle', 0.62266], ['receiver', 0.76555]]) {
    const screen = new Vector3().fromArray(apparatus[key]).project(camera);
    expect(screen.x).toBeCloseTo(0, 3);
    expect((1 - screen.y) / 2).toBeCloseTo(y, 4);
  }
  const s = prepare();
  toggleSwirl(s);
  turn(s, 2);
  run(s, 1.4);
  update(s, false);
  let triangles = 0;
  scene.traverse(object => {
    if (object.isMesh) triangles += object.geometry.index.count / 3;
  });
  expect(triangles).toBeLessThan(4000);
  const flask = scene.children.find(o => o.isGroup);
  const centre = new Vector3().fromArray(apparatus.receiver);
  expect(centre.distanceTo(flask.position)).toBeCloseTo(0.004, 6);
  update(s, true);
  expect(centre.distanceTo(flask.position)).toBe(0);
});
