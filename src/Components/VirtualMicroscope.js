import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import PageHead from './PageHead';
import SlideViewer from './miniLabs/SlideViewer';
import { objectives } from './miniLabs/microscopeModel';
import { getLocalizedPath } from '../i18n';
import { subjectFilm } from '../data/subjectFilms';
import words from '../i18n/virtualMicroscope.json';
import directory from '../i18n/freeLabs.json';
import studio from '../i18n/microscopyStudio.json';
import './SimulatorPages.css';

function LensQuiz({ t }) {
  const [answer, setAnswer] = useState(null);
  return <section className="sim-wrap sim-quiz">
    <h2>{t.size}</h2>
    <p>{t.objective}</p>
    <div className="sim-buttons">
      {objectives.map(n => <button key={n} aria-pressed={n === answer} onClick={() => setAnswer(n)}>{n}×</button>)}
    </div>
    <div role="status">{answer && <p>10 × {answer} = {10*answer}× · {answer === 10 ? t.yes : t.multiply}</p>}</div>
    <details><summary>{t.reveal}</summary><p>{t.math}</p></details>
  </section>;
}

export default function VirtualMicroscope({ language = 'en' }) {
  const t = words[language];
  const labs = directory[language];
  const lab = studio[language];
  const film = subjectFilm('biology', language);
  const path = route => getLocalizedPath(route, language);
  return <>
    <PageHead><title>{t.title}</title><meta name="description" content={t.description} /></PageHead>
    <Header language={language}/>
    <main className="sim-page" id="main-content">
      <div className="sim-wrap sim-intro">
        <a href={path('/free-labs/')}>← {labs.heading}</a>
        <h1>{t.heading}</h1><p>{t.description}</p>
      </div>
      <SlideViewer t={t} lab={lab}/>
      <section className="sim-wrap sim-atlas">
        <h2>{t.how}</h2><p>{t.shapes}</p>
        <a href="https://www.open.edu/openlearncreate/mod/oucontent/view.php?id=161612&section=5.6">Open University · {lab.samples[0]} ↗</a>
      </section>
      <LensQuiz t={t}/>
      <section className="sim-wrap sim-films">
        <h2>{t.watch}</h2>
        <div className="sim-pair">{[
          ['lab-film',film.path,film.item.title,film.item.caption,'mini-lab',lab.try],
          ['bench-film','/labs/microscopy/tour',lab.headline,lab.film,'full-lab',lab.biology],
        ].map(([id,src,title,caption,target,action]) =>
          <article key={id}>
            <h3>{title}</h3>
            <video id={id} controls playsInline preload="none" poster={src+'.webp'} src={src+'.mp4'}
              aria-label={title} aria-describedby={id+'-caption'}/>
            <p id={id+'-caption'}>{caption}</p>
            <a href={path('/students/microscopy/')+'#'+target}>{action} →</a>
          </article>)}</div>
        <h2>{t.draw}</h2><p>{t.task}</p><p>{t.exam}</p>
        <p>{t.refs} · <a href="https://www.isu.edu/biology/biolab/instructor-training/technology/microscopes/">Idaho State University · {lab.lens} ↗</a>
          {' · '}<a href="https://www.aqa.org.uk/subjects/biology/gcse/biology-8461/specification/practical-assessment">AQA GCSE Biology · {t.draw} ↗</a></p>
      </section>
      <nav className="sim-wrap sim-end">
        <a href={path('/biology/')}>{labs.biology} →</a>
        <a href={path('/free-virtual-labs/')+'#microscopy'}>{labs.teacher} →</a>
      </nav>
    </main>
    <Footer language={language}/>
  </>;
}
