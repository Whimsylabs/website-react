import React, { useEffect, useRef, useState } from 'react';
import mountBench from './featureLab';

export default function FeatureBench({ copy }) {
  const root = useRef(null);
  const [record, setRecord] = useState({ broken: 0, hot: 0, hint: 'grab' });
  useEffect(() => {
    const host = root.current;
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let dispose;
    function refresh() {
      dispose?.();
      if (quiet?.matches || !window.IntersectionObserver) return;
      dispose = mountBench(host, (broken, hot, burn) => {
        setRecord({ broken, hot, hint: burn ? 'boom' : 'oops' });
      });
    }
    refresh();
    quiet?.addEventListener?.('change', refresh);
    return () => {
      quiet?.removeEventListener?.('change', refresh);
      dispose?.();
    };
  }, []);

  function tryIt(burn) {
    const host = root.current;
    if (host.querySelector('.is-live')) {
      host.dispatchEvent(new CustomEvent('experiment', { detail: burn ? 'burn' : 'drop' }));
    } else {
      setRecord(r => ({ broken: r.broken + (burn ? 0 : 1), hot: r.hot + (burn ? 1 : 0), hint: burn ? 'boom' : 'oops' }));
    }
  }
  return (
    <div className="ft-bench" ref={root}>
      <div className="ft-whisper">
        <img src="/images/Cat_only2.svg" alt="WhimsyCat" />
        <span role="status">{copy[record.hint]}</span>
      </div>
      <div data-feat-drop="">
        <canvas aria-hidden="true" />
        <img src="/images/cat_beaker.svg" alt="" />
      </div>
      <div className="ft-buttons">
        <button type="button" onClick={() => tryIt(false)}>↓ {copy.drop}</button>
        <button type="button" onClick={() => tryIt(true)}>♨ {copy.heat}</button>
      </div>
      <div className="ft-damage" aria-live="polite">
        <span>{copy.broken} <b>{record.broken}</b></span>
        <span>{copy.overheated} <b>{record.hot}</b></span>
        <span>{copy.damage} <b>£0.00</b></span>
      </div>
    </div>
  );
}
