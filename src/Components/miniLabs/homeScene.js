import { Group, OrthographicCamera, Scene, WebGLRenderer } from 'three';
import { makeFlask } from './flaskObject';
import { makeMicroscope } from './microscopeObject';
import { lightBench } from './benchParts';
import { makeBulb } from './bulbObject';

// One small drawing buffer shared across all visible models. Each host keeps its
// last frame in a plain canvas. No scrolling render loop or full-window buffer.
let renderer;
let users = 0;
const size = 256;

export function attach(host, kind, diluted) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('No display canvas');
  const microscope = kind === 'microscope';
  const lamp = kind === 'lamp' ? makeBulb() : null;
  const object = microscope ? makeMicroscope().root : lamp ? new Group() : makeFlask(diluted).root;
  if (lamp) {
    object.add(lamp.root);
    lamp.root.position.y = -0.16;
    lamp.root.rotation.y = Math.PI / 2;
    object.scale.setScalar(1.5);
  }
  const scene = new Scene();
  lightBench(scene);
  scene.add(object);
  const camera = new OrthographicCamera(-0.30, 0.30, 0.30, -0.30, 0.01, 5);
  camera.position.set(0, 0.33, 1.5);
  camera.lookAt(0, 0, 0);
  if (!renderer) {
    const device = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    device.setSize(size, size, false);
    renderer = device;
  }
  users++;
  const area = host.closest('a') || host;
  let frame = 0;
  let visible = false;
  let current = -0.52;
  let target = 0;
  let last = 0;
  function draw(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (renderer.getContext().isContextLost()) {
      host.classList.remove('has-model');
      return;
    }
    const delta = Math.min(80, now - last);
    if (delta < 32) { frame = requestAnimationFrame(draw); return; }
    last = now;
    current += (target - current) * (1 - Math.exp(-delta / 110));
    object.rotation.y = (microscope ? -0.72 : -0.2) + current;
    object.rotation.z = microscope ? 0 : -0.14 + current * 0.24;
    lamp?.adjust(3 + Math.abs(current) * 4, 0);
    renderer.render(scene, camera);
    context.clearRect(0, 0, size, size);
    context.drawImage(renderer.domElement, 0, 0);
    host.classList.add('has-model');
    if (Math.abs(target - current) > 0.008) frame = requestAnimationFrame(draw);
  }
  function turn(angle) {
    target = angle;
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  function move(event) {
    const box = area.getBoundingClientRect();
    turn(1.22 * ((event.clientX - box.left) / box.width - 0.5));
  }
  const reset = () => turn(0);
  const focus = () => turn(0.45);
  const events = { pointermove: move, pointerleave: reset, focus, blur: reset };
  for (const [name, fn] of Object.entries(events)) area.addEventListener(name, fn);
  host.appendChild(canvas);
  function hide() {
    visible = false;
    cancelAnimationFrame(frame);
    frame = 0;
    host.classList.remove('has-model');
  }
  return {
    show() { visible = true; reset(); },
    hide,
    dispose() {
      hide();
      for (const [name, fn] of Object.entries(events)) area.removeEventListener(name, fn);
      canvas.remove();
      const resources = new Set();
      scene.traverse(node => {
        if (!node.isMesh) return;
        resources.add(node.geometry);
        resources.add(node.material);
      });
      resources.forEach(resource => resource.dispose());
      if (--users === 0) {
        renderer.dispose();
        renderer = null;
      }
    },
  };
}
