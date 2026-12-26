import {
  CircleGeometry, CylinderGeometry, Group, LatheGeometry, Mesh, MeshPhongMaterial,
  TorusGeometry, Vector2,
} from 'three';
import apparatus from './apparatus.json';

export function makeFlask(diluted, marks = false) {
  const { profile } = apparatus;
  const group = new Group();
  group.scale.setScalar(4);
  function add(geometry, color, y, opacity = 1) {
    const part = new Mesh(geometry, new MeshPhongMaterial({
      color, shininess: 54, specular: 0xdddfff, opacity, transparent: opacity < 1,
      depthWrite: opacity === 1,
    }));
    part.position.y = y;
    group.add(part);
    return part;
  }
  const [r, base] = profile[0];
  const [rim, top] = profile.at(-1);
  const liquid = diluted === undefined ? 0xe452ba : diluted ? 0x76ccff : 0x546dee;
  const height = diluted ? 0.036 : 0.024;
  const radius = 0.036 - height * 0.39;
  add(new LatheGeometry(profile.map(p => new Vector2(...p)), 26), 0x99d4ff, 0, 0.36);
  const fluid = add(new CylinderGeometry(radius, 0.036, height, 26, 1, true), liquid, base + 0.003 + height / 2);
  const surface = add(new CircleGeometry(radius, 26), liquid, base + height + 0.003);
  surface.rotation.x = -Math.PI / 2;
  for (const [radius, y] of [[r, base], [rim, top], [rim, top - 0.006]]) {
    add(new TorusGeometry(radius, 0.0014, 5, 28), 0x59649c, y).rotation.x = Math.PI / 2;
  }
  if (marks) {
    // Short graduation arcs make rotation visible even on a symmetrical flask.
    for (let i = 0; i < 5; i++) {
      const y = base + 0.014 + i * 0.008;
      const r = 0.0384 - (y - base) * 0.39;
      const line = add(new TorusGeometry(r, 0.00065, 4, 12, i % 2 ? 0.42 : 0.78), 0x363779, y);
      line.rotation.set(Math.PI / 2, 0, 1.18);
    }
  }
  function set(index) {
    for (const { material } of [fluid, surface]) {
      material.color.setHex(index ? 0xd9f3ff : liquid);
      material.transparent = true;
      material.opacity = index ? 0.48 : 0.96;
      material.depthWrite = false;
    }
  }
  return { root: group, yaw: 0, set };
}
