import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { getLocalizedPath } from '../i18n';
import { freeLabs } from '../data/freeLabs';
import directory from '../i18n/freeLabs.json';
import archive from '../i18n/blogIndex.json';
import students from '../i18n/students.json';
import Header from './Header';
import Footer from './Footer';
import LampPreview from './miniLabs/LampPreview';
import MeasuringCylinder from './MeasuringCylinder';
import JournalTools from './JournalTools';
import './Journal.css';
import './FreeLabDirectory.css';

const normalise = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

function LabCard({ lab, t }) {
  return (
    <article className="journal-post-preview">
      <a href={lab.href}>
        <div className={'journal-image lab-cover-' + lab.id} aria-hidden="true">
          {lab.image ? <img loading="lazy" src={lab.image} alt="" /> : <MeasuringCylinder />}
        </div>
        <div className="journal-copy">
          <div className="journal-meta"><strong>{t[lab.subject]}</strong></div>
          <h2>{lab.heading}</h2>
          <p>{lab.teaser}</p>
          <strong className="directory-action">{t.open} →</strong>
        </div>
      </a>
    </article>
  );
}

export default function FreeLabDirectory({ language = 'en' }) {
  const t = directory[language];
  const [topic, setTopic] = useState('all');
  const [search, setSearch] = useState('');
  const labs = freeLabs(language);
  const circuits = labs.find(lab => lab.id === 'circuits');
  const query = normalise(search);
  const matches = labs.filter(lab =>
    (topic === 'all' || topic === lab.subject) &&
    normalise([t[lab.subject], lab.heading, lab.teaser, lab.details].join(' ')).includes(query)
  );
  const path = route => getLocalizedPath(route, language);

  return (
    <>
      <Helmet><title>{t.title}</title><meta name="description" content={t.description} /></Helmet>
      <Header language={language} />
      <main id="main-content" className="journal lab-directory">
        <div className="journal-inner">
          <div className="journal-intro">
            <h1>{t.heading}</h1>
            <p>{t.description}</p>
          </div>
          <section className="journal-feature" aria-labelledby="featured-lab">
            <div>
              <span className="journal-kicker"><span aria-hidden="true">✦</span> {t.featured}</span>
              <h2 id="featured-lab">{t.question}</h2>
              <p>{t.prompt}</p>
              <div className="journal-links">
                <a href={circuits.href}>{t.build} <span aria-hidden="true">→</span></a>
                <a href="#all-labs">{t.all} <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <LampPreview language={language} />
          </section>
          <section id="all-labs" aria-label={t.heading}>
            <JournalTools topics={['all', 'biology', 'chemistry', 'physics']} t={t}
              topic={topic} setTopic={setTopic} search={search} setSearch={setSearch}
              count={matches.length} noun={t.nav} reset={archive[language].reset} />
            <div className="journal-grid">
              {matches.map(lab => <LabCard lab={lab} t={t} key={lab.id} />)}
              {topic === 'all' && !query && (
                <aside className="directory-guide">
                  <strong>{students[language].forTeachers}</strong>
                  <h2>{t.lesson}</h2>
                  <p>{t.notes}</p>
                  <a href={path('/free-virtual-labs/')}>{t.teacher} →</a>
                </aside>
              )}
            </div>
          </section>
          <nav className="directory-subjects" aria-label={t.compare}>
            <strong>{t.compare}</strong>
            {['biology', 'chemistry', 'physics'].map(id =>
              <a href={path('/' + id + '/')} key={id}>{t[id]} →</a>
            )}
          </nav>
        </div>
      </main>
      <Footer language={language} />
    </>
  );
}
