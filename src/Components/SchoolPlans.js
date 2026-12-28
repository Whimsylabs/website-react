import React, { useState } from 'react';
import GuideHero from './GuideHero';
import Walkthrough from './Walkthrough';
import { EarlyBird } from './LaunchPages';
import { trackAudienceEvent } from '../utils/audienceEvents';
import { tiers, estimateFor, subjects, devices, goals, validCount } from '../data/schoolPlans';
import plans from '../i18n/schoolPlans.json';
import students from '../i18n/students.json';
import launch from '../i18n/launch.json';
import './SchoolPlans.css';

function PriceCurve({ estimate, label, change, tiers }) {
  const first = tiers[0];
  const last = tiers[tiers.length - 1];
  const x = count => 10 + 300 * (count - 1) / (last.count - 1);
  const y = net => 90 - 64 * (net - first.net) / (last.net - first.net);
  const line = 'M10 90 ' + tiers.map(p => 'L' + x(p.count) + ' ' + y(p.net)).join(' ');
  return <div className="plan-chart">
    <svg viewBox="0 0 320 115" aria-hidden="true">
      <path fill="#ccecff" d={line + ' V112 H10 Z'} />
      <path fill="none" stroke="#522d97" strokeWidth="3" d={line} />
      {tiers.map(p => <g key={p.count}>
        <circle cx={x(p.count)} cy={y(p.net)} r="4" fill="#522d97" />
        <text x={x(p.count)} y={y(p.net) - 10} textAnchor={p === last ? 'end' : 'middle'}>{p.price}</text>
        <text x={x(p.count)} y="108" textAnchor={p === last ? 'end' : 'middle'}>{p.count}</text>
      </g>)}
      <g transform={'translate(' + x(estimate.count) + ' ' + y(estimate.net) + ')'}>
        <path d={'M0 0 V' + (112 - y(estimate.net))} stroke="#562783" strokeDasharray="3 3" />
        <circle r="7" stroke="#261959" strokeWidth="2" fill="#ffcf7b" />
      </g>
    </svg>
    <input type="range" aria-label={label} min="1" max={last.count} value={estimate.count}
      onChange={e => change(e.target.value)} />
  </div>;
}

function Calculator({ t, copy, dates, path }) {
  const [value, setValue] = useState('30');
  const tier = estimateFor(value);
  const [annual, setAnnual] = useState(true);
  const series = annual ? tiers.map(({ count, annual }) => ({ count, ...annual })) : tiers;
  return <form id="plan-enquiry" className="guide-panel plan-form" action={path('/contact/')} method="get"
    onSubmit={() => trackAudienceEvent('school_quote_start', 'school-pricing')}>
    <input type="hidden" name="from" value="school-pricing" />
    <div className="plan-count"><label htmlFor="school-pupils">{copy.number}</label>
    <input id="school-pupils" name="pupils" type="number" min="1" step="1" max={Number.MAX_SAFE_INTEGER}
      inputMode="numeric" value={value} onChange={e => setValue(e.target.value)} aria-describedby="pupil-count-hint" /></div>
    <div className="guide-options price-period">
      <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>{t.early}</button>
      <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>{dates.launch}</button>
    </div>
    {tier && <PriceCurve tiers={series} estimate={annual ? { count: tier.count, ...tier.annual } : tier} label={copy.number} change={setValue} />}
    <div className="guide-options">
      {tiers.map(({ count }) => <button type="button" key={count} aria-pressed={Number(value) === count}
        onClick={() => setValue(String(count))}>{count}</button>)}
    </div>
    <p id="pupil-count-hint">{t.scale}</p>
    <output aria-live="polite">
      {tier ? <>
        <span>{t.fit} · {tier.count} {dates.students} · {t.net}</span>
        <span className="plan-total">{annual ? t.annual : t.dates}<b>{annual ? tier.annual.price : tier.price}</b></span>
        <small>{annual ? tier.annual.gross : tier.gross} {t.tax}</small>
        {annual && <>
          <span className="plan-total">{t.credit} (50%)<b>−{tier.credit}</b></span>
          <span className="plan-total">{t.due}<b>{tier.due.price}</b></span>
          <small>{tier.due.gross} {t.tax}</small>
        </>}
      </> : validCount(value) ? t.large : copy.sizeHint}
    </output>
    <span className="plan-credit">{t.creditInfo}</span>
    <button className="school-action" type="submit">{copy.quote} →</button>
  </form>;
}

function Planner({ language, t, path, source, copy }) {
  const [lab, selectLab] = useState('microscopy');
  const [size, setSize] = useState('30');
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
      <label>{t.size}<input type="number" min="1" max={Number.MAX_SAFE_INTEGER} name="pupils" value={size} onChange={e => setSize(e.target.value)} required /></label>
      <label>{t.device}<select name="device">{devices.map(id => <option key={id} value={id}>{t[id]}</option>)}</select></label>
    </div>
    <div role="status">{Number(size) > 35 && t.classLimit}</div>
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
        <p><strong>{t.early} · {t.dates}</strong><br />{dates.six}</p>
        <p>{article.included}</p>
        <a href="#early-bird">{t.pricing} ↓</a>
        <a href={path('/experiment-builder/')}>{t.design} →</a>
        <a href={path('/school-trial/')}>{copy.trial} →</a>
      </> : <>
        <p>{t.tools}</p>
        <a href="#lesson-preview">▶ {t.watch}</a>
        <a href={path('/school-pricing/')}>{t.pricing} →</a>
      </>}
    </GuideHero>
    {pricing ? <>
      <EarlyBird language={language} full />
      <section className="school-spread plan-more">
        <div>
          <h2>{t.pricing}</h2>
          <p>{t.enquiry}</p>
          <a href={path('/school-trial/')}>{t.trial} →</a>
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
        <p>{t.help} {t.extra}</p>
        <a href={path('/privacy/')}>{t.data} →</a>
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
