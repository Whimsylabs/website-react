import React, { useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import FeatureTrial from './FeatureTrial';
import BuilderDemo from './BuilderDemo';
import DropReplay from './DropReplay';
import { getLocalizedPath } from '../i18n';
import tour from '../i18n/featureTour.json';
import modes from '../i18n/assessmentModes.json';
import launch from '../i18n/launch.json';
import students from '../i18n/students.json';
import lessons from '../i18n/lessonExamples.json';
import journeys from '../i18n/journeys.json';
import labels from '../i18n/labFigureLabels.json';
import './Features.css';

const stops = [
  ['probe', '/chemistry/'],
  ['tools', '/practical-skills-assessment/'],
  ['coach', '/ai-assessment/'],
  ['custom', '/experiment-builder/'],
  ['replay', '/ai-grading/'],
  ['quest', '/educators/']
];
const experiments = [
  ['scope', 'microscopy'], ['lamps', 'circuits'], ['pink', 'titration']
];

function Photo({ name, language, thumbnail = false }) {
  const src = {
    scope: '/labs/microscopy/preview.webp',
    replay: '/images/grading%20dashboard3.jpg',
    custom: '/images/custom.jpg'
  }[name] || '/images/blog-labs/' + name + '.webp';
  return <img src={src} alt={thumbnail ? '' : labels[name][language === 'jp' ? 'ja' : language].alt}
    loading="lazy" decoding="async" />;
}

function Tour({ language, t }) {
  const [index, select] = useState(0);
  const dialog = useRef(null);
  const strip = useRef(null);
  const touch = useRef(null);
  const move = step => {
    const next = (index + step + stops.length) % stops.length;
    select(next);
    // Keep the selected thumbnail visible without scrolling the whole page.
    const row = strip.current;
    const item = row.children[next];
    row.scrollLeft = item.offsetLeft - (row.clientWidth - item.clientWidth) / 2;
  };
  const arrows = <>
    <button type="button" onClick={() => move(-1)} aria-label={t.back}>←</button>
    <button type="button" onClick={() => move(1)} aria-label={t.next}>→</button>
  </>;
  function keys(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  }
  return (
    <section className="ft-wrap ft-section" id="tour" aria-labelledby="ft-tour-title" onKeyDown={keys}>
      <div className="ft-eyebrow">{t.inside}</div>
      <div className="ft-tour-heading">
        <h2 id="ft-tour-title">{t.tourTitle}</h2>
        <div className="ft-arrows">{arrows}</div>
      </div>
      <div className="ft-strip" ref={strip}>
        {stops.map(([name], i) => (
          <button type="button" key={name} aria-pressed={i === index} onClick={() => select(i)}
            aria-label={t.tour[i][0]}>
            <Photo name={name} language={language} thumbnail />
            <span>{t.stops[i]}</span>
          </button>
        ))}
      </div>
      <div className="ft-slides" aria-live="polite"
        onTouchStart={e => { touch.current = e.touches[0]; }}
        onTouchEnd={e => {
          const end = e.changedTouches[0];
          const start = touch.current;
          if (start && Math.abs(start.clientY - end.clientY) < 48 && Math.abs(start.clientX - end.clientX) > 65)
            move(start.clientX > end.clientX ? 1 : -1);
          touch.current = null;
        }}>
        {stops.map(([name, path], i) => (
          <article key={name} className={'ft-slide' + (i === index ? ' selected' : '')}>
            <button type="button" className="ft-zoom" aria-label={t.zoom} onClick={() => dialog.current.showModal()}>
              <Photo name={name} language={language} />
              <span aria-hidden="true">⤢</span>
            </button>
            <div className="ft-notes">
              <span className="ft-eyebrow">0{i+1} / 06</span>
              <h3>{t.tour[i][0]}</h3>
              <p>{t.tour[i][1]}</p>
              <a href={getLocalizedPath(path, language)}>{t.tour[i][2]} →</a>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialog} aria-label={t.inside} onClick={e => {
        if (e.target === dialog.current) dialog.current.close();
      }}>
        <Photo name={stops[index][0]} language={language} />
        <div className="ft-arrows">
          {arrows}
          <span aria-live="polite">{t.tour[index][0]}</span>
          <button type="button" onClick={() => dialog.current.close()} aria-label={t.close}>×</button>
        </div>
      </dialog>
    </section>
  );
}

function TeachingModes({ language, t }) {
  const m = modes[language];
  const [exam, setExam] = useState(false);
  return (
    <section className="ft-wrap ft-section ft-split ft-modes">
      <div>
        <div className="ft-eyebrow">{m.modes}</div>
        <h2>{m.title}</h2>
        <p>{m.variation}</p>
        <a href={getLocalizedPath('/ai-assessment/', language)}>{t.tour[2][2]} →</a>
      </div>
      <div className="ft-switch">
        <div className="ft-buttons">
          <button type="button" aria-pressed={!exam} onClick={() => setExam(false)}>{t.practice}</button>
          <button type="button" aria-pressed={exam} onClick={() => setExam(true)}>{m.exam}</button>
        </div>
        <div aria-live="polite">
          <Photo name={exam ? 'log' : 'coach'} language={language} />
          <p>{exam ? m.examText : t.practiceText}</p>
        </div>
      </div>
    </section>
  );
}

function Review({ language, t }) {
  const example = lessons[language];
  const [choice, choose] = useState(null);
  return (
    <section className="ft-review">
      <div className="ft-wrap ft-section ft-split">
        <div>
          <div className="ft-eyebrow">{example.teacher}</div>
          <h2>{t.compare}</h2>
          <p>{t.example}</p>
          <div className="ft-buttons">
            {example.attempts.map((attempt, i) => (
              <button key={i} type="button" aria-pressed={choice === i} onClick={() => choose(i)}>
                {attempt.pupil}
              </button>
            ))}
          </div>
          <div className="ft-verdict" role="status">
            {choice !== null && <><strong>{example.attempts[choice].observation}</strong> {example.attempts[choice].feedback}</>}
          </div>
          <a href={getLocalizedPath('/ai-grading/', language)}>{launch[language].audit} →</a>
        </div>
        <DropReplay language={language} />
      </div>
    </section>
  );
}

export default function FeaturesPage({ language = 'en' }) {
  const t = tour[language];
  const guide = journeys[language];
  const dates = launch[language];
  const url = path => getLocalizedPath(path, language);
  const trial = url('/school-trial/') + '?from=features';
  return <>
    <Header currentLang={language} />
    <main className="ft" id="main-content">
      <section className="ft-hero">
        <div className="ft-wrap ft-split">
          <div className="ft-lead">
            <h1><span className="ft-eyebrow">{t.label}</span> {t.heading} <em>{t.emphasis}</em></h1>
            <p>{t.intro}</p>
            <div className="ft-links">
              <a className="ft-cta" href={trial}>{guide.trial} ↗</a>
              <a href="#tour">{t.explore} ↓</a>
            </div>
          </div>
          <FeatureTrial language={language} copy={t} />
        </div>
      </section>
      <div className="ft-proof">
        <span>✦ Kids Judge Bett 2025</span>
        <a href={url('/blog/whimsylabs-wins-techlearning-best-of-bett-2026/')}>✦ Tech &amp; Learning Best of Bett 2026 ↗</a>
      </div>
      <Tour language={language} t={t} />
      <Review language={language} t={t} />
      <BuilderDemo language={language} compact />
      <TeachingModes language={language} t={t} />
      <section className="ft-wrap ft-section">
        <div className="ft-eyebrow">{dates.preview}</div>
        <h2>{t.subjects}</h2>
        <div className="ft-subjects">
          {experiments.map(([name, key]) => {
            const challenge = students[language].challenges[key];
            return <a key={key} href={url('/students/' + key + '/')}>
              <Photo name={name} language={language} />
              <h3>{challenge.heading} ↗</h3>
              <p>{challenge.teaser}</p>
            </a>;
          })}
        </div>
        <a href={url('/free-virtual-labs/')}>{dates.free} →</a>
      </section>
      <section className="ft-wrap ft-bottom">
        <div>
          <h2>{t.faq}</h2>
          <details open><summary>{t.chat}</summary><p>{t.chatAnswer}</p></details>
          <details><summary>{modes[language].exam}</summary><p>{modes[language].examText}</p></details>
          <details><summary>{t.grade}</summary><p>{t.gradeAnswer}</p></details>
          <details><summary>{t.when}</summary><p>{dates.freeIntro}</p><p>{dates.early} · {dates.start}. {dates.six}</p></details>
          <a href={url('/faq/')}>FAQ →</a>
        </div>
        <div className="ft-offer">
          <div className="ft-eyebrow">{dates.promo}</div>
          <h2>{dates.early}</h2>
          <p><strong>{dates.start}</strong> · {dates.six}</p>
          <p><strong>{dates.launch}</strong> · {dates.full}</p>
          <div className="ft-links">
            <a className="ft-cta" href={trial}>{guide.trial} ↗</a>
            <a href={url('/school-pricing/')}>{guide.pricing} →</a>
          </div>
        </div>
      </section>
    </main>
    <Footer language={language} />
  </>;
}
