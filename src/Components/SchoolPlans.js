import React, { useState } from 'react';
import GuideHero from './GuideHero';
import Walkthrough from './Walkthrough';
import { EarlyBird } from './LaunchPages';
import { trackAudienceEvent } from '../utils/audienceEvents';
import { tiers, packageFor, subjects, devices, goals, validCount } from '../data/schoolPlans';
import plans from '../i18n/schoolPlans.json';
import students from '../i18n/students.json';
import launch from '../i18n/launch.json';
import './SchoolPlans.css';

function Calculator({ t, copy, dates, path }) {
  const [value, setValue] = useState('30');
  const tier = packageFor(value);
  return <form id="plan-enquiry" className="guide-panel plan-form" action={path('/contact/')} method="get"
    onSubmit={() => trackAudienceEvent('school_quote_start', 'school-pricing')}>
    <input type="hidden" name="from" value="school-pricing" />
    <label htmlFor="school-pupils">{copy.number}</label>
    <input id="school-pupils" name="pupils" type="number" min="1" step="1" max={Number.MAX_SAFE_INTEGER}
      inputMode="numeric" value={value} onChange={e => setValue(e.target.value)} aria-describedby="pupil-count-hint" />
    <div className="guide-options">
      {tiers.map(({ count }) => <button type="button" key={count} aria-pressed={Number(value) === count}
        onClick={() => setValue(String(count))}>{count}</button>)}
    </div>
    <p id="pupil-count-hint">{copy.sizeHint}</p>
    <output aria-live="polite">
      {tier ? <>
        {t.fit} · {tier.count} {dates.students}
        <span className="plan-capacity"><span style={{width: (100 * value / tier.count) + '%'}} /></span>
        <b>{tier.price} {t.net}</b>
        {tier.gross} {t.tax}
        {(Number(value) === 31 || Number(value) === 101) && <small>{t.cliff}</small>}
      </> : validCount(value) ? t.large : dates.six}
    </output>
    <span>{t.end}</span>
    <button className="school-action" type="submit">{copy.quote} →</button>
  </form>;
}

function Planner({ language, t, path, source, copy }) {
  const [lab, selectLab] = useState('microscopy');
  const example = students[language].challenges[lab];
  return <form id="plan-enquiry" className="guide-panel plan-form" action={path('/contact/')} method="get">
    <input type="hidden" name="from" value={source} />
    <h2>{t.plan}</h2>
    <div className="guide-options">
      {Object.entries(subjects).map(([id, labs]) => <button key={id} type="button"
        aria-pressed={labs.includes(lab)} onClick={() => selectLab(labs[0])}>{t[id]}</button>)}
    </div>
    <label>{t.lab}
      <select name="lab" value={lab} onChange={e => selectLab(e.target.value)}>
        {Object.values(subjects).flat().map(id =>
          <option key={id} value={id}>{students[language].challenges[id].heading}</option>)}
      </select>
    </label>
    <a className="plan-preview" href={path('/students/' + lab + '/')} target="_blank" rel="noreferrer">
      {lab === 'water-displacement' ? <svg viewBox="0 0 90 90" aria-hidden="true">
        <path d="M22 10v70h46V10" stroke="#281961" fill="#fff" strokeWidth="4"/>
        <path d="M24 38h42v40H24z" fill="#79cff4"/>
        <circle cx="48" cy="64" r="13" fill="#6030a4"/>
        <path stroke="#281961" strokeWidth="3" d="M22 22h15M22 32h9M22 42h15M22 52h9M22 62h15"/>
      </svg> : <img src={'/labs/' + lab + '/preview.webp'} alt="" />}
      <span aria-live="polite">{example.teaser} <b>{t.preview} ↗</b></span>
    </a>
    <div className="plan-pair">
      <label>{t.size}<input type="number" min="1" max={Number.MAX_SAFE_INTEGER} name="pupils" defaultValue="30" required /></label>
      <label>{t.device}<select name="device">{devices.map(id => <option key={id} value={id}>{t[id]}</option>)}</select></label>
    </div>
    <label>{t.goal}<select name="goal">{goals.map(id => <option key={id} value={id}>{t[id]}</option>)}</select></label>
    <button className="school-action" type="submit">{copy.request} →</button>
  </form>;
}

export default function SchoolPlans({ language, pricing, copy, article, path, source, title }) {
  const t = plans[language];
  const dates = launch[language];
  return <>
    <GuideHero id="school-plan" language={language} title={title} intro={article.intro}
      side={pricing ? <Calculator {...{ t, copy, dates, path }} /> : <Planner {...{ language, t, path, source, copy }} />}>
      {pricing ? <>
        <p>{article.included} <strong>{t.end}.</strong></p>
        <a href="#early-bird">{t.pricing} ↓</a>
        <a href={path('/school-trial/')}>{copy.trial} →</a>
      </> : <>
        <a href="#lesson-preview">▶ {t.watch}</a>
        <a href={path('/school-pricing/')}>{t.pricing} →</a>
      </>}
    </GuideHero>
    {pricing ? <>
      <EarlyBird language={language} full />
      <section className="school-spread plan-more">
        <div>
          <h2>{t.pricing}</h2>
          <p>{t.cliff}</p>
          <details><summary>{t.terms}</summary>{dates.full} {t.renew}</details>
          <details><summary>{t.cost}</summary>{t.budget}</details>
          <a href="https://www.gov.uk/guidance/buying-procedures-and-procurement-law-for-schools/research-and-prepare">DfE · Buying for schools ↗</a>
        </div>
        <Walkthrough compact route="/experiment-builder" id="builder-preview" language={language} />
      </section>
    </> : <section className="school-spread plan-more" id="lesson-preview">
      <div>
        <h2>{t.next}</h2>
        <p>{article.sections[0][1]}</p>
        <Walkthrough compact route="/school-trial" language={language} />
      </div>
      <div>
        <h2>{dates.audit}</h2>
        <p>{t.review}</p>
        <Walkthrough compact route="/ai-grading" id="grading-preview" language={language} />
        <a href={path('/ai-grading/')}>{dates.audit} →</a>
      </div>
    </section>}
  </>;
}
