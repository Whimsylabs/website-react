import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mountRenderer } from './labRenderer';

// The Unity model has two cortex meshes, vessels and a separate urinary tract.
// Coordinates are in metres, on the exposed face of the lower half.
const landmarks = [
  [-.059, .012, .004], [-.034, .041, .004], [.001, .023, .004], [.065, -.067, .008]
];

function createScene(kidney, atlas) {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, 2);
  camera.position.z = .65;
  const specimen = new THREE.Group();
  const back = new THREE.Group();
  const hinge = new THREE.Group();
  kidney.rotation.x = Math.PI / 2;
  kidney.updateMatrixWorld(true);
  atlas.colorSpace = THREE.SRGBColorSpace;
  atlas.flipY = false;
  atlas.anisotropy = 4;
  const tissue = new THREE.MeshStandardMaterial({ map: atlas, roughness: .65, side: THREE.DoubleSide });
  kidney.traverse(part => {
    if (part.isMesh) {
      part.material.dispose();
      part.material = tissue;
    }
  });
  back.add(kidney);
  back.add(hinge);
  // Rotate around the outside of the organ so both cut surfaces face the viewer.
  hinge.position.x = -.073;
  hinge.attach(kidney.getObjectByName('Kidney_cortex_upper'));
  specimen.add(back);
  scene.add(specimen, new THREE.HemisphereLight(0xfff6f3, 0xe0cafa, 1.65));
  const light = new THREE.DirectionalLight(0xfff8ef, 1.8);
  light.position.set(-2, 3, 4);
  scene.add(light);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.009, .0015, 10, 48),
    new THREE.MeshBasicMaterial({ color: 0x51ffff, depthTest: false }));
  ring.renderOrder = 2;
  back.add(ring);

  return {
    scene, camera,
    advance(state, dt) {
      const delta = state.target - state.open;
      state.open += Math.sign(delta) * Math.min(Math.abs(delta), dt * 1.4);
    },
    moving: state => state.open !== state.target,
    update(state, reduced) {
      if (reduced) state.open = state.target;
      const t = THREE.MathUtils.smoothstep(state.open, 0, 1);
      hinge.rotation.y = -Math.PI * t;
      back.position.x = .071 * t;
      specimen.rotation.y = state.turn * Math.PI / 180;
      ring.visible = t > .98;
      ring.position.set(...landmarks[state.part]);
      const width = .25 + .092 * t;
      camera.right = width / 2;
      camera.left = -camera.right;
      camera.top = width * 564 / 1280;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
    }
  };
}

export async function mountKidney(canvas, model, cancelled, fail) {
  const { scene } = await new GLTFLoader().loadAsync('/labs/kidney/kidney.glb');
  const atlas = await new THREE.TextureLoader().loadAsync('/labs/kidney/atlas.webp');
  if (cancelled()) {
    atlas.dispose();
    return;
  }
  try {
    const renderer = mountRenderer(canvas, () => createScene(scene, atlas), model, () => {}, fail);
    return { request: renderer.request, dispose() { renderer.dispose(); atlas.dispose(); } };
  } catch (error) {
    atlas.dispose();
    throw error;
  }
}
