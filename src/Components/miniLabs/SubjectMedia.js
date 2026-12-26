import React, { useEffect, useRef, useState } from 'react';
import directory from '../../i18n/freeLabs.json';
import { freeLabs } from '../../data/freeLabs';
import { getLocalizedPath } from '../../i18n';
import { subjectFilm } from '../../data/subjectFilms';
import './SubjectMedia.css';

function Instrument({ subject, words, item, path }) {
  const [status, setStatus] = useState('idle');
  const [setting, setSetting] = useState(0);
  const canvas = useRef(null);
  const action = useRef(null);
  const view = useRef(null);
  const drag = useRef(null);
  const state = useRef({ rotation: 0, setting: 0 });
  const active = status === 'loading' || status === 'ready';

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    const fail = () => {
      if (cancelled) return;
      // A rotation button may be about to disappear after context loss.
      if (action.current?.parentElement.contains(document.activeElement)) action.current.focus();
      drag.current = null;
      setStatus('failed');
    };
    import('./instrumentScene').then(async ({ loadInstrument, mount }) => {
      const create = await loadInstrument(subject);
      if (cancelled) return;
      view.current = mount(canvas.current, create, state, fail);
      setStatus('ready');
    }).catch(fail);
    return () => {
      cancelled = true;
      view.current?.dispose();
      view.current = null;
    };
  }, [active, subject]);

  function rotate(degrees) {
    state.current.rotation = (state.current.rotation + degrees) % 360;
    view.current.request();
  }

  function change() {
    const next = (setting + 1) % item.settings.length;
    state.current.setting = next;
    setSetting(next);
    view.current.request();
  }

  const ready = status === 'ready';
  return (
    <div className="instrument">
      <h3>{item.name}</h3>
      <div className="instrument-stage">
        {!ready && <img width="384" height="384" loading="lazy" src={path + '-model.webp'} alt={item.name} />}
        {active && <canvas ref={canvas} aria-hidden={!ready} aria-label={item.name} role="img"
          onPointerDown={event => {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = { id: event.pointerId, x: event.clientX };
          }}
          onPointerMove={event => {
            if (!ready || drag.current?.id !== event.pointerId) return;
            rotate(event.clientX - drag.current.x);
            drag.current.x = event.clientX;
          }}
          onLostPointerCapture={() => { drag.current = null; }} />}
      </div>
      <div className="instrument-controls">
        {ready && <button type="button" aria-label={words.left} onClick={() => rotate(-30)}>↶</button>}
        <button ref={action} className="instrument-action" type="button" aria-disabled={status === 'loading'}
          onClick={ready ? change : () => setStatus('loading')}>
          {ready ? item.action : status === 'loading' ? words.loading : words.open}
        </button>
        {ready && <button type="button" aria-label={words.right} onClick={() => rotate(30)}>↷</button>}
      </div>
      <span className="instrument-reading" role="status">
        {status === 'failed' && words.unavailable}
        {ready && item.settings[setting] + ' · ' + words.drag}
      </span>
    </div>
  );
}

export default function SubjectMedia({ subject, language }) {
  const { words, item, path } = subjectFilm(subject, language);
  const lab = freeLabs(language).find(entry => entry.subject === subject && entry.href.endsWith('#mini-lab'));
  return (
    <section className="lab-band lab-band--tint subject-media" data-lab-band="light" data-lab-section aria-labelledby="film-title">
      <div className="container">
        <h2 className="section-title" id="film-title">{item.title}</h2>
        <div className="subject-media-grid">
          <figure>
            <video id="lab-film" controls playsInline preload="none" width="1280" height="720"
              poster={path + '.webp'} src={path + '.mp4'}
              aria-labelledby="film-title" aria-describedby="film-caption" />
            <figcaption id="film-caption">{item.caption}</figcaption>
            <div className="subject-media-links">
              <a href={lab.href}>{lab.heading} →</a>
              <a href={getLocalizedPath('/free-labs/', language)}>{directory[language].heading} →</a>
            </div>
          </figure>
          <Instrument key={subject} subject={subject} words={words} item={item} path={path} />
        </div>
      </div>
    </section>
  );
}
