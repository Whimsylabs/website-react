import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import PageHead from './PageHead';
import Kidney from './miniLabs/Kidney';
import { LampDiagram } from './miniLabs/LampPreview';
import { guides, measure } from './miniLabs/circuitModel';
import { getLocalizedPath } from '../i18n';
import { subjectFilm } from '../data/subjectFilms';
import words from '../i18n/simulators.json';
import labs from '../i18n/freeLabs.json';
import renal from '../i18n/kidney.json';
import students from '../i18n/students.json';
import './SimulatorPages.css';

function Frame({ language, kidney, children }) {
  const t = words[language];
  const path = url => getLocalizedPath(url, language);
  const description = kidney ? t.renalDesc : t.description;
  return <>
    <PageHead><title>{kidney ? t.renalTitle : t.title}</title><meta name="description" content={description} /></PageHead>
    <Header language={language} />
    <main className="sim-page" id="main-content">
      <div className="sim-wrap sim-intro">
        <a href={path('/free-labs/')}>← {labs[language].heading}</a>
        <h1>{kidney ? renal[language].title : t.heading}</h1>
        <p>{description}</p>
      </div>
      {children}
      <nav className="sim-wrap sim-end">
        <a href={path(kidney ? '/biology/' : '/physics/')}>{labs[language][kidney ? 'biology' : 'physics']} →</a>
        <a href={path('/free-virtual-labs/') + (kidney ? '#kidney' : '#circuits')}>{labs[language].teacher} →</a>
      </nav>
    </main>
    <Footer language={language} />
  </>;
}

function Switchboard({ language }) {
  const t = words[language];
  const c = students[language].challenges.circuits;
  const [parallel, setParallel] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [volts, setVolts] = useState(3);
  const [rows, setRows] = useState([]);
  const { a, b, amps } = measure({ wires: parallel ? guides.parallel : guides.series, removed, volts, closed: false });
  const current = Number(amps.toFixed(3)) + ' A';
  const sample = [(parallel ? c.parallel : c.series) + ' · ' + (removed ? t.removed : t.both), volts + ' V', b + ' V', current];
  return <section className="sim-board">
    <div className="sim-wrap sim-pair">
      <div>
        <h2>{t.predict}</h2>
        <div className="sim-buttons">
          <button aria-pressed={!parallel} onClick={() => setParallel(false)}>{c.series}</button>
          <button aria-pressed={parallel} onClick={() => setParallel(true)}>{c.parallel}</button>
        </div>
        <label>{t.supply} · {volts} V
          <input type="range" min="0" max="6" step="0.5" value={volts} onChange={e => setVolts(Number(e.target.value))} />
        </label>
        <div className="sim-buttons">
          <button onClick={() => setRemoved(!removed)}>{removed ? c.reconnect : c.disconnect}</button>
          <button onClick={() => setRows([...rows, sample])}>{t.save} ＋</button>
        </div>
      </div>
      <div className="sim-readout">
        <LampDiagram {...{ parallel, removed, a, b, volts }} />
        <output>{removed ? t.removed : t.both} · B {b} V · {t.current} {current}</output>
      </div>
    </div>
    <div className="sim-wrap">
      {!!rows.length && <div className="sim-log">
        <table><thead><tr>{[t.wiring, t.supply, 'B', t.current].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{rows.map((row, i) => <tr key={i}>{row.map((value, j) => <td key={j}>{value}</td>)}</tr>)}</tbody>
        </table>
        <button onClick={() => setRows([])}>{t.clear}</button>
      </div>}
      <p>{t.model}</p>
      <details><summary>{t.why}</summary><p>{t.answer}</p></details>
    </div>
  </section>;
}

export function PhysicsSimulator({ language = 'en' }) {
  const t = words[language];
  const film = subjectFilm('physics', language);
  const clips = [
    [film.path, film.item.title, film.item.caption, 'circuits'],
    ['/labs/subjects/displacement', t.stone, t.caption, 'water-displacement'],
  ];
  return <Frame language={language}>
    <Switchboard language={language} />
    <section className="sim-wrap sim-films">
      <h2>{t.watch}</h2>
      <div className="sim-pair">{clips.map(([src, title, caption, lab]) =>
        <article key={lab}>
          <h3 id={lab}>{title}</h3>
          <video id={lab === 'circuits' ? 'lab-film' : 'displacement'} controls playsInline preload="none" poster={src + '.webp'} src={src + '.mp4'}
            aria-labelledby={lab} aria-describedby={lab + '-text'} />
          <p id={lab + '-text'}>{caption}</p>
          <a href={getLocalizedPath('/students/' + lab + '/', language) + (lab === 'circuits' ? '#mini-lab' : '')}>
            {students[language].challenges[lab].heading} →
          </a>
        </article>
      )}</div>
      <p>{t.refs} · <a href="https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel">OpenStax · {t.why} ↗</a></p>
    </section>
  </Frame>;
}

const order = [3, 0, 2, 1];
function Identify({ language }) {
  const t = words[language];
  const { parts, notes } = renal[language];
  const [step, setStep] = useState(0);
  const [choice, choose] = useState(null);
  const target = order[step];
  const correct = choice === target;
  return <section className="sim-wrap sim-quiz">
    <h2>{t.quiz}</h2><p>{t.clue}</p>
    <h3 aria-live="polite">{step + 1} / 4 · {[t.cortex, t.medulla, t.pelvis, t.ureter][target]}</h3>
    <div className="sim-buttons">{parts.map((part, i) =>
      <button key={part} aria-pressed={choice === i} disabled={correct} onClick={() => choose(i)}>{part}</button>)}</div>
    <div role="status">{choice !== null && <p>{correct ? t.correct : t.retry} · {notes[choice]}</p>}</div>
    {correct && <button onClick={() => { choose(null); setStep((step + 1) % 4); }}>
      {step === 3 ? t.reset : t.next} →
    </button>}
  </section>;
}

export function KidneyDissection({ language = 'en' }) {
  const t = words[language];
  const k = renal[language];
  return <Frame language={language} kidney>
    <Kidney language={language} standalone />
    <Identify language={language} />
    <section className="sim-wrap sim-atlas">
      <h2>{t.kidneys}</h2>
      <p>{t.accessible}</p>
      <div className="sim-pair">
        <img src="/labs/kidney/open.webp" width="640" height="564" alt={k.title} loading="lazy" />
        <dl>{k.parts.map((name, i) => <React.Fragment key={name}><dt>{name}</dt><dd>{k.notes[i]}</dd></React.Fragment>)}</dl>
      </div>
      <a href="https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work">NIDDK · {t.kidneys} ↗</a>
      <p><a href={getLocalizedPath('/free-virtual-labs/', language) + '#kidney'}>{t.worksheet} →</a></p>
    </section>
  </Frame>;
}
