import {
  BufferGeometry, Color, DirectionalLight, Float32BufferAttribute, HemisphereLight, Mesh,
} from 'three';

export function lightBench(scene) {
  scene.add(new HemisphereLight(0xfffaff, 0xaebee7, 1.65));
  const sun = new DirectionalLight(0xfff3d5, 2.2);
  sun.position.set(2, 4, -1);
  const rim = new DirectionalLight(0xf4e4bb, 1.45);
  rim.position.set(-1, 1, 2);
  scene.add(sun, rim);
}

// Atlas samples and 0.1 mm coordinates from the offline FBX packers.
export function modelPart({ points, faces }, material) {
  const positions = [], colours = [];
  const colour = new Color();
  for (let i = 0; i < points.length; i += 4) {
    positions.push(points[i] / 10000, points[i + 1] / 10000, points[i + 2] / 10000);
    colour.setHex(points[i + 3]);
    colours.push(colour.r, colour.g, colour.b);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  if (material.vertexColors) geometry.setAttribute('color', new Float32BufferAttribute(colours, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return new Mesh(geometry, material);
}
