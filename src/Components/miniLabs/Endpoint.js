import React, { useCallback, useEffect, useRef, useState } from 'react';
import { mount } from './titrationScene';
import {
  prepare, turn, stopMotion, toggleSwirl, record, status, ENDPOINT, LIMIT, START,
  TAP_TRAVEL, angleFor, positionFor,
} from './titrationModel';

function snapshot(s) {
  return {
    angle: s.angle, swirling: s.swirling, reading: s.reading, result: s.result,
    clear: s.mixed >= ENDPOINT, message: status(s),
  };
}

function Scale({ reading, format, label }) {
  const y = 12 + (reading - START) * 1.2;
  return (
    <div className="wl-scale">
      <svg viewBox="0 0 82 144" aria-hidden="true">
        <rect x="8" y="1" width="36" height="142" rx="4" fill="#e7f9ff" />
        <path d={'M9 ' + (y - 5) + ' Q26 ' + (y + 5) + ' 43 ' + (y - 5) + ' V142 H9Z'} fill="#80cef4" />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i} transform={'translate(0,' + (12 + i * 12) + ')'}>
            <path d={'M44 0 H' + (i % 5 ? 34 : 24)} stroke="#203253" />
            {i % 5 === 0 && <text x="47" y="4" fill="#fff" fontSize="11">{format(START + i * 10, 1)}</text>}
          </g>
        ))}
        <path d={'M9 ' + (y - 5) + ' Q26 ' + (y + 5) + ' 43 ' + (y - 5)} fill="none" stroke="#163fa2" strokeWidth="2" />
        <path d={'M0 ' + y + ' h44'} stroke="#822758" strokeDasharray="3 2" strokeWidth="1.5" />
      </svg>
      <span className="wl-readout" aria-label={label}>{format(reading)} mL</span>
    </div>
  );
}

export default function Endpoint({ copy, retry, language, onResult, onFailure }) {
  const model = useRef(prepare());
  const [view, setView] = useState(() => snapshot(model.current));
  const [held, setHeld] = useState(false);
  const tap = useRef(null);
  const stage = useRef(null);
  const renderer = useRef(null);
  const canvas = useRef(null);
  const adjustment = useRef(null);
  const last = useRef(view);
  const format = (number, places = 2) => (number / 100).toLocaleString(language === 'jp' ? 'ja' : language,
    { minimumFractionDigits: places, maximumFractionDigits: places });

  const sync = useCallback(() => {
    const next = snapshot(model.current);
    if (Object.keys(next).some(k => next[k] !== last.current[k])) {
      last.current = next;
      setView(next);
    }
  }, []);

  const perform = useCallback(action => {
    action(model.current);
    sync();
    renderer.current?.request();
  }, [sync]);

  const release = useCallback(() => {
    adjustment.current = null;
    setHeld(false);
  }, []);

  useEffect(() => {
    const element = tap.current;
    const board = stage.current;
    try {
      renderer.current = mount(canvas.current, model, sync, onFailure);
    } catch {
      onFailure();
      return;
    }
    // A trackpad emits many tiny deltas for one gesture. Accumulate them
    // without allowing a large wheel event to skip the slow drip setting.
    let scroll = 0;
    let lastWheel = 0;
    function wheel(event) {
      if (event.ctrlKey || !event.deltaY || model.current.result || model.current.reading === LIMIT) return;
      event.preventDefault();
      if (event.timeStamp - lastWheel > 180 || scroll * event.deltaY < 0) scroll = 0;
      lastWheel = event.timeStamp;
      scroll += event.deltaY * (event.deltaMode === 0 ? 1 : 72);
      if (Math.abs(scroll) < 72) return;
      scroll = 0;
      release();
      element.focus({ preventScroll: true });
      perform(s => turn(s, s.angle - 2 * Math.sign(event.deltaY)));
    }
    function pause() {
      scroll = 0;
      release();
      perform(stopMotion);
    }
    const observer = typeof IntersectionObserver === 'undefined' ? null :
      new IntersectionObserver(entries => { if (!entries[0].isIntersecting) pause(); });
    observer?.observe(board);
    element.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('blur', pause);
    document.addEventListener('visibilitychange', pause);
    element.focus({ preventScroll: true });
    return () => {
      observer?.disconnect();
      element.removeEventListener('wheel', wheel);
      window.removeEventListener('blur', pause);
      document.removeEventListener('visibilitychange', pause);
      renderer.current.dispose();
    };
  }, [onFailure, perform, release, sync]);

  function down(event) {
    if (event.button !== 0 || event.isPrimary === false || view.result || view.reading === LIMIT) return;
    if (adjustment.current) return release();
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture?.(event.pointerId);
    adjustment.current = { x: event.clientX, start: positionFor(view.angle), moved: false, pointer: event.pointerId };
    setHeld(true);
  }

  function move(event) {
    const grab = adjustment.current;
    if (!grab || grab.pointer !== event.pointerId) return;
    const dx = event.clientX - grab.x;
    if (Math.abs(dx) > 2) grab.moved = true;
    if (grab.moved) perform(s => turn(s, angleFor(grab.start + dx)));
  }

  function up(event) {
    const grab = adjustment.current;
    if (!grab || grab.pointer !== event.pointerId) return;
    if (event.pointerType === 'touch' && !grab.moved) {
      perform(s => turn(s, s.angle ? 0 : 2));
    }
    if (event.pointerType !== 'mouse' || grab.moved) release();
  }

  function save() {
    release();
    if (model.current.result) return;
    perform(record);
    if (model.current.result) onResult(model.current.result);
  }

  function key(event) {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const isButton = event.target.tagName === 'BUTTON';
    switch (event.key.toLowerCase()) {
      case 'escape': release(); break;
      case 'y':
        if (!event.repeat) perform(toggleSwirl);
        break;
      case 'enter':
        if (isButton) return;
        save();
        break;
      case 'home': release(); perform(s => turn(s, 0)); break;
      case 'end': release(); perform(s => turn(s, 90)); break;
      case 'arrowup': case 'arrowright':
        release(); perform(s => turn(s, s.angle + 2)); break;
      case 'arrowdown': case 'arrowleft':
        release(); perform(s => turn(s, s.angle - 2)); break;
      default: return;
    }
    event.preventDefault();
  }

  function reset() {
    release();
    model.current = prepare();
    onResult('');
    sync();
    renderer.current.request();
    tap.current.focus({ preventScroll: true });
  }

  const locked = Boolean(view.result) || view.reading === LIMIT;
  return (
    <div className="wl-console" ref={stage} onKeyDown={key}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) release(); }}>
      <div className={'wl-window' + (held ? ' wl-held' : '')} onPointerMove={move}
        onPointerDown={e => { if (!tap.current.contains(e.target)) release(); }}
        onPointerLeave={() => { if (!tap.current.hasPointerCapture?.(adjustment.current?.pointer || 0)) release(); }}>
        <img src="/labs/titration/bench.webp" alt="" role="presentation" draggable="false" />
        <canvas ref={canvas} aria-hidden="true" />
        <Scale reading={view.reading} label={copy.scale} format={format} />
        <div ref={tap} role="slider" tabIndex="0" aria-label={copy.tap} aria-valuenow={view.angle}
          aria-valuemin="0" aria-valuemax="90" aria-valuetext={view.angle + '°'} aria-disabled={locked}
          aria-describedby="wl-method" className="wl-tap" onPointerDown={down} onPointerUp={up}
          onPointerCancel={release}>
          <span>{held ? '↔ ' + view.angle + '°' : copy.tap + ' ↔'}</span>
        </div>
        <button className="wl-flask" type="button" onClick={() => perform(toggleSwirl)}
          aria-keyshortcuts="Y" aria-pressed={view.swirling} disabled={Boolean(view.result)}>
          <span>{view.swirling ? copy.stop : copy.swirl} <kbd>Y</kbd></span>
        </button>
        <div className="wl-colour" aria-live="polite" aria-atomic="true">
          <i className={view.clear ? 'wl-clear' : ''} />{view.clear ? copy.clear : copy.pink}
        </div>
      </div>
      <div className="wl-instruments">
        <div className="wl-valve">
          <label htmlFor="wl-opening">{copy.tap} <b>{view.angle}°</b></label>
          <input id="wl-opening" type="range" min="0" max={TAP_TRAVEL} value={Math.round(positionFor(view.angle))}
            aria-valuetext={view.angle + '°'} disabled={locked}
            onChange={e => { release(); perform(s => turn(s, angleFor(+e.target.value))); }} />
          <button type="button" disabled={locked} onClick={() => { release(); perform(s => turn(s, 0)); }}>{copy.close}</button>
        </div>
        <div className={'wl-outcome ' + view.result}>
          <p role="status">{copy[view.message]}</p>
          <div>
            <button type="button" className="wl-save" onClick={save} disabled={Boolean(view.result)}>{copy.save}</button>
            <button type="button" onClick={reset}>{retry} ↻</button>
          </div>
        </div>
      </div>
    </div>
  );
}
