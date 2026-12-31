import React from 'react';
import Liquid from './Liquid';
import FeatureTrial from './FeatureTrial';
import BuilderDemo from './BuilderDemo';
import { Evidence } from './FeatureEvidence';
import { Review } from './FeaturesPage';
import { routes as courses, levels } from '../data/curriculum';
import { sources } from '../data/audiences';
import lab from '../i18n/featureLab.json';
import tour from '../i18n/featureTour.json';
import plans from '../i18n/schoolPlans.json';
import journeys from '../i18n/journeys.json';

const trial = '?from=' + sources.secondary;

// The titration from the features page: pupils judge the endpoint themselves.
export function SecondaryTrial({ language }) {
  return <FeatureTrial language={language} copy={tour[language]} />;
}

// The teacher dashboard sits beside the facts, in the same band.
export function SecondaryEvidence({ language }) {
  return <Evidence language={language} copy={lab[language]} />;
}

export function SecondaryBody({ language, t, url }) {
  const guide = journeys[language];
  return <>
    <Liquid section="builder">
      <Review language={language} t={tour[language]} />
    </Liquid>
    <Liquid section="practice">
      <div className="ft-build">
        <BuilderDemo language={language} compact numbered={false} />
      </div>
      <section className="ft-wrap ft-section aud-courses" id="courses">
        <h2>{t.coursesTitle}</h2>
        <p className="aud-lead">{t.coursesLead}</p>
        <div className="aud-pills">
          {Object.entries(courses).map(([key, route]) => (
            <a key={key} href={url(route + '/')}>{levels[key]} →</a>
          ))}
        </div>
      </section>
    </Liquid>
    <Liquid section="tour">
      <section className="ft-wrap ft-section" id="pricing">
        <h2>{t.pricingTitle}</h2>
        <div className="ft-split aud-offers">
          <div className="aud-card">
            <h3>{t.pricingName}</h3>
            <p>{t.pricingText}</p>
            <a href={url('/school-pricing/')}>{guide.pricing} →</a>
          </div>
          <div className="aud-card">
            <h3>{t.trialName}</h3>
            <p>{plans[language].trial} {plans[language].termsTrial}</p>
            <a href={url('/school-trial/') + trial}>{guide.trial} →</a>
          </div>
        </div>
      </section>
    </Liquid>
  </>;
}

export function secondaryActions({ url, language }) {
  const guide = journeys[language];
  return [[guide.trial, url('/school-trial/') + trial], [guide.pricing, url('/school-pricing/')]];
}
