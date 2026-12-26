import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import BubbleContainer from "./BubbleContainer";
import AnimatedTitle from "./AnimatedTitle";
import { getLocalizedPath } from "../i18n";
import { grants, reviewed } from "../i18n/grants/uk-education/en";
import "./RoyalSocietyGrantPage.css";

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
        <section id="main-content" className="rsg-hero-section">
          <div className="rsg-hero-bg" style={{ backgroundImage: "url(/images/tiled.png)" }} />
          <div className="container">
            <div className="rsg-hero-content">
              <AnimatedTitle text={grant.name} className="rsg-hero-title" delay={0} darkMode={false} uppercase />
              <p className="rsg-hero-subtitle">
                <strong>{grant.country} · {grant.amount}</strong><br />{grant.description}
              </p>
            </div>
            <div className="rsg-hero-ctas">
              <a href="#eligibility" className="rsg-cta-button rsg-cta-primary">Check the conditions</a>
              <a href={grant.sources[0][1]} className="rsg-cta-button rsg-cta-secondary">{grant.sources[0][0]} ↗</a>
            </div>
          </div>
          <div className="rsg-wave-divider" aria-hidden="true">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,0 C150,80 350,0 600,50 C850,100 1050,20 1200,80 L1200,120 L0,120 Z" fill="#dabeff" />
            </svg>
          </div>
        </section>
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
