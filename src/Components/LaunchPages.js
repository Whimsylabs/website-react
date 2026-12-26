import Walkthrough from './Walkthrough';
import React from 'react';
import PageHead from './PageHead';
import { getLocalizedPath } from '../i18n';
import directory from '../i18n/freeLabs.json';
import students from '../i18n/students.json';
import launch from '../i18n/launch.json';
import grading from '../i18n/grading.json';
import journeys from '../i18n/journeys.json';
import metadata from '../i18n/schoolGuides/metadata.json';
import Header from './Header';
import Footer from './Footer';
import MeasuringCylinder from './MeasuringCylinder';
import Kidney from './miniLabs/Kidney';
import { MarkExample } from './LessonExample';
import './LaunchPages.css';

const tiers = [
  { count: 30, price: '£600', unit: '£20' },
  { count: 100, price: '£1,000', unit: '£10' },
  { count: 300, price: '£1,500', unit: '£5' }
];

export function EarlyBird({ language, full = false }) {
  const t = launch[language];
  const path = route => getLocalizedPath(route, language);
  const link = full ? path('/contact/') + '?from=school-pricing' : path('/school-pricing/') + '#early-bird';
  return (
    <section className="early" id="early-bird">
      <div className="early-layout">
        <div>
          <span className="launch-label">{t.promo}</span>
          <h2>{t.early}</h2>
          <p><strong>{t.start}</strong> · {t.six}</p>
          <p><strong>{t.launch}</strong> · {t.full}</p>
          {full && <ul>{t.perks.map(perk => <li key={perk}>{perk}</li>)}</ul>}
        </div>
        <div>
          {tiers.map(({ count, price, unit }) => (
            <a key={count} className="early-tier" href={link + (full ? '&pupils=' + count : '')}>
              <span><b>{count} {t.students}</b><small>{unit} {t.per}</small></span>
              <strong>{price}</strong>
            </a>
          ))}
          <a className="launch-link" href={link}>{full ? t.enquire : journeys[language].pricing} →</a>
        </div>
      </div>
    </section>
  );
}

function Guide({ language, slug, children }) {
  const meta = metadata[slug][language];
  return (
    <>
      <PageHead><title>{meta.title}</title><meta name="description" content={meta.description} /></PageHead>
      <Header language={language} />
      <main className="launch-guide" id="main-content">
        <div className="launch-intro">
          <div className="launch-width">
            <a href={getLocalizedPath(slug === 'ai-grading' ? '/educators/' : '/bett/', language)}>
              {slug === 'ai-grading' ? students[language].educators : launch[language].release} ↗
            </a>
            <h1>{meta.heading}</h1>
            <p>{slug === 'ai-grading' ? grading[language].intro : launch[language].freeIntro}</p>
          </div>
        </div>
        {children}
        <EarlyBird language={language} />
      </main>
      <Footer language={language} />
    </>
  );
}

export function FreeLabsPage({ language = 'en' }) {
  const copy = students[language];
  const path = route => getLocalizedPath(route, language);
  return (
    <Guide language={language} slug="free-virtual-labs">
      <div className="launch-width">
        <h2>{launch[language].preview}</h2>
        <a className="launch-link" href={path('/free-labs/')}>{directory[language].heading} →</a>
        <div className="free-grid">
          {['titration','circuits','microscopy','water-displacement'].map(key => {
            const lab = copy.challenges[key];
            const url = path('/students/' + key + '/');
            return (
              <article key={key}>
                <a href={url}>
                  {key === 'water-displacement' ? <MeasuringCylinder /> : <img loading="lazy" src={'/labs/' + key + '/preview.webp'} alt="" width="960" height="720" />}
                  <h3>{lab.heading} →</h3>
                </a>
                <p>{lab.teaser}</p>
                <a href={url + '#teacher-notes'}>{copy.answer} →</a>
              </article>
            );
          })}
        </div>
      </div>
      <Kidney language={language} />
      <section className="launch-width">
        <h2>{copy.forTeachers}</h2>
        <p>{copy.teacherText}</p>
        <a className="launch-link" href={path('/educators/')}>{copy.educators} →</a>
      </section>
    </Guide>
  );
}

export function GradingPage({ language = 'en' }) {
  const t = grading[language];
  const path = route => getLocalizedPath(route, language);
  return (
    <Guide language={language} slug="ai-grading">
      <Walkthrough route="/ai-grading" language={language} />
      <p className="launch-width">{t.clip}</p>
      <div className="launch-width audit-work">
        <ol>{t.steps.map(([title, text]) => <li key={title}><h2>{title}</h2><p>{text}</p></li>)}</ol>
        <MarkExample language={language} />
      </div>
      <section className="launch-width">
        <h2>{t.question}</h2>
        <p>{t.answer}</p>
        <p><a href="https://le.ac.uk/policies/regulations/senate-regulations/senate-regulation-7">{t.source} ↗</a></p>
        <p><a href="https://ofqual.blog.gov.uk/2026/01/14/using-ai-in-marking-why-technical-capability-fairness-and-transparency-all-matter/">{t.ofqual} ↗</a></p>
        <p><a href={path('/blog/pearson-webinar-vr-assessment-ai-age/')}>{t.pearson} →</a></p>
        <h2>{t.custom}</h2>
        <p>{t.note}</p>
        <a href={path('/experiment-builder/')}>{journeys[language].builder} →</a>
        <p><a href={path('/practical-skills-assessment/') + '#compare-attempts'}>{journeys[language].assessment} →</a></p>
        <a className="launch-link" href={path('/school-trial/') + '?from=ai-assessment'}>{journeys[language].trial} →</a>
      </section>
    </Guide>
  );
}
