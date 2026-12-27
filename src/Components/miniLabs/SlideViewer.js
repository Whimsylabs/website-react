import React, { useRef, useState } from 'react';
import { artwork, layers, focusPlane, magnification, moveStage, objectives, optics, clamp } from './microscopeModel';
import './SlideViewer.css';

const initial = { mode: 'compare', lens: 1, x: 0, y: 0, focus: 50, light: 65, divider: 50 };
const arrows = { ArrowUp: [0,-1], ArrowDown: [0,1], ArrowLeft: [-1,0], ArrowRight: [1,0] };

function Specimen({ view, sample, split }) {
  // Both pre-mounted slides start at their own focal plane. The slider moves
  // relative to that plane, so the same control works on both sides.
  const { lens, x, y, light, focus, divider } = view;
  const { blur } = optics({ sample, lens, light, fine: 0,
    coarse: focusPlane(sample) + (focus - 50) / 6 });
  return <div className="slide-layer" style={{
    clipPath: split ? 'inset(0 0 0 ' + divider + '%)' : undefined,
    filter: 'brightness(' + (0.1 + light * 0.014) + ')',
  }}>
    {layers.map((layer, i) => <img key={layer} src={artwork(sample, layer)} draggable="false" alt=""
      style={{ transform: 'scale(' + magnification(lens) + ') translate(' + x*100 + '%, ' + y*100 + '%)',
        filter: 'blur(' + blur[i].toFixed(2) + 'cqw)' }}/>)}
  </div>;
}

export default function SlideViewer({ t, lab }) {
  const [view, setView] = useState(initial);
  const [unknown, setUnknown] = useState(0);
  const [guess, setGuess] = useState(null);
  const drag = useRef(null);
  const { lens, mode, light, focus, divider } = view;
  const comparing = mode === 'compare';
  const mystery = mode === 'mystery';
  const sample = mystery ? unknown : mode === 'potato' ? 1 : 0;
  const zoom = magnification(lens);
  const patch = values => setView(prev => ({ ...prev, ...values }));
  const pan = (dx,dy) => patch(moveStage(view, view.x + dx / zoom, view.y + dy / zoom));
  function choose(next) {
    setGuess(null);
    if (next === 'mystery') {
      setUnknown(Math.floor(Math.random() * 2));
      patch({ mode: next, lens: 1, focus: 50, light: 65,
        x: (Math.random() - .5) * .5, y: (Math.random() - .5) * .5 });
    } else patch({ mode: next });
  }
  function start(e) {
    if (!e.isPrimary || e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, view, rect,
      split: comparing && Math.abs(e.clientX - rect.left - rect.width * divider / 100) < 18 };
  }
  function move(e) {
    const d = drag.current;
    if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    if (d.split) {
      patch({ divider: clamp(Math.round((e.clientX - d.rect.left) * 100 / d.rect.width), 0, 100) });
    } else {
      const scale = zoom * d.rect.width;
      patch(moveStage(view, d.view.x + (e.clientX - d.x)/scale, d.view.y + (e.clientY - d.y)/scale));
    }
  }
  function slider(key, label) {
    return <label>{label}
      <input type="range" min="0" max="100" value={view[key]}
        onChange={e => patch({ [key]: Number(e.target.value) })}/>
    </label>;
  }
  const feedback = light < 28 ? lab.dark : light > 92 ? lab.bright :
    Math.abs(focus-50) > 4 ? t.sharpen : t.pan;
  return <section className="slide-bench">
    <div className="sim-wrap">
      <div className="sim-buttons slide-modes" role="group" aria-label={lab.slides}>
        {['compare','onion','potato','mystery'].map((key,i) =>
          <button key={key} aria-pressed={mode === key} onClick={() => choose(key)}>
            {[t.compare, ...lab.samples, t.mystery][i]}
          </button>)}
      </div>
      <div className="slide-workspace">
        <div className="slide-stage">
          <div className="slide-field" role="group" tabIndex={0} aria-label={t.pan}
            onPointerDown={start} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }}
            onKeyDown={e => {
              const direction = arrows[e.key];
              if (!direction) return;
              e.preventDefault();
              pan(direction[0]*.08,direction[1]*.08);
            }}>
            <Specimen view={view} sample={sample}/>
            {comparing && <>
              <Specimen view={view} sample={1} split/>
              <span className="slide-line" style={{ left: divider + '%' }} aria-hidden="true"><b>↔</b></span>
            </>}
          </div>
          <div className="slide-key">
            {comparing ? lab.samples.map(s => <strong key={s}>{s}</strong>) :
              <strong>{mystery && guess !== sample ? t.mystery : lab.samples[sample]}</strong>}
          </div>
          {comparing && slider('divider',t.divider)}
        </div>
        <div className="slide-controls">
          <div className="slide-power"><span>{t.eye} × {objectives[lens]}×</span><output>{10*objectives[lens]}×</output></div>
          <div className="sim-buttons" role="group" aria-label={lab.lens}>
            {objectives.map((n,i) => <button aria-pressed={i===lens} key={n}
              onClick={() => patch({ lens:i, ...moveStage({ lens:i },view.x,view.y) })}>{n}×</button>)}
          </div>
          {slider('focus', t.focus)}
          {slider('light', lab.light)}
          <p role="status">{feedback}</p>
          <div className="sim-buttons">
            <button onClick={() => patch({ x:0,y:0,divider:50 })}>{t.centre}</button>
            <button onClick={() => { setView(initial); setGuess(null); }}>{t.reset}</button>
          </div>
          {mystery && <div className="slide-guess" role="group" aria-label={t.identify}>
            <strong>{t.identify}</strong>
            <div className="sim-buttons">
              {lab.samples.map((s,i) => <button key={s} aria-pressed={guess===i} onClick={() => setGuess(i)}>{s}</button>)}
            </div>
            <div role="status">{guess !== null && (guess === sample ? t.yes + ' ' + t.shapes : t.retry)}</div>
            {guess === sample && <button onClick={() => choose('mystery')}>{t.again} →</button>}
          </div>}
        </div>
      </div>
    </div>
  </section>;
}
