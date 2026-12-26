import { WebGLRenderer } from 'three';
import { mountRenderer } from './labRenderer';

jest.mock('three', () => ({ WebGLRenderer: jest.fn() }));

test('unsupported devices fall back without constructing a renderer', () => {
  expect(() => mountRenderer({ getContext: () => null })).toThrow('WebGL 2 required');
  expect(WebGLRenderer).not.toHaveBeenCalled();
});

test('idle frames stop, repeated input coalesces and shared geometry is freed once', () => {
  const canvas = document.createElement('canvas');
  Object.defineProperties(canvas, { clientWidth: { value: 800 }, clientHeight: { value: 600 } });
  canvas.getContext = () => ({});
  const original = { requestAnimationFrame, cancelAnimationFrame, matchMedia: window.matchMedia };
  const queue = [];
  window.requestAnimationFrame = jest.fn(fn => queue.push(fn));
  window.cancelAnimationFrame = jest.fn();
  window.matchMedia = () => ({ matches: false });
  const renderer = { setDrawingBufferSize: jest.fn(), render: jest.fn(), dispose: jest.fn() };
  WebGLRenderer.mockImplementation(() => renderer);
  const geometry = { dispose: jest.fn() };
  const material = { dispose: jest.fn() };
  const scene = { traverse: fn => { fn({ geometry, material }); fn({ geometry, material: [material] }); } };
  const model = { current: { active: false } };
  const fail = jest.fn();
  const advance = jest.fn();
  try {
    const lab = mountRenderer(canvas, () => ({
      scene, camera: {}, update: jest.fn(), advance, moving: s => s.active,
    }), model, jest.fn(), fail);
    queue.shift()(100);
    expect(renderer.render).toHaveBeenCalledTimes(1);
    expect(queue).toHaveLength(0);
    model.current.active = true;
    lab.request();
    lab.request();
    expect(queue).toHaveLength(1);
    queue.shift()(180);
    model.current.active = false;
    queue.shift()(10000);
    expect(advance).toHaveBeenCalledWith(model.current, 0.08);
    expect(queue).toHaveLength(0);
    canvas.dispatchEvent(new Event('webglcontextlost'));
    expect(fail).toHaveBeenCalledTimes(1);
    lab.dispose();
    lab.request();
    expect(geometry.dispose).toHaveBeenCalledTimes(1);
    expect(material.dispose).toHaveBeenCalledTimes(1);
    expect(renderer.dispose).toHaveBeenCalledTimes(1);
    expect(queue).toHaveLength(0);
  } finally {
    Object.assign(window, original);
  }
});
