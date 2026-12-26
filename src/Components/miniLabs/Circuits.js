import React, { useEffect, useRef, useState } from 'react';
import { mount } from './circuitScene';
import { initial, measure, connect, linkId, guides, terminals, clampVoltage } from './circuitModel';
import { at, cable, insulation, knob, lever, pathData, pins } from './circuitLayout';
import './Circuits.css';

function VoltageDial({ label, value, set }) {
  const dial = useRef(null);
  const drag = useRef(null);
  useEffect(() => {
    const target = dial.current;
    let distance = 0;
    const wheel = e => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      distance += e.deltaY * (e.deltaMode ? 40 : 1);
      if (Math.abs(distance) < 36) return;
      set(Number(target.getAttribute('aria-valuenow')) - Math.sign(distance) / 2);
      distance = 0;
    };
    target.addEventListener('wheel', wheel, { passive: false });
    return () => target.removeEventListener('wheel', wheel);
  }, [set]);
  function start(e) {
    if (e.button || drag.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, value, id: e.pointerId };
  }
  function move(e) {
    const d = drag.current;
    if (d?.id === e.pointerId) set(d.value + (e.clientX - d.x + d.y - e.clientY) / 26);
  }
  function key(e) {
    const next = { ArrowUp: value + 0.5, ArrowRight: value + 0.5, ArrowDown: value - 0.5,
      ArrowLeft: value - 0.5, Home: 0, End: 6 }[e.key];
    if (next !== undefined) { e.preventDefault(); set(next); }
  }
  return (
    <div role="slider" aria-label={label} title={label} tabIndex={0} ref={dial}
      className="wire-dial" style={at(knob)} aria-valuemin={0} aria-valuemax={6}
      aria-valuenow={value} aria-valuetext={value + ' V'} onKeyDown={key}
      onPointerDown={start} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }} />
  );
}

function Wiring({ words, wires, join, missing, from, select }) {
  const drag = useRef(null);
  const [tip, setTip] = useState(null);

  function begin(e, pin) {
    if (e.button || !e.isPrimary || drag.current) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, pin, moved: false,
      box: el.parentElement.getBoundingClientRect() };
  }
  function aim(e) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return null;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 7) return null;
    d.moved = true;
    const x = 960 * (e.clientX - d.box.left) / d.box.width;
    const y = 720 * (e.clientY - d.box.top) / d.box.height;
    let radius = Math.max(42, 21 * 960 / d.box.width);
    let snap = -1;
    pins.forEach(([px, py], i) => {
      const distance = Math.hypot(px - x, py - y);
      if (i !== d.pin && distance < radius) { snap = i; radius = distance; }
    });
    return { pin: d.pin, snap, x, y };
  }
  function end(e) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const target = aim(e);
    drag.current = null;
    setTip(null);
    // Mobile browsers can suppress the first click after a drag. Handle
    // both taps and drags on release, leaving native click for keyboards.
    if (!target) choose(d.pin);
    else if (target.snap >= 0) join(target.pin, target.snap);
    else select(null);
  }
  function cancel(e) {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null;
    setTip(null);
  }
  function choose(pin) {
    if (from === null) select(pin);
    else join(from, pin);
  }

  const preview = tip && (tip.snap >= 0 ? cable(tip.pin, tip.snap) :
    [pins[tip.pin], [pins[tip.pin][0], pins[tip.pin][1] + 90], [tip.x, tip.y + 65], [tip.x, tip.y]]);
  const origin = tip?.pin ?? from;
  return (
    <>
      <svg viewBox="0 0 960 720" className="wire-trails" aria-hidden="true">
        {missing.map(([a, b]) => (
          <path key={linkId(a, b)} className="wire-hint" d={pathData(cable(a, b))} stroke={insulation(a, b)} />
        ))}
        {wires.map(([a, b]) => (
          <path key={linkId(a, b)} className="wire-cut" d={pathData(cable(a, b))} onClick={() => join(a, b)}>
            <title>{words.remove} {terminals[a]} – {terminals[b]}</title>
          </path>
        ))}
        {tip && <path className="wire-ghost" d={pathData(preview)} />}
      </svg>
      {pins.map((point, i) => {
        const others = wires.filter(pair => pair.includes(i)).map(pair => terminals[pair.find(n => n !== i)]);
        return (
          <button type="button" key={i} style={at(point)} data-pin={i}
            className={'wire-pin' + (tip?.snap === i ? ' wire-snap' : '') + (others.length ? ' wired' : '')}
            aria-pressed={i === origin} aria-label={words.ports[i] + (others.length ? ' ↔ ' + others.join(', ') : '')}
            title={words.ports[i]} onPointerDown={e => begin(e, i)} onPointerMove={e => setTip(aim(e))}
            onPointerUp={end} onPointerCancel={cancel} onLostPointerCapture={cancel}
            onClick={e => { if (!e.detail) choose(i); }}>
            <span>{terminals[i]}</span>
          </button>
        );
      })}
    </>
  );
}

const voltage = v => Number(v.toFixed(2)) + ' V';

function Lamp({ name, volts, children, removed }) {
  return (
    <div className={'wire-lamp wire-' + name} style={{ '--glow': volts / 6 }}>
      <div className="wire-halo" />
      {children}
      <div className="wire-id">{name} <b>{removed ? '—' : voltage(volts)}</b></div>
    </div>
  );
}

export default function Circuits({ copy, retry, onResult, onFailure }) {
  const [state, setState] = useState(initial);
  const [from, select] = useState(null);
  const [guide, setGuide] = useState('');
  const [history, setHistory] = useState([]);
  const [tested, setTested] = useState({});
  const reading = measure(state);
  const canvas = useRef(null);
  const model = useRef({ ...state, reading });
  const renderer = useRef(null);
  const done = tested.series && tested.parallel;
  const { wires, closed, removed, volts } = state;
  const { kind, solved, hint } = reading;
  const ready = new Set(wires.map(pair => linkId(...pair)));
  const missing = guide ? guides[guide].filter(pair => !ready.has(linkId(...pair))) : [];

  useEffect(() => {
    try { renderer.current = mount(canvas.current, model, onFailure); }
    catch { onFailure(); }
    return () => renderer.current?.dispose();
  }, [onFailure]);

  useEffect(() => {
    model.current = { ...state, reading: measure(state) };
    renderer.current?.request();
  }, [state]);

  useEffect(() => {
    if (solved && !tested[kind]) {
      const next = { ...tested, [kind]: true };
      setTested(next);
      setGuide('');
      if (next.series && next.parallel) onResult('success');
    }
  }, [kind, solved, tested, onResult]);

  const turn = React.useCallback(v => setState(s => ({ ...s, volts: clampVoltage(v) })), []);
  function edit(patch) {
    select(null);
    setState(s => ({ ...s, ...patch }));
  }
  function rewire(next) {
    if (next === wires) return select(null);
    setHistory(previous => [...previous.slice(-31), wires]);
    edit({ wires: next });
  }
  function join(a, b) { rewire(connect(wires, a, b)); }
  function undo() {
    if (from !== null) return select(null);
    if (!history.length) return;
    edit({ wires: history[history.length - 1] });
    setHistory(previous => previous.slice(0, -1));
  }
  function reset() {
    edit(initial());
    setHistory([]);
    setGuide('');
    setTested({});
    onResult('');
  }
  const status = from !== null ? terminals[from] + ' → ' + copy.pick :
    solved ? copy.connected + ' ' + (done ? copy.success : copy.other) : copy[hint];

  return (
    <div className="wire-lab" onKeyDown={e => { if (e.key === 'Escape') select(null); }}>
      <div className="wire-tracker" role="group" aria-label={copy.hints}>
        <span>{copy.hints}</span>
        {Object.keys(guides).map(type => (
          <button key={type} type="button" aria-pressed={guide === type}
            onClick={() => setGuide(guide === type ? '' : type)}>
            {tested[type] && '✓ '}{copy[type]}
          </button>
        ))}
      </div>
      <div className="wl-window wire-bench" style={{ backgroundImage: "url('/labs/circuits/bench.webp')" }}>
        <div className="wire-shadow" />
        <div className="wire-shadow wire-sa" />
        <div className="wire-shadow wire-sb" />
        <div className="wire-shadow wire-ss" />
        <canvas aria-hidden="true" ref={canvas} />
        <div className={'wire-panel' + (kind === 'short' ? ' trip' : '')}>
          <b>{kind === 'short' ? '—' : volts.toFixed(1)} V</b>
          <b>{reading.amps.toFixed(2)} A</b>
        </div>
        <VoltageDial label={copy.voltage} value={volts} set={turn} />
        <Lamp name="A" volts={reading.a} removed={removed}>
          <button type="button" className="wire-lift" aria-label={removed ? copy.reconnect : copy.disconnect}
            title={removed ? copy.reconnect : copy.disconnect} onClick={() => edit({ removed: !removed })} />
        </Lamp>
        <Lamp name="B" volts={reading.b} />
        <button type="button" className="wire-lever" style={at(lever)} aria-pressed={closed}
          title={copy.toggle} aria-label={copy.toggle} onClick={() => edit({ closed: !closed })}>
          <span>{closed ? 'I' : 'O'}</span>
        </button>
        <Wiring words={copy} wires={wires} join={join} missing={missing} from={from} select={select} />
      </div>
      <div className="wl-instruments">
        <div className="wl-valve">
          <label htmlFor="circuit-volts">{copy.voltage} <b>{volts.toFixed(1)} V</b></label>
          <input id="circuit-volts" type="range" min="0" max="6" step="0.5" value={volts}
            onChange={e => turn(Number(e.target.value))} />
          <output className={'wire-state ' + kind}>{copy.states[kind]}</output>
        </div>
        <div className={'wl-outcome' + (solved ? ' success' : kind === 'short' ? ' late' : '')}>
          <p role="status">
            {status}
            {missing.length > 0 && (
              <span className="wire-pairs">
                <b>{copy[guide]}</b>
                {missing.map(([a, b]) => <span key={linkId(a, b)}>{terminals[a]} ↔ {terminals[b]}</span>)}
              </span>
            )}
          </p>
          <div>
            <button type="button" disabled={!history.length && from === null} onClick={undo}>↶ {copy.undo}</button>
            <button type="button" disabled={!wires.length}
              onClick={() => { rewire([]); edit({ removed: false }); }}>{copy.clearWires}</button>
            {done && <button type="button" onClick={reset}>{retry}</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
