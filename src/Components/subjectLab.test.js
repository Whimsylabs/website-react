import initSubjectLab from './subjectLab';

let root;
let frames;
let dispose;

const runFrame = () => {
  const callbacks = Array.from(frames.values());
  frames.clear();
  callbacks.forEach((callback) => callback(0));
};

beforeEach(() => {
  frames = new Map();
  let nextFrame = 0;
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
    const id = nextFrame++;
    frames.set(id, callback);
    return id;
  });
  jest.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => frames.delete(id));
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: jest.fn(() => ({ matches: false })),
  });

  root = document.createElement('main');
  root.innerHTML = `
    <div data-lab-chain>
      <svg viewBox="0 0 620 170">
        <path data-chain-curve />
        <g data-chain-links><title>Chain links</title></g>
        <g data-chain-handles><title>Drag controls</title></g>
      </svg>
    </div>
    <svg>
      <g data-lab-liq data-liq-x="0" data-liq-w="30" data-liq-level="40" data-liq-bottom="120">
        <path data-liq-surface />
        <g data-liq-bubbles><circle data-original-bubble /></g>
      </g>
    </svg>
    <div data-lab-tabs>
      <div role="tablist">
        <button role="tab" aria-controls="first-panel">First experiment</button>
        <button role="tab" aria-controls="second-panel">Second experiment</button>
      </div>
      <div role="tabpanel" id="first-panel">First panel</div>
      <div role="tabpanel" id="second-panel" hidden>Second panel</div>
    </div>`;
  document.body.appendChild(root);
  root.querySelector('[data-lab-chain] svg').getBoundingClientRect = () => ({
    left: 0, top: 0, width: 620, height: 170,
  });
});

afterEach(() => {
  dispose?.();
  dispose = null;
  root.remove();
  jest.restoreAllMocks();
});

test('cleanup removes generated handles and bubbles and cannot affect a later initialization', () => {
  const firstCleanup = initSubjectLab(root);
  const oldFrame = frames.get(0);
  expect(root.querySelectorAll('[data-chain-handles] circle')).toHaveLength(4);
  expect(root.querySelectorAll('[data-liq-bubbles] circle')).toHaveLength(8);

  firstCleanup();
  expect(window.cancelAnimationFrame).toHaveBeenCalledWith(0);
  expect(frames.size).toBe(0);
  expect(root.querySelectorAll('[data-chain-handles] circle')).toHaveLength(0);
  expect(root.querySelectorAll('[data-liq-bubbles] circle')).toHaveLength(1);

  dispose = initSubjectLab(root);
  firstCleanup();
  oldFrame(0);
  expect(frames.size).toBe(1);
  expect(root.querySelectorAll('[data-chain-handles] circle')).toHaveLength(4);
  expect(root.querySelectorAll('[data-liq-bubbles] circle')).toHaveLength(8);

  runFrame();
  expect(root.querySelectorAll('[data-chain-links] rect')).toHaveLength(4);
  dispose();
  expect(root.querySelectorAll('[data-chain-links] rect')).toHaveLength(0);
  expect(root.querySelector('[data-chain-links] title')).toHaveTextContent('Chain links');
  expect(root.querySelector('[data-chain-handles] title')).toHaveTextContent('Drag controls');
});

test('chain dragging and keyboard tabs use the new simulation after cleanup and reinitialization', () => {
  const firstCleanup = initSubjectLab(root);
  const oldHandle = root.querySelector('[data-chain-handles] circle');
  firstCleanup();
  dispose = initSubjectLab(root);
  runFrame();

  const handle = root.querySelector('[data-chain-handles] circle');
  expect(handle).not.toBe(oldHandle);
  oldHandle.dispatchEvent(new MouseEvent('pointerdown', { clientX: 200, clientY: 80 }));
  expect(oldHandle.style.cursor).toBe('grab');

  handle.dispatchEvent(new MouseEvent('pointerdown', { clientX: 250, clientY: 90 }));
  handle.dispatchEvent(new MouseEvent('pointermove', { clientX: 300, clientY: 100 }));
  runFrame();
  expect(handle.getAttribute('cx')).toBe('300');
  expect(handle.getAttribute('cy')).toBe('100');
  expect(root.querySelector('[data-chain-curve]').getAttribute('d')).toContain('300.00,100.00');

  const [firstTab, secondTab] = root.querySelectorAll('[role="tab"]');
  const updates = jest.spyOn(secondTab, 'setAttribute');
  firstTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  expect(secondTab).toHaveAttribute('aria-selected', 'true');
  expect(root.querySelector('#second-panel')).not.toHaveAttribute('hidden');
  expect(updates.mock.calls.filter(([name]) => name === 'aria-selected')).toHaveLength(1);

  dispose();
  updates.mockClear();
  firstTab.click();
  expect(updates).not.toHaveBeenCalled();
});

test('cleanup restores SVG groups rebuilt by the scrolling instruments', () => {
  root.insertAdjacentHTML('beforeend', `
    <div data-lab-body><section data-lab-section><h2 class="section-title">Experiments</h2></section></div>
    <aside data-lab-rail><svg data-lab-burette><g data-lab-grads><title>Scale</title></g></svg></aside>
    <aside data-lab-strand-rail><svg data-lab-strand>
      <g data-strand-rungs><title>Rungs</title></g>
      <g data-strand-marks><title>Markers</title></g>
    </svg></aside>
    <aside data-lab-hoist-rail><svg><g data-hoist-chain><title>Hoist</title></g></svg></aside>`);

  dispose = initSubjectLab(root);
  expect(root.querySelectorAll('.lab-grad-hit')).toHaveLength(2);
  window.dispatchEvent(new Event('resize'));
  expect(root.querySelectorAll('.lab-grad-hit')).toHaveLength(2);
  dispose();
  expect(root.querySelectorAll('.lab-grad-hit')).toHaveLength(0);
  ['data-lab-grads', 'data-strand-rungs', 'data-strand-marks', 'data-hoist-chain'].forEach((attribute) => {
    const group = root.querySelector(`[${attribute}]`);
    expect(group.children).toHaveLength(1);
    expect(group.firstElementChild.tagName).toBe('title');
  });
});
