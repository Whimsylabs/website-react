import React, { useState } from 'react';
import BettDoodles from './BettDoodles';
import Liquid from './Liquid';
import lab from '../i18n/featureLab.json';
import tools from '../i18n/guideTools.json';
import './Features.css';
import './GuideHero.css';

export function JumpList({ links }) {
  return <div className="guide-list">
    {links.map(([id, label]) => <a href={'#' + id} key={id}>{label}<span aria-hidden="true">↓</span></a>)}
  </div>;
}

export function GrantChecks({ language, checklist }) {
  const { plan, checks } = checklist || tools[language] || tools.en;
  const [done, setDone] = useState(0);
  return <fieldset className="guide-panel grant-checks">
    <legend>{plan} <output>{done}/{checks.length}</output></legend>
    {checks.map(label => <label key={label}>
      <input type="checkbox" onChange={e => setDone(done + (e.target.checked ? 1 : -1))} />
      {label}
    </label>)}
  </fieldset>;
}

export default function GuideHero({ language, id = 'main-content', title, intro, children, side }) {
  const [paused, setPaused] = useState(false);
  const copy = lab[language] || lab.en;
  return <section id={id} className="ft guide-head" data-paused={paused}>
    <BettDoodles />
    <div className="guide-inner">
      <div>
        <h1>{title}</h1>
        <p>{intro}</p>
        {children && <div className="guide-actions">{children}</div>}
      </div>
      {side}
    </div>
    <button type="button" className="guide-motion" onClick={() => setPaused(!paused)}>
      <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span> {paused ? copy.resume : copy.pause}
    </button>
    <Liquid section="dashboard"><div style={{height: 48}} /></Liquid>
  </section>;
}
