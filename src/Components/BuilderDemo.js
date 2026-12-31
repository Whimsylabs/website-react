import React, { useEffect, useRef, useState } from 'react';
import builder from '../i18n/builder.json';
import launch from '../i18n/launch.json';
import journeys from '../i18n/journeys.json';
import { getLocalizedPath } from '../i18n';
import './BuilderDemo.css';

function Procedure({ words, preview, numbered }) {
  const [target, setTarget] = useState(25);
  const [fill, setFill] = useState(10);
  const complete = fill >= target;
  return (
    <div className="procedure-preview">
      <strong>{preview}</strong>
      <div className="step-block">
        <b>{numbered && '1 · '}{words.instruction}</b>
        <label className="rule-block">
          {words.rule}
          <select value={target} onChange={e => setTarget(+e.target.value)}>
            {[15,25,35,45].map(ml => <option key={ml} value={ml}>{ml} mL</option>)}
          </select>
        </label>
      </div>
      <div className="trial-volume">
        <div className="trial-tube" aria-hidden="true">
          <div style={{ height: fill * 2 + '%' }} />
          <i style={{ bottom: target * 2 + '%' }} />
        </div>
        <div>
          <label>{words.test} · <b>{fill} mL</b>
            <input type="range" min="0" max="50" step="5" value={fill}
              aria-valuetext={fill + ' mL'} onChange={e => setFill(+e.target.value)} />
          </label>
          <output aria-live="polite" className={complete ? 'met' : ''}>
            {complete ? '✓ ' + words.passed : '○ ' + words.waiting}
          </output>
        </div>
      </div>
    </div>
  );
}

// `help` replaces the default prompt where the audience is not school pupils.
export default function BuilderDemo({ language, compact = false, numbered = true, help }) {
  const words = builder[language];
  const blocks = useRef(null);
  const [pass, setPass] = useState(0);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const watcher = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) {
          target.classList.add('placed');
          watcher.unobserve(target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    const list = blocks.current;
    list.classList.add('assembling');
    Array.from(list.children).forEach(block => watcher.observe(block));
    return () => {
      watcher.disconnect();
      list.classList.remove('assembling');
    };
  }, [pass]);

  return (
    <section className="builder-demo" id="build-a-step">
      <div className="builder-layout">
        <div>
          <h2>{words.headline}</h2>
          <p>{help || words.help}</p>
          <ol key={pass} ref={blocks} className="builder-blocks">
            {words.stages.map((name, i) => (
              <li key={name} style={{ '--seq': i }}>
                <b>{numbered && (i + 1) + ' · '}{name}</b>
                {!compact && <span>{words.details[i]}</span>}
              </li>
            ))}
          </ol>
          {compact ? <a className="launch-link" href={getLocalizedPath('/experiment-builder/',language) + '#build-a-step'}>
            {journeys[language].builder} →
          </a> : <button type="button" className="demo-replay" onClick={() => setPass(pass + 1)}>↻ {words.replay}</button>}
        </div>
        <Procedure numbered={numbered} words={words} preview={launch[language].preview} />
      </div>
    </section>
  );
}
