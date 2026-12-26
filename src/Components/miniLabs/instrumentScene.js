import { Box3, Group, OrthographicCamera, Scene, Vector3 } from 'three';
import { lightBench } from './benchParts';
import { mountRenderer } from './labRenderer';

// Load just the selected apparatus. The homepage and the practice labs share
// the same packed geometry, lighting and renderer with these close-ups.
export async function loadInstrument(subject) {
  if (subject === 'biology') {
    const [{ makeMicroscope }, { prepare }] = await Promise.all([
      import('./microscopeObject'), import('./microscopeModel'),
    ]);
    return () => {
      const scope = makeMicroscope();
      const state = prepare();
      const step = 2 * Math.PI / 3;
      let angle = 0;
      let target = 0;
      let selected = 0;
      return {
        root: scope.root, yaw: -0.8,
        set(index, reduced) {
          // Keep the turret moving forwards when it wraps from 10× to 2×.
          target += (index - selected + 3) % 3 * step;
          selected = index;
          if (reduced) angle = target;
          scope.adjust(state, angle);
        },
        advance(dt) { angle = Math.min(target, angle + dt * 7); },
        moving: () => angle < target,
      };
    };
  }
  if (subject === 'physics') {
    const { makeBulb } = await import('./bulbObject');
    return () => {
      const lamp = makeBulb();
      return { root: lamp.root, yaw: 1.1, set: index => lamp.adjust([3, 6, 0][index], 0) };
    };
  }
  const { makeFlask } = await import('./flaskObject');
  return () => makeFlask(undefined, true);
}

export function mount(canvas, create, state, fail) {
  return mountRenderer(canvas, () => {
    const scene = new Scene();
    lightBench(scene);
    const pivot = new Group();
    const model = create();
    const bounds = new Box3().setFromObject(model.root);
    model.root.position.sub(bounds.getCenter(new Vector3()));
    pivot.add(model.root);
    scene.add(pivot);

    const radius = bounds.getSize(new Vector3()).length() * 0.49;
    const camera = new OrthographicCamera(-radius, radius, radius, -radius, 0.01, 5);
    camera.position.set(0, 0.33, 1.5);
    camera.lookAt(0, 0, 0);
    return {
      scene, camera,
      update({ rotation, setting }, reduced) {
        pivot.rotation.y = model.yaw + rotation * Math.PI / 180;
        model.set(setting, reduced);
      },
      advance(_, dt) { model.advance?.(dt); },
      moving: () => model.moving?.() || false,
    };
  }, state, () => {}, fail);
}
