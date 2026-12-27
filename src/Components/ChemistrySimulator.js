import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import PageHead from './PageHead';
import { getLocalizedPath } from '../i18n';
import words from '../i18n/chemistrySimulator.json';
import directory from '../i18n/freeLabs.json';
import studio from '../i18n/titrationStudio.json';
import { subjectFilm } from '../data/subjectFilms';
import { reading, equivalence } from './miniLabs/titrationCurve';
import './SimulatorPages.css';
import './ChemistrySimulator.css';

function Apparatus({ drops, ph }) {
  const level = 184 - drops * 0.11;
  const pink = Math.max(0, Math.min(1, (ph - 8.2) / 1.8));
  return <svg className="chem-flask" viewBox="0 0 180 240" aria-hidden="true">
    <defs>
      <clipPath id="chem-glass"><path d="M70 86V123L17 208Q11 223 28 223H152Q169 223 163 208L110 123V86Z" /></clipPath>
      <linearGradient id="chem-shine"><stop stopColor="white" stopOpacity=".5"/><stop offset=".32" stopColor="white" stopOpacity=".06"/><stop offset="1" stopColor="#95cef6" stopOpacity=".28"/></linearGradient>
    </defs>
    <g stroke="#d6edff" strokeWidth="3" fill="url(#chem-shine)" strokeLinejoin="round">
      <path d="M76 0V30L86 40V60H94V40L104 30V0"/>
      <path d="M70 86V123L17 208Q11 223 28 223H152Q169 223 163 208L110 123V86"/>
    </g>
    <rect x="66" y="40" width="48" height="9" rx="4" fill="#ffca72"/>
    <path key={drops} className="chem-drop" d="M90 62Q77 80 90 80Q103 80 90 62" fill="#8efaff"/>
    <g clipPath="url(#chem-glass)">
      <rect y={level} width="180" height="140" fill="#a8eaff" opacity=".48"/>
      <rect y={level} width="180" height="140" fill="#ff48b6" opacity={pink}/>
      <ellipse cx="90" cy={level} rx="75" ry="5" fill="white" opacity=".34"/>
      <path d="M79 100V127L34 202" stroke="white" strokeWidth="5" opacity=".54" fill="none"/>
      {[140,155,170,185,200].map(y => <path key={y} d={'M' + (104+(y-140)*.6) + ' ' + y + 'h12'} stroke="white" strokeWidth="2"/>)}
    </g>
    <rect x="62" y="82" width="56" height="7" rx="3" fill="#d6edff"/>
  </svg>;
}

function Curve({ drops, strength, t }) {
  const point = n => [30 + n / 2, 164 - reading(n, strength) * 10];
  const [x, y] = point(drops);
  const vertices = Array.from({ length: 601 }, (_, n) => point(n).join(',')).join(' ');
  return <svg viewBox="0 0 350 200" role="img" aria-label={t.curve}>
    <g fill="#faf5ff" fontSize="12">
      {[0, 7, 14].map(value => <g key={value} transform={'translate(30 ' + (164-value*10) + ')'}>
        <path d="M0 0H300" stroke="#a6a7ff" opacity=".4"/><text x="-7" y="4" textAnchor="end">{value}</text>
      </g>)}
      <text x="5" y="12">pH</text>
      {[0, 5, 10, 15, 20, 25, 30].map(v => <text key={v} x={30+10*v} y="180" textAnchor="middle">{v}</text>)}
      <text x="180" y="197" textAnchor="middle">HCl (mL)</text>
    </g>
    <polyline points={vertices} fill="none" stroke="#7cf9dc" strokeWidth="3"/>
    <path d={'M'+x+' 164V'+y+'H30'} stroke="#ffdf83" strokeDasharray="4 4" fill="none"/>
    <circle cx={x} cy={y} r="6" stroke="#201754" strokeWidth="2" fill="#ffdf83"/>
  </svg>;
}

function Bench({ language, t }) {
  const [strength, setStrength] = useState(0.1);
  const [drops, setDrops] = useState(0);
  const end = equivalence(strength);
  const ph = reading(drops, strength);
  const number = n => n.toFixed(2).replace('.', ['de','es','fr'].includes(language) ? ',' : '.');
  const state = n => n === end ? t.equal : n < end ? t.base : t.acid;
  return <section className="sim-board chem-bench">
    <div className="sim-wrap sim-pair">
      <div>
        <h2>{t.question}</h2>
        <p className="chem-start">{number(25)} mL NaOH · {number(0.1)} M</p>
        <div className="sim-buttons">{[0.1,0.2].map(c =>
          <button key={c} aria-pressed={strength === c} onClick={() => setStrength(c)}>HCl · {number(c)} M</button>)}</div>
        <label>{t.volume} · {number(drops/20)} mL
          <input type="range" min="0" max="600" value={drops} aria-valuetext={number(drops/20)+' mL'}
            onChange={e => setDrops(Number(e.target.value))}/>
        </label>
        <div className="sim-buttons">
          <button onClick={() => setDrops(end-1)}>{t.near}</button>
          <button className="chem-add" disabled={drops === 600} onClick={() => setDrops(drops+1)}>+ {t.drop}</button>
          <button onClick={() => { setDrops(0); setStrength(0.1); }}>{t.reset}</button>
        </div>
      </div>
      <div className="chem-display">
        <Apparatus drops={drops} ph={ph} />
        <Curve drops={drops} strength={strength} t={t} />
        <output>pH {number(ph)} · {state(drops)}</output>
      </div>
    </div>
    <div className="sim-wrap">
      <p>{t.intro}</p>
      <details className="sim-log"><summary>{t.compare}</summary>
        <table><thead><tr><th scope="col">{t.volume}</th><th scope="col">pH</th></tr></thead>
          <tbody>{[end-1,end,end+1].map(n => <tr key={n}>
            <th scope="row">{number(n/20)} mL · {state(n)}</th><td>{number(reading(n,strength))}</td>
          </tr>)}</tbody>
        </table>
      </details>
      <details><summary>{t.why}</summary><p>{t.answer}</p><p>{t.assumptions}</p></details>
    </div>
  </section>;
}

export default function ChemistrySimulator({ language = 'en' }) {
  const t = words[language];
  const labs = directory[language];
  const tour = studio[language];
  const film = subjectFilm('chemistry', language);
  const path = route => getLocalizedPath(route, language);
  return <>
    <PageHead><title>{t.title}</title><meta name="description" content={t.description} /></PageHead>
    <Header language={language}/>
    <main className="sim-page" id="main-content">
      <div className="sim-wrap sim-intro">
        <a href={path('/free-labs/')}>← {labs.heading}</a>
        <h1>{t.heading}</h1><p>{t.description}</p>
      </div>
      <Bench language={language} t={t}/>
      <section className="sim-wrap sim-films">
        <h2>{t.watch}</h2>
        <div className="sim-pair">{[
          ['lab-film',film.path,film.item.title,film.item.caption,'mini-lab'],
          ['bench-film','/labs/titration/tour',tour.headline,tour.lead,'full-lab'],
        ].map(([id,src,title,caption,target]) =>
          <article key={id}>
            <h3>{title}</h3>
            <video id={id} controls playsInline preload="none" poster={src+'.webp'} src={src+'.mp4'}
              aria-label={title} aria-describedby={id+'-caption'}/>
            <p id={id+'-caption'}>{caption}</p>
            <a href={path('/students/titration/')+'#'+target}>{target === 'mini-lab' ? tour.try : tour.full} →</a>
          </article>)}</div>
        <a href="https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations">OpenStax · {t.curve} ↗</a>
      </section>
      <nav className="sim-wrap sim-end">
        <a href={path('/chemistry/')}>{labs.chemistry} →</a>
        <a href={path('/free-virtual-labs/')+'#titration'}>{labs.teacher} →</a>
      </nav>
    </main>
    <Footer language={language}/>
  </>;
}
