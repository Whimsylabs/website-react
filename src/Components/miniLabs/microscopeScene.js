import { PerspectiveCamera, Scene } from 'three';
import { frameBench, makeMicroscope } from './microscopeObject';
import { lightBench } from './benchParts';
import { mountRenderer } from './labRenderer';

export function microscopeScene() {
  const scene = new Scene();
  const camera = new PerspectiveCamera(41, 4 / 3, 0.015, 3);
  frameBench(camera);
  lightBench(scene);
  const scope = makeMicroscope();
  scene.add(scope.root);
  const target = s => s.lens * Math.PI * 2 / 3;
  let angle = 0;
  return {
    scene, camera,
    update(s, reduced) {
      if (reduced) angle = target(s);
      scope.adjust(s, angle);
    },
    advance(s, dt) {
      const distance = target(s) - angle;
      angle += Math.sign(distance) * Math.min(Math.abs(distance), dt * 8);
    },
    moving: s => Math.abs(angle - target(s)) > 0.0001,
  };
}

export const mount = (canvas, model, fail) =>
  mountRenderer(canvas, microscopeScene, model, () => {}, fail);
