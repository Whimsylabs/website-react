import plans from '../i18n/schoolPlans.json';
import GuideHero from './GuideHero';
import students from '../i18n/students.json';
import { CourseLinks } from './Curriculum';
import Walkthrough from './Walkthrough';
import React from 'react';
import { EarlyBird } from './LaunchPages';
import launch from '../i18n/launch.json';
import BuilderDemo from './BuilderDemo';
import Header from './Header';
import Footer from './Footer';
import { getLocalizedPath } from '../i18n';
import { useTranslation } from '../i18n/translations';
import educators from '../i18n/educators.json';
import journeys from '../i18n/journeys.json';
import './Services.css';

const subjects = [
  { route: 'biology', image: 'kit-biology/Cell.svg' },
  { route: 'chemistry', image: 'kit-chemsitry/Test_tube_rack.svg' },
  { route: 'physics', image: 'kit-physics/Gear.svg' }
];

export default function Services({ language = 'en' }) {
  const [selected, select] = React.useState(0);
  const lab = ['microscopy', 'titration', 'circuits'][selected];
  const challenge = students[language].challenges[lab];
  const copy = educators[language];
  const guide = journeys[language];
  const { t } = useTranslation(language);
  const path = route => getLocalizedPath(route, language);

  return (
    <>
      <Header language={language} />
      <main className="edu-page" id="main-content">
        <GuideHero id="educator-preview" language={language} title={copy.heading} intro={copy.intro}
          side={<div className="guide-panel">
            <div className="guide-options">
              {subjects.map(({ route }, i) => <button key={route} type="button"
                onClick={() => select(i)} aria-pressed={selected === i}>{t('footer.' + route)}</button>)}
            </div>
            <div aria-live="polite">
              <img src={'/labs/' + lab + '/preview.webp'} alt="" />
              <p>{challenge.teaser}</p>
              <a href={path('/students/' + lab + '/')}>{students[language].start} →</a>
            </div>
          </div>}>
          <a href={path('/school-trial/') + '?from=services'}>{guide.trial} →</a>
          <a href="#build-a-step">{guide.builder} ↓</a>
          <a href={path('/free-labs/')}>{launch[language].free} →</a>
        </GuideHero>
        <BuilderDemo language={language} compact />
        <Walkthrough route="/educators" language={language} />
        <div className="edu-inner edu-body">
          <h2>{copy.subjects}</h2>
          <div className="edu-subjects">
            {subjects.map(({ route, image }) => (
              <a key={route} href={path('/' + route + '/')}>
                <img src={'/images/' + image} alt="" role="presentation" loading="lazy" />
                <span>{t('footer.' + route)} <b aria-hidden="true">→</b></span>
              </a>
            ))}
          </div>
          <div className="edu-details">
            <section><h2>{copy.planning}</h2><p>{copy.planText}</p><p>{plans[language].scope}</p>
              <a href={path('/school-pricing/') + '#full-conversion'}>{plans[language].conversion} →</a> <a href={path('/experiment-builder/')}>{guide.builder} →</a></section>
            <section><h2>{copy.feedback}</h2><p>{copy.feedbackText}</p><a href={path('/practical-skills-assessment/')}>{guide.assessment} →</a></section>
            <section><h2>{copy.setup}</h2><p>{copy.setupText}</p><a href={path('/grants/')}>{t('nav.grants')} →</a></section>
          </div>
          <div className="edu-actions">
            <a href={path('/ai-grading/')}>{launch[language].audit} →</a>
            <a href={path('/school-pricing/')}>{guide.pricing} →</a>
            <a href={path('/gcse-required-practicals/')}>{guide.gcse} →</a>
          </div>
        </div>
        <CourseLinks language={language} />
        <EarlyBird language={language} />
      </main>
      <Footer language={language} />
    </>
  );
}
