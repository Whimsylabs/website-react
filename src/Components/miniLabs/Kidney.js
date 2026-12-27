import React, { useEffect, useRef, useState } from 'react';
import copy from '../../i18n/kidney.json';
import './Kidney.css';

const pins = [[26, 45], [36, 31], [50, 40], [76, 80]];

export default function Kidney({ language, standalone = false }) {
  const words = copy[language];
  const canvas = useRef(null);
  const model = useRef({ open: 0, target: 0, part: 0, turn: 0 });
  const view = useRef(null);
  const [open, setOpen] = useState(false);
  const [turn, setTurn] = useState(0);
  const [part, setPart] = useState(0);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const drag = useRef(null);

  useEffect(() => {
    if (!started) return;
    let cancelled = false;
    function fallback() {
      view.current?.dispose();
      view.current = null;
      if (!cancelled) setReady(false);
    }
    import('./kidneyScene').then(({ mountKidney }) =>
      mountKidney(canvas.current, model, () => cancelled, fallback)
    ).then(renderer => {
      if (cancelled) return renderer?.dispose();
      view.current = renderer;
      setReady(true);
    }).catch(fallback);
    return () => {
      cancelled = true;
      fallback();
    };
  }, [started]);

  function select(index) {
    model.current.part = index;
    setPart(index);
    view.current?.request();
  }

  function rotate(angle) {
    const value = Math.max(-60, Math.min(60, Math.round(angle)));
    model.current.turn = value;
    setTurn(value);
    view.current?.request();
  }

  function toggle() {
    model.current.target = open ? 0 : 1;
    setOpen(!open);
    setStarted(true);
    rotate(0);
    select(0);
  }

  return (
    <section className="renal" id="kidney" aria-labelledby="kidney-title">
      <div className="renal-inner">
        <div className="renal-stage">
          <img hidden={ready} src={'/labs/kidney/' + (open ? 'open' : 'whole') + '.webp'}
            alt={words.title} width="640" height="564" loading="lazy" />
          {open && !ready && <i style={{ left: pins[part][0] + '%', top: pins[part][1] + '%' }} />}
          <canvas ref={canvas} hidden={!ready} aria-hidden="true"
            onPointerDown={e => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, turn };
            }}
            onPointerMove={e => {
              if (drag.current) rotate(drag.current.turn + (e.clientX - drag.current.x) * .5);
            }}
            onLostPointerCapture={() => { drag.current = null; }} />
        </div>
        <div className="renal-info">
          <h2 id="kidney-title">{standalone ? words.question : words.title}</h2>
          {!standalone && <p>{words.question}</p>}
          <div className="renal-tools">
            <button type="button" aria-expanded={open} onClick={toggle}>{open ? words.close : words.open} {open ? '↶' : '↗'}</button>
            {ready && <label>{words.rotate}
              <input type="range" min="-60" max="60" value={turn} onChange={e => rotate(+e.target.value)} />
            </label>}
          </div>
          <div hidden={!open}>
            <div className="renal-tools">
              {words.parts.map((name, i) => (
                <button key={name} aria-pressed={i === part} type="button" onClick={() => select(i)}>{i+1} · {name}</button>
              ))}
            </div>
            <p aria-live="polite">{words.notes[part]}</p>
          </div>
          <noscript><ol>{words.parts.map((name, i) => <li key={name}>{name} · {words.notes[i]}</li>)}</ol></noscript>
        </div>
      </div>
    </section>
  );
}
