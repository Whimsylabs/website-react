import {
  BoxGeometry, Group, Mesh, MeshPhongMaterial, Vector3,
} from 'three';
import apparatus from './microscope.json';
import { modelPart } from './benchParts';

const metres = v => new Vector3(...v).multiplyScalar(0.0001);

export function frameBench(camera) {
  camera.fov = apparatus.fov;
  camera.position.copy(metres(apparatus.eye));
  camera.lookAt(metres(apparatus.target));
  camera.updateProjectionMatrix();
}

// The smallest movable units are the LOD1 parts of Unity's Stereo_Microscope.
// Both the landing page and the practical use this one compressed mesh set.
export function makeMicroscope() {
  const root = new Group();
  const parts = {};
  const finish = new MeshPhongMaterial({
    vertexColors: true, shininess: 26, specular: 0x55515a, flatShading: true,
  });
  for (const [name, data] of Object.entries(apparatus.parts)) {
    const part = modelPart(data, finish);
    part.position.copy(metres(data.origin));
    part.name = name;
    parts[name] = part;
    root.add(part);
  }
  const lift = new Group(), stage = new Group();
  root.add(lift);
  lift.add(parts.rack, stage);
  stage.add(parts.stage, parts.left, parts.right);

  const slide = new Mesh(new BoxGeometry(0.028, 0.0026, 0.085),
    new MeshPhongMaterial({ color: 0xeafaff, transparent: true, opacity: 0.68 }));
  slide.position.set(0.0612, -0.0608, 0);
  const sample = new Mesh(new BoxGeometry(0.019, 0.0005, 0.019), new MeshPhongMaterial());
  sample.position.set(0.0612, -0.0592, 0);
  stage.add(slide, sample);
  // The lens turret in the prefab is inclined 30 degrees.
  const axis = new Vector3(-0.5, Math.sqrt(0.75), 0);
  function adjust(s, angle) {
    parts.coarse.rotation.z = -s.coarse * 0.047;
    parts.fine.rotation.z = s.fine * 0.047;
    parts.light.rotation.y = s.light * 0.047;
    parts.lens.quaternion.setFromAxisAngle(axis, angle);
    lift.position.y = (s.coarse + s.fine / 10 - 50) * 0.000134;
    stage.position.set(s.y * 0.022, 0, s.x * 0.022);
    sample.material.color.setHex(s.sample ? 0xb575aa : 0xffae3d);
    sample.material.emissive.copy(sample.material.color).multiplyScalar(s.light * 0.005);
  }
  return { root, adjust };
}
