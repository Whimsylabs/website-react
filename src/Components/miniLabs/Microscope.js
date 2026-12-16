import React, { useEffect, useRef, useState } from 'react';
import { mount } from './microscopeScene';
import { controls, prepare, optics, record, artwork, layers, moveStage, magnification, dial, objectives } from './microscopeModel';
import './Microscope.css';

function useDrag(start, move) {
  const drag = useRef(null);
  const end = event => {
    if (event.pointerId === drag.current?.id) drag.current = null;
  };
  return {
    onPointerDown(e) {
      if (e.button !== 0 || drag.current) return;
      e.currentTarget.focus({ preventScroll: true });
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, initial: start(e.currentTarget) };
    },
    onPointerMove(e) {
      const d = drag.current;
      if (d && d.id === e.pointerId) move(d.initial, e.clientX - d.x, e.clientY - d.y);
    },
    onPointerUp: end, onPointerCancel: end, onLostPointerCapture: end,
  };
}

function Knob({ name, value, label, change, onBench = false }) {
  const { min, max, step } = controls[name];
  const target = useRef(null);
  const drag = useDrag(() => value, (v, dx, dy) => change(name, v + (dx - dy) * 0.63));
  useEffect(() => {
    const element = target.current;
    let amount = 0;
    function wheel(e) {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      amount += e.deltaY * (e.deltaMode === 0 ? 1 : 40);
      if (Math.abs(amount) >= 32) {
        change(name, Number(element.getAttribute('aria-valuenow')) - Math.sign(amount) * step);
        amount = 0;
      }
    }
    element.addEventListener('wheel', wheel, { passive: false });
    return () => element.removeEventListener('wheel', wheel);
  }, [name, step, change]);

  function key(e) {
    const values = { ArrowLeft: value - step, ArrowDown: value - step,
      ArrowRight: value + step, ArrowUp: value + step, Home: min, End: max,
      PageUp: value + 10, PageDown: value - 10 };
    if (!Object.hasOwn(values, e.key)) return;
    e.preventDefault();
    change(name, values[e.key]);
  }

  const slider = {
    ref: target, role: 'slider', 'aria-label': label, 'aria-valuenow': value,
    'aria-valuemin': min, 'aria-valuemax': max, onKeyDown: key, ...drag,
  };
  // The physical knob is an additional pointer target for the same slider.
  if (onBench) return <div {...slider} className="scope-hit scope-focus" tabIndex={-1} title={label} />;
  return (
    <div {...slider} className="scope-dial" tabIndex="0">
      <div className="scope-ring" aria-hidden="true">
        <i style={{ transform: 'rotate(' + (270 * (value - min) / (max - min) - 135) + 'deg)' }} />
      </div>
      <span>{label} <b>{value}{name === 'light' && '%'}</b></span>
    </div>
  );
}

function ImageLayers({ state, view, fail }) {
  const zoom = magnification(state.lens);
  return (
    <div className="scope-light" style={{ filter: 'brightness(' + (0.1 + state.light * 0.014) + ')' }}>
      {layers.map((layer, i) => (
        <img alt="" draggable="false" key={layer} src={artwork(state.sample, layer)} onError={fail}
          style={{ filter: 'blur(' + view.blur[i].toFixed(2) + 'cqw)',
            transform: 'scale(' + zoom + ') translate(' + state.x * 100 + '%, ' + state.y * 100 + '%)' }} />
      ))}
    </div>
  );
}

function Field({ state, view, words, update, fail }) {
  const zoom = magnification(state.lens);
  const drag = useDrag(element => ({ x: state.x, y: state.y, scale: element.clientWidth * zoom }),
    ({ x, y, scale }, dx, dy) => update(moveStage(state, x + dx / scale, y + dy / scale)));
  function pan(e) {
    const point = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!point) return;
    e.preventDefault();
    update(moveStage(state, state.x + point[0] * 0.09 / zoom, state.y + point[1] * 0.09 / zoom));
  }
  return (
    <div className="scope-field" role="group" tabIndex="0" aria-label={words.pan} onKeyDown={pan} {...drag}>
      <ImageLayers state={state} view={view} fail={fail} />
    </div>
  );
}

export default function Microscope({ copy, retry, onResult, onFailure }) {
  const [state, setState] = useState(prepare);
  const model = useRef(state);
  const canvas = useRef(null);
  const scene = useRef(null);
  const view = optics(state);
  const done = state.saved.every(Boolean);
  const saved = state.saved[state.sample];

  useEffect(() => {
    try {
      scene.current = mount(canvas.current, model, onFailure);
    } catch {
      onFailure();
    }
    return () => scene.current?.dispose();
  }, [onFailure]);

  useEffect(() => {
    model.current = state;
    scene.current?.request();
  }, [state]);

  const turn = React.useCallback((name, value) => {
    setState(prev => ({ ...prev, [name]: dial(name, value) }));
  }, []);

  const update = patch => setState(prev => ({ ...prev, ...patch }));
  function select(sample) {
    if (sample !== state.sample) update(state.saved[sample] || { sample, x: 0, y: 0, lens: 0 });
  }
  function objective(lens) {
    update({ lens, ...moveStage({ lens }, state.x, state.y) });
  }
  function save() {
    const next = record(state);
    if (next === state) return;
    setState(next);
    if (next.saved.every(Boolean)) onResult('success');
  }

  return (
    <div className="scope-lab">
      <div className="scope-options" role="group" aria-label={copy.slides}>
        {copy.samples.map((name, i) => (
          <button type="button" key={name} aria-pressed={state.sample === i} onClick={() => select(i)}>
            {state.saved[i] && <span aria-label={copy.saved}>✓ </span>}{name}
          </button>
        ))}
      </div>
      <div className="wl-window scope-window" style={{ backgroundImage: "url('/labs/microscopy/bench.webp')" }}>
        <canvas aria-hidden="true" ref={canvas} />
        <Knob name="coarse" value={state.coarse} label={copy.coarse} change={turn} onBench />
        <button type="button" className="scope-hit scope-turret" aria-label={copy.lens} title={copy.lens}
          onClick={() => objective((state.lens + 1) % objectives.length)} />
        <Field state={state} view={view} words={copy} update={update} fail={onFailure} />
        <div className="scope-lenses" role="group" aria-label={copy.lens}>
          {objectives.map((power, lens) => (
            <button key={power} type="button" aria-pressed={state.lens === lens}
              onClick={() => objective(lens)}>{power}×</button>
          ))}
        </div>
      </div>
      <div className="wl-instruments">
        <div className="scope-knobs">
          {Object.keys(controls).map(name =>
            <Knob key={name} name={name} label={copy[name]} value={state[name]} change={turn} />)}
        </div>
        <div className={'wl-outcome' + (done || view.ready ? ' success' : '')}>
          <p role="status">{done ? copy.success : saved ? copy.swap : copy[view.hint]}</p>
          {done && (
            <div className="scope-compare">
              {state.saved.map((slide, i) => (
                <figure key={i}>
                  <div><ImageLayers state={slide} view={optics(slide)} fail={onFailure} /></div>
                  <figcaption>{copy.samples[i]} · {objectives[slide.lens]}×</figcaption>
                </figure>
              ))}
            </div>
          )}
          <div>
            {saved && !done ? (
              <button type="button" className="wl-save" onClick={() => select(1 - state.sample)}>
                {copy.samples[1 - state.sample]} →
              </button>
            ) : !done && (
              <button type="button" className="wl-save" disabled={!view.ready} onClick={save}>{copy.save}</button>
            )}
            <button type="button" onClick={() => { setState(prepare()); onResult(''); }}>{retry}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
