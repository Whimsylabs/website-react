import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import BubbleContainer from "./BubbleContainer";
import GuideHero, { GrantChecks } from './GuideHero';
import { getLocalizedPath } from "../i18n";
import { grants, reviewed } from "../i18n/grants/uk-education/en";
import "./RoyalSocietyGrantPage.css";

const budgetChecks = {
  plan: 'Budget checklist',
  checks: ['We’ve identified the pupils and the barrier they face.',
    'We’ve discussed the proposed cost with the budget holder.',
    'We’ve agreed how to check whether the adjustment helps.']
};

const closedChecks = {
  plan: 'Planning for another round',
  checks: ['I’ve checked the previous round’s closing date.',
    'I’ve found where the funder posts new rounds.',
    'I’ve identified another way to fund this practical.']
};

// The guidance and enquiry forms are in English. Navigation retains the visitor’s language.
export default function SchoolGrantPage({ id, language, children }) {
  const grant = grants[id];
  const budgets = id === 'uk-school-funding';
  const enquiry = budgets ? 'enquire' : 'apply';
  const activity = id === 'armourers' ? 'water-displacement' : 'circuits';
  const cards = [
    [budgets ? 'Who benefits?' : 'Who is it for?', grant.eligibility],
    [budgets ? 'Pupil premium' : 'What can it cover?', grant.costs],
    [budgets ? 'SEN provision' : 'What needs checking?', grant.exclusions],
  ];
  return (
    <main className="container-fluid text-center p-0">
      <Header language={language} />
      <div lang="en">
        <GuideHero language={language} title={grant.name}
          intro={<> <strong>{grant.country} · {grant.amount}</strong><br />{grant.description}</>}
          side={<GrantChecks language="en" checklist={budgets ? budgetChecks : grant.closed ? closedChecks : undefined} />}>
          <a href="#eligibility">Check the conditions</a>
          <a href={grant.sources[0][1]}>{grant.sources[0][0]} ↗</a>
        </GuideHero>
        <BubbleContainer>
          <section className="rsg-about-section" id="eligibility">
            <h2>What can my department do now?</h2>
            <p className="rsg-section-description">{grant.timing}</p>
            <div className="rsg-info-cards" id="what-you-get">
              {cards.map(([title, body], index) => (
                <div key={title} className="rsg-info-card" id={budgets ? ['need', 'pupil-premium', 'sen-budget'][index] : undefined}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
            <p className="rsg-section-description" style={{ marginTop: '2rem' }}>
              Checked {reviewed}<br />
              {grant.sources.map(([label, url]) => (
                <a key={url} href={url} style={{ display: 'inline-block', padding: '0.5rem', color: '#1f1968', textDecoration: 'underline' }}>{label} ↗</a>
              ))}
            </p>
          </section>
        </BubbleContainer>
        <section className="rsg-package-section" id="ideas">
          <div className="container">
            <h2>A starting point for your science team</h2>
            <p className="rsg-section-description">{grant.example}</p>
            <div className="rsg-hero-ctas">
              <a className="rsg-cta-button rsg-cta-primary" href={getLocalizedPath(budgets || id === 'inclusive-mainstream-fund' ? '/practical-skills-assessment/' : '/students/' + activity + '/', language)}>
                {budgets || id === 'inclusive-mainstream-fund' ? 'See a practical assessment' : 'Try the free classroom activity'}
              </a>
              <a className="rsg-cta-button rsg-cta-secondary" href={getLocalizedPath('/grants/', language)}>Compare funding options</a>
            </div>
          </div>
        </section>
        <section id={enquiry} className="rsg-contact-section">
          <div className="container">
            <h2>Ask WhimsyLabs about a practical</h2>
            <p className="rsg-contact-description">
              Tell us which class and experiment you have in mind. This enquiry goes to WhimsyLabs.
              Contact the funder directly about applications or spending approval. Please leave out pupil details.
            </p>
            {children}
          </div>
        </section>
      </div>
      <Footer language={language} />
    </main>
  );
}
