import { CourseLinks } from './Curriculum';
import Walkthrough from './Walkthrough';
import React from 'react';
import PageHead from './PageHead';
import { getLocalizedPath } from '../i18n';
import directory from '../i18n/freeLabs.json';
import students from '../i18n/students.json';
import launch from '../i18n/launch.json';
import grading from '../i18n/grading.json';
import { reviewChapters } from '../data/walkthroughs';
import journeys from '../i18n/journeys.json';
import metadata from '../i18n/schoolGuides/metadata.json';
import Header from './Header';
import Footer from './Footer';
import LessonPlanner from './LessonPlanner';
import { MarkExample } from './LessonExample';
import './LaunchPages.css';

import { tiers } from '../data/schoolPlans';
import plans from '../i18n/schoolPlans.json';

export function EarlyBird({ language, full = false, benefitsLabel }) {
  const t = launch[language];
  const terms = plans[language];
  const path = route => getLocalizedPath(route, language);
  const link = full ? path('/contact/') + '?from=school-pricing' : path('/school-pricing/') + '#early-bird';
  return (
    <section className="early" id="early-bird">
      <div className="early-layout">
        <div>
          <span className="launch-label">{t.promo}</span>
          <h2>{t.early}</h2>
          <div className="early-dates">
            <p><strong>{terms.dates}</strong> · {t.six}</p>
            <p><strong>{t.launch}</strong> · {t.full} {terms.creditInfo}</p>
          </div>
          <p>{terms.industry} {terms.growth}</p>
          {!full && <a href={path('/school-pricing/') + '#annual-options'}>Core · Complete · {terms.conversion} →</a>}
          <p>{terms.renew}</p>
          <a href={path('/school-trial/')}>{terms.trial} →</a>
          {benefitsLabel && <details className="home-early-info">
            <summary>{benefitsLabel}</summary>
            <ul>{t.perks.map(perk => <li key={perk}>{perk}</li>)}</ul>
            <a href={path('/contact/') + '?from=school-pricing'}>{t.enquire} →</a>
          </details>}
          {full && <ul>{t.perks.map(perk => <li key={perk}>{perk}</li>)}</ul>}
        </div>
        <div>
          <p><b>{terms.end}</b></p>
          <p>{terms.scale}</p>
          {tiers.map(({ count, price, unit, gross, annual, due }) => (
            <a key={count} className="early-tier" href={link + (full ? '&pupils=' + count : '')}>
              <span><b>{count} {t.students}</b><small>{unit} {t.per}</small></span>
              <span><strong>{price}</strong><small>{terms.net}</small><small>{gross} {terms.tax}</small></span>
              <span className="annual-amounts">
                <small>{terms.annual} · <b>{annual.price}</b> {terms.net}</small>
                <small>{annual.gross} {terms.tax}</small>
                <small>{terms.due} · <b>{due.price}</b></small>
                <small>{due.gross} {terms.tax}</small>
              </span>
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
            <p>{slug === 'ai-grading' ? grading[language].intro : meta.description}</p>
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
  return (
    <Guide language={language} slug="free-virtual-labs">
      <div className="launch-width">
        <a className="launch-link" href={getLocalizedPath('/free-labs/', language)}>{directory[language].heading} →</a>
      </div>
      <CourseLinks language={language} />
      <LessonPlanner language={language} />
    </Guide>
  );
}

export function GradingPage({ language = 'en' }) {
  const t = grading[language];
  const path = route => getLocalizedPath(route, language);
  return (
    <Guide language={language} slug="ai-grading">
      <Walkthrough route="/ai-grading" language={language} chapters={reviewChapters(language)} />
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
