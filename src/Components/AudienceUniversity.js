import React, { useState } from 'react';
import Liquid from './Liquid';
import BuilderDemo from './BuilderDemo';
import { Choice, Quote } from './AudienceParts';

// A mock course page. It shows where a lab sits in a learning management
// system. The two platforms named are the ones the FAQ lists for LTI.
export function LmsLaunch({ t, shared }) {
  const [platform, setPlatform] = useState(0);
  const [open, setOpen] = useState(false);
  const names = ['Canvas', 'Blackboard', t.lms.other];
  const [notes, prelab, booking] = t.lms.items;
  return (
    <div className="aud-bench aud-lms">
      <div className="ft-buttons" role="group" aria-label={t.lms.choose}>
        {names.map((name, i) => (
          <button key={name} type="button" aria-pressed={platform === i}
            onClick={() => { setPlatform(i); setOpen(false); }}>{name}</button>
        ))}
      </div>
      <div className="aud-course">
        <div className="aud-course-bar">
          <i /><i /><i />
          <span>{names[platform]} · {t.lms.title}</span>
          <small>{shared.illustration}</small>
        </div>
        {/* The course page and the lab share one space, so opening the lab never moves the page. */}
        <div className="aud-stage">
          <div className={'aud-module' + (open ? ' off' : '')}>
            <b>{t.lms.module}</b>
            <ul>
              <li>{notes}</li>
              <li className="aud-launch">
                <span>{prelab}<small>WhimsyLabs · LTI</small></span>
                <button type="button" onClick={() => setOpen(true)}>{t.lms.open} ↗</button>
              </li>
              <li>{booking}</li>
            </ul>
          </div>
          <div className={'aud-lab-view' + (open ? '' : ' off')}>
            <img src="/labs/titration/preview.webp" alt={prelab} loading="lazy" />
            <strong>{prelab}</strong>
            <button type="button" onClick={() => setOpen(false)}>← {t.lms.back}</button>
          </div>
        </div>
      </div>
      <p className="aud-note" role="status">
        {open ? t.lms.opened : platform === 2 ? t.lms.otherNote : t.lms.closed}
      </p>
    </div>
  );
}

function Flask() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 3.5V9L5.2 16.8C4.5 18 5.3 19.3 6.6 19.3H17.4C18.7 19.3 19.5 18 18.8 16.8L14 9V3.5M8.2 3.5H15.8"
        fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Before, during and after a timetabled session. All three steps stay
// readable. Choosing one fills the tube as far as that step.
export function PreLab({ t }) {
  const [active, setActive] = useState(0);
  return (
    <section className="ft-wrap ft-section ft-split aud-prelab" id="pre-lab">
      <div>
        <h2>{t.prelabTitle}</h2>
        {t.steps.map(([title, text], i) => (
          <div key={title} className={'ft-step' + (active === i ? ' selected' : '')}>
            <h3><button type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{title}</button></h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className="aud-timeline" aria-hidden="true">
        <div className="aud-tube"><span style={{ width: (active + 1) / t.steps.length * 100 + '%' }} /></div>
        <ol>
          {t.steps.map(([title], i) => (
            <li key={title} className={i <= active ? 'reached' : ''}><Flask /><b>{title}</b></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function UniversityBody({ language, t, url }) {
  const links = [url('/experiment-builder/'), '#quote'];
  return <>
    <Liquid section="builder">
      <section className="ft-wrap ft-section ft-split" id="custom-labs">
        <div>
          <h2>{t.customTitle}</h2>
          <p>{t.customLead}</p>
        </div>
        <Choice label={t.customTitle} options={t.routes}>
          {i => <a href={links[i]}>{t.routes[i][2]} →</a>}
        </Choice>
      </section>
      <div className="ft-build">
        <BuilderDemo language={language} compact numbered={false} help={t.customTry} />
      </div>
    </Liquid>
    <Liquid section="practice">
      <section className="ft-wrap ft-section ft-split" id="integration">
        <div>
          <h2>{t.integrationTitle}</h2>
          <p>{t.integrationText}</p>
        </div>
        <div className="aud-card">
          <h3>{t.safelabTitle}</h3>
          <p>{t.safelabText}</p>
          {/* SafeLab is an English-only page, so the link has no language prefix. */}
          <a href="/industrial/">{t.safelabLink} →</a>
        </div>
      </section>
    </Liquid>
    <Liquid section="tour">
      <Quote language={language} audience="university" t={t} url={url} />
    </Liquid>
  </>;
}
