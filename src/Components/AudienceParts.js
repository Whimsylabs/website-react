import React, { useState } from 'react';
import { routes, sources } from '../data/audiences';
import plans from '../i18n/schoolPlans.json';
import { trackAudienceEvent } from '../utils/audienceEvents';

// The answer-first block. A short direct answer, then the facts a head of
// science or a lab manager checks first. Plain markup, so it reads the same
// to a person, a search engine and an answer engine.
export function Facts({ t }) {
  return (
    <section className="ft-wrap ft-section aud-facts" id="glance">
      <h2>{t.factsTitle}</h2>
      <div className="ft-split">
        <p className="aud-answer">{t.answer}</p>
        <dl>
          {t.facts.map(([term, text]) => (
            <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// Every panel stays in the HTML so the copy is readable without JavaScript.
// Styles hide the ones that are not selected.
export function Choice({ label, options, start = 0, cat = false, children }) {
  const [active, choose] = useState(start);
  const panels = options.map(([name, text], i) => (
    <div key={name} className={'aud-panel' + (i === active ? ' selected' : '')}>
      <b>{name}</b> {text}
      {children && children(i)}
    </div>
  ));
  return (
    <div className="aud-choice">
      <div className="ft-buttons" role="group" aria-label={label}>
        {options.map(([name], i) => (
          <button key={name} type="button" aria-pressed={i === active} onClick={() => choose(i)}>{name}</button>
        ))}
      </div>
      {cat ? (
        <div className="aud-says" aria-live="polite">
          <img src="/images/Cat_only2.svg" alt="WhimsyCat" loading="lazy" />
          <div className="aud-bubble">{panels}</div>
        </div>
      ) : <div aria-live="polite">{panels}</div>}
    </div>
  );
}

// A plain GET form. It carries the audience and a rough headcount to the
// contact page, and still works before React has loaded.
export function Quote({ language, audience, t, url, children }) {
  const [count, setCount] = useState(audience === 'primary' ? '200' : '150');
  const id = 'aud-count';
  return (
    <section className="ft-wrap ft-section ft-split aud-quote" id="quote">
      <div>
        <h2>{t.quoteTitle}</h2>
        <p>{t.quoteText}</p>
        {children}
      </div>
      <form className="ft-register ft-form" action={url('/contact/')} method="get"
        onSubmit={() => trackAudienceEvent('school_quote_start', sources[audience])}>
        <input type="hidden" name="from" value={sources[audience]} />
        <label htmlFor={id}>{t.count}</label>
        <input id={id} name="pupils" type="number" min="1" step="1" inputMode="numeric"
          value={count} onChange={e => setCount(e.target.value)} />
        <input className="aud-range" type="range" min="10" max="1000" step="10" aria-label={t.count}
          value={Math.min(1000, Math.max(10, Number(count) || 10))} onChange={e => setCount(e.target.value)} />
        <button type="submit">{t.quoteAction} →</button>
        <small>{plans[language].enquiry}</small>
      </form>
    </section>
  );
}

export function Questions({ audience, t, shared, url }) {
  return (
    <section className="ft-wrap ft-bottom" id="questions">
      <div>
        <h2>{t.faqTitle}</h2>
        {t.faq.map(([question, answer], i) => (
          <details key={question} open={i === 0}><summary>{question}</summary><p>{answer}</p></details>
        ))}
        <a href={url('/faq/')}>{shared.allFaq} →</a>
      </div>
      <nav className="aud-stages" aria-label={shared.stagesNav}>
        <h2>{shared.stagesTitle}</h2>
        {Object.keys(routes).map(key => (
          <a key={key} href={url(routes[key] + '/')} aria-current={key === audience ? 'page' : undefined}>
            <strong>{shared.nav[key]} →</strong>
            <span>{shared.blurb[key]}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}
