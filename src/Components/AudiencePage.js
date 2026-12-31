import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import PageHead from './PageHead';
import LavaLamp from './LavaLamp';
import BettDoodles from './BettDoodles';
import Liquid from './Liquid';
import { Facts, Questions } from './AudienceParts';
import { PrimaryPlay, PrimaryBody } from './AudiencePrimary';
import { SecondaryTrial, SecondaryEvidence, SecondaryBody, secondaryActions } from './AudienceSecondary';
import { LmsLaunch, PreLab, UniversityBody } from './AudienceUniversity';
import { getLocalizedPath } from '../i18n';
import { copy, sources } from '../data/audiences';
import metadata from '../i18n/audiences/metadata.json';
import lab from '../i18n/featureLab.json';
import './Features.css';
import './FeatureLife.css';
import './AudiencePage.css';

// One page, three audiences. Each view supplies the hero activity, the two
// hero links, the jump links and the bands between the facts and the FAQ.
const views = {
  primary: {
    Activity: PrimaryPlay,
    Body: PrimaryBody,
    actions: ({ t, url }) => [[t.cta, '#quote'], [t.second, url('/free-labs/')]],
    jumps: t => [['first-practicals', t.practicalsNav], ['no-marks', t.freeNav]],
  },
  secondary: {
    Activity: SecondaryTrial,
    Beside: SecondaryEvidence,
    Body: SecondaryBody,
    actions: secondaryActions,
    jumps: t => [['review', t.replayNav], ['build-a-step', t.buildNav], ['pricing', t.pricingNav]],
  },
  university: {
    Activity: LmsLaunch,
    Beside: PreLab,
    Body: UniversityBody,
    actions: ({ t }) => [[t.cta, '#quote'], [t.second, '#custom-labs']],
    jumps: t => [['pre-lab', t.prelabNav], ['custom-labs', t.customNav], ['integration', t.integrationNav]],
  },
};

export default function AudiencePage({ audience, language = 'en' }) {
  const t = copy[language][audience];
  const shared = copy[language].shared;
  const meta = metadata[sources[audience]][language];
  const motion = lab[language];
  const url = path => getLocalizedPath(path, language);
  const [paused, setPaused] = useState(false);
  const { Activity, Beside, Body, actions, jumps } = views[audience];
  const [first, second] = actions({ t, url, language });
  const arrow = href => (href.startsWith('#') ? '↓' : '→');
  const parts = { language, t, shared, url };
  return <>
    <PageHead>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
    </PageHead>
    <Header language={language} />
    <main className={'ft aud aud-' + audience} id="main-content" data-paused={paused}>
      <LavaLamp paused={paused} />
      <section className="ft-hero">
        <BettDoodles />
        <div className="ft-wrap ft-split">
          <div className="ft-lead">
            <h1><span className="ft-eyebrow">{t.eyebrow}</span> {meta.heading}</h1>
            <p>{t.intro}</p>
            <div className="ft-links">
              <a className="ft-cta" href={first[1]}>{first[0]}&nbsp;{arrow(first[1])}</a>
              <a className="ft-september" href={second[1]}>{second[0]}&nbsp;{arrow(second[1])}</a>
            </div>
          </div>
          <Activity {...parts} />
        </div>
        <button type="button" className="ft-still" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
          <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span> {paused ? motion.resume : motion.pause}
        </button>
      </section>
      <nav className="ft-jumps" aria-label={shared.glance}>
        <a href="#glance">{shared.glance} ↓</a>
        {jumps(t).map(([id, label]) => <a key={id} href={'#' + id}>{label} ↓</a>)}
        {audience !== 'secondary' && <a href="#quote">{shared.quote} ↓</a>}
        <a href="#questions">{shared.questions} ↓</a>
      </nav>
      <div className="ft-proof">
        <span>✦ Kids Judge Bett 2025</span>
        <a href={url('/blog/whimsylabs-wins-techlearning-best-of-bett-2026/')}>✦ Tech &amp; Learning Best of Bett 2026 ↗</a>
      </div>
      <Liquid section="dashboard">
        <Facts t={t} />
        {Beside && <Beside {...parts} />}
      </Liquid>
      <Body {...parts} />
      <Liquid section="access">
        <Questions audience={audience} {...parts} />
      </Liquid>
    </main>
    <Footer language={language} />
  </>;
}

export const PrimarySchoolPage = props => <AudiencePage {...props} audience="primary" />;
export const SecondarySchoolPage = props => <AudiencePage {...props} audience="secondary" />;
export const UniversityPage = props => <AudiencePage {...props} audience="university" />;
