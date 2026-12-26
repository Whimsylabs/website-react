import React, { useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import LavaLamp from './LavaLamp';
import Liquid from './Liquid';
import FeatureBench from './FeatureBench';
import FeatureAccess from './FeatureAccess';
import { Evidence, Decision, HandsOn, LabLife } from './FeatureEvidence';
import lab from '../i18n/featureLab.json';
import BuilderDemo from './BuilderDemo';
import builderVideo from '../i18n/builderVideo.json';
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
import './FeatureLife.css';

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
  const copy = lab[language];
  const [exam, setExam] = useState(false);
  return (
    <section className="ft-wrap ft-section ft-split ft-modes">
      <div>
        <h2>{copy.cat}</h2>
        <p>{copy.coach}</p>
        <h3>{m.title}</h3>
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
    <section className="ft-review" id="review">
      <div className="ft-wrap ft-section ft-split">
        <div>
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
          {choice !== null && <Decision language={language} pupil={choice} />}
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
  const copy = lab[language];
  const film = builderVideo.copy[language];
  const [paused, setPaused] = useState(false);
  const [plan, select] = useState('february');
  const invitations = <div className="ft-links">
    <a className="ft-cta" href="#join" onClick={() => select('february')}>{copy.early}&nbsp;↗</a>
    <a className="ft-september" href="#join" onClick={() => select('september')}>{copy.september}&nbsp;↗</a>
  </div>;
  return <>
    <Header currentLang={language} />
    <main className="ft" id="main-content" data-paused={paused}>
      <LavaLamp paused={paused} />
      <section className="ft-hero">
        <svg className="ft-doodles" aria-hidden="true" width="100%" height="100%">
          <defs>
            {/* The Bett stand restores the linework in this low-opacity watermark. */}
            <filter id="ft-ink-contrast">
              <feComponentTransfer><feFuncA type="linear" slope="13" /></feComponentTransfer>
            </filter>
            <mask id="ft-drawing" maskUnits="userSpaceOnUse" x="0" y="0" width="548.5" height="360" style={{ maskType: 'alpha' }}>
              <image href="/images/Transbackground.png" width="548.5" height="360" filter="url(#ft-ink-contrast)" />
            </mask>
            <linearGradient id="ft-doodle-ink" x2="50%" y2="50%" spreadMethod="repeat">
              <stop stopColor="#3e91e0" />
              <stop offset="33.33%" stopColor="#8551d3" />
              <stop offset="66.67%" stopColor="#ef63aa" />
              <stop offset="100%" stopColor="#3e91e0" />
            </linearGradient>
            <pattern id="ft-wall" width="548.5" height="360" patternUnits="userSpaceOnUse">
              <rect width="548.5" height="360" fill="url(#ft-doodle-ink)" mask="url(#ft-drawing)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ft-wall)" />
        </svg>
        <div className="ft-wrap ft-split">
          <div className="ft-lead">
            <h1><span className="ft-eyebrow">{copy.label}</span> {copy.title} <em>{copy.accent}</em></h1>
            <p>{copy.intro}</p>
            {invitations}
          </div>
          <FeatureBench copy={copy} paused={paused} />
        </div>
        <button type="button" className="ft-still" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
          <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span> {paused ? copy.resume : copy.pause}
        </button>
      </section>
      <nav className="ft-jumps" aria-label={t.explore}>
        <a href="#evidence">{copy.audit} ↓</a>
        <a href="#build-a-step">{copy.builder} ↓</a>
        <a href="#sandbox">{copy.try} ↓</a>
        <a href="#tour">{t.explore} ↓</a>
      </nav>
      <div className="ft-proof">
        <span>✦ Kids Judge Bett 2025</span>
        <a href={url('/blog/whimsylabs-wins-techlearning-best-of-bett-2026/')}>✦ Tech &amp; Learning Best of Bett 2026 ↗</a>
      </div>
      <Liquid section="dashboard">
        <Evidence language={language} copy={copy} />
        <Review language={language} t={t} />
      </Liquid>
      <Liquid section="builder">
        <div className="ft-build" id="lab-builder">
          <div className="ft-wrap">
            <div>
              <h2>{copy.builder}</h2>
              <p>{film.description}</p>
              <a href={url('/experiment-builder/')}>{journeys[language].builder} →</a>
              <details>
                <summary>{film.summary}</summary>
                <ol>{film.steps.map(step => <li key={step}>{step}</li>)}</ol>
              </details>
            </div>
            <figure>
              <video controls playsInline preload="none" width="1248" height="702"
                aria-label={film.title} poster={builderVideo.poster} src={builderVideo.src}>
                <track kind="captions" default srcLang={language === 'jp' ? 'ja' : language}
                  label={film.title} src={`/videos/lab-builder/${language}.vtt`} />
                <a href={builderVideo.src}>{film.title}</a>
              </video>
              <figcaption>{builderVideo.runtime} · {film.note}</figcaption>
            </figure>
          </div>
          <BuilderDemo language={language} compact numbered={false} />
        </div>
        <TeachingModes language={language} t={t} />
      </Liquid>
      <Liquid section="practice">
        <LabLife language={language} copy={copy} />
        <HandsOn language={language} copy={copy} t={t} />
      </Liquid>
      <Liquid section="tour">
        <Tour language={language} t={t} />
        <section className="ft-wrap ft-section">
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
          <aside className="ft-source">{copy.research}{' '}
            <a href="https://doi.org/10.3102/00346543221079417">The Best of Two Worlds · Review of Educational Research ↗</a>
          </aside>
        </section>
      </Liquid>
      <Liquid section="access">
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
            <h2>{guide.trialHeading}</h2>
            <p>{guide.trialIntro}</p>
            <a href={url('/school-trial/') + '?from=features'}>{guide.trial} →</a>
          </div>
        </section>
        <FeatureAccess language={language} copy={copy} plan={plan} select={select} />
      </Liquid>
    </main>
    <Footer language={language} />
  </>;
}
