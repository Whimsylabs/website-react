import React, { useEffect, useRef, useState } from 'react';
import { prepare, turn, START, ENDPOINT, DROP } from './miniLabs/titrationModel';
import titration from '../i18n/titrationStudio.json';
import students from '../i18n/students.json';

const fresh = () => ({ ...prepare(), target: START });

export default function FeatureTrial({ language, copy }) {
  const t = titration[language];
  const model = useRef(fresh());
  const mount = useRef(null);
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);
  const [reading, setReading] = useState(START);
  const [busy, setBusy] = useState(false);
  const [actions, setActions] = useState([]);
  const clear = reading >= ENDPOINT;

  useEffect(() => {
    let disposed = false;
    function finish() {
      const state = model.current;
      if (state.mixed === state.target) {
        setReading(state.target);
        setBusy(false);
      }
    }
    function fallback() {
      if (disposed) return;
      mount.current?.dispose();
      mount.current = null;
      setReady(false);
      model.current.mixed = model.current.target;
      finish();
    }
    if (!navigator.connection?.saveData && window.WebGL2RenderingContext) {
      import('./miniLabs/featureScene').then(({ mountPreview }) => {
        if (disposed) return;
        mount.current = mountPreview(canvas.current, model, finish, fallback);
        setReady(true);
      }).catch(fallback);
    }
    return () => {
      disposed = true;
      mount.current?.dispose();
      mount.current = null;
    };
  }, []);

  function dispense(count) {
    const state = model.current;
    if (state.target !== state.mixed || state.mixed >= ENDPOINT) return;
    state.target += count * DROP;
    setActions(previous => [...previous, count]);
    if (mount.current) {
      setBusy(true);
      state.swirling = true;
      turn(state, 17);
      mount.current.request();
    } else {
      // The same exercise works before the 3D chunk arrives or without WebGL.
      state.reading = state.landed = state.mixed = state.target;
      setReading(state.target);
    }
  }

  function reset() {
    model.current = fresh();
    setReading(START);
    setBusy(false);
    setActions([]);
    mount.current?.request();
  }

  const message = busy ? copy.mixing : reading === START ? copy.goal :
    clear ? (reading === ENDPOINT ? t.success : t.late) : t.early;
  const number = (reading / 100).toLocaleString(language === 'jp' ? 'ja' : language, { minimumFractionDigits: 2 });
  return (
    <section className="ft-trial" aria-label={t.title}>
      <div className="ft-stage">
        <img src={'/labs/titration/' + (ready || clear ? 'bench' : 'preview') + '.webp'}
          alt={ready || clear ? '' : t.preview} />
        <canvas ref={canvas} aria-hidden="true" />
        {!ready && clear && (
          <svg className="ft-result" viewBox="0 0 960 720" aria-hidden="true">
            <ellipse cx="480" cy="642" rx="58" ry="14" fill="#40324f" opacity=".25" />
            <path d="M462 479v64l-32 79q-4 20 50 20t50-20l-32-79v-64Z"
              stroke="white" strokeWidth="3" fill="#c6ebff" fillOpacity=".28" />
            <ellipse cx="480" cy="480" rx="18" ry="5" fill="none" stroke="white" strokeWidth="3" />
            <ellipse cx="480" cy="593" rx="38" ry="12" fill="#dcf6ff" stroke="white" opacity=".8" />
          </svg>
        )}
        <div className="ft-meter">
          <strong>{number} mL</strong>
          <span><i className={clear ? 'clear' : ''} />{clear ? t.clear : t.pink}</span>
        </div>
        <div className="ft-badge">{ready ? '3D · ' : ''}{copy.preview}</div>
      </div>
      <div className="ft-instruments">
        <h2>{t.title}</h2>
        <p role="status">{message}</p>
        <div className="ft-buttons">
          {[1, 5].map(n => <button key={n} type="button" disabled={busy || clear}
            onClick={() => dispense(n)}>+ {n === 1 ? copy.one : copy.five}</button>)}
          <button type="button" onClick={reset} aria-label={students[language].retry}
            title={students[language].retry}>↻</button>
        </div>
        <div className="ft-trace">{copy.record} <b>{actions.length ? actions.join(' + ') : '—'}</b></div>
      </div>
    </section>
  );
}
