import { WebGLRenderer } from 'three';

// Only imported after opting in. The browser can keep the shared Three.js
// chunk cached between activities. A stationary lab has no animation loop.
export function mountRenderer(canvas, createScene, model, onChange, onFailure) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!context) throw new Error('WebGL 2 required');
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const { scene, camera, update, advance, moving } = createScene();
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pending = 0;
  let last = 0;
  let disposed = false;

  function paint(time) {
    pending = 0;
    if (disposed || document.hidden) return;
    const state = model.current;
    // No catch-up on returning to a hidden tab or after a long browser stall.
    const dt = last ? Math.min(0.08, (time - last) / 1000) : 0;
    last = time;
    if (dt) advance(state, dt);
    update(state, motion.matches);
    renderer.render(scene, camera);
    onChange();
    if (moving(state)) request();
    else last = 0;
  }

  function request() {
    if (!pending && !disposed && !document.hidden) pending = requestAnimationFrame(paint);
  }

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width < 1 || height < 1) return;
    renderer.setDrawingBufferSize(width, height, Math.min(window.devicePixelRatio || 1, 2, 1440 / width));
    request();
  }

  function lost(event) {
    event.preventDefault();
    onFailure();
  }
  canvas.addEventListener('webglcontextlost', lost);
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
  if (observer) observer.observe(canvas);
  else window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', request);
  resize();

  return {
    request,
    dispose() {
      disposed = true;
      if (pending) cancelAnimationFrame(pending);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', request);
      canvas.removeEventListener('webglcontextlost', lost);
      const resources = new Set();
      scene.traverse(obj => {
        if (obj.geometry) resources.add(obj.geometry);
        if (obj.material) [obj.material].flat().forEach(m => resources.add(m));
      });
      resources.forEach(resource => resource.dispose());
      renderer.dispose();
    },
  };
}
