import React from "react";
import "./GrantsPage.css";
import Header from "./Header";
import Footer from "./Footer";
import BubbleContainer from "./BubbleContainer";
import AnimatedTitle from "./AnimatedTitle";
import withTranslation from "./withTranslation";
import { getLocalizedPath } from "../i18n";
import { grants, projectFunds, reviewed } from "../i18n/grants/uk-education/en";
import labels from "../i18n/grants/uk-education/navigation.json";

const closedRounds = Object.keys(grants).filter(id => grants[id].closed);

const overseas = [
  { id: 'erasmus-plus', country: 'Europe', name: 'Erasmus+ Cooperation Partnerships', amount: 'International projects', description: 'Check the current call, the participating countries and which costs are part of the joint project.' },
  { id: 'us-education', country: 'USA', name: 'Title IV-A and DonorsChoose', amount: 'Districts and schools', description: 'Ask your district about its technology plan or check the project and supplier requirements for a classroom request.' },
  { id: 'japan-education', country: 'Japan', name: 'Japan education grants', amount: 'School programmes', description: 'Check device funding and foundation project conditions separately with the relevant authority.' }
];

function GrantCard({ grant, language, more }) {
  const content = (
    <>
      <div className="grants-card-header">
        <span className="grants-card-country">{grant.country}</span>
      </div>
      <h3 className="grants-card-title">{grant.name}</h3>
      <div className="grants-card-amount">{grant.amount}</div>
      <p className="grants-card-description">{grant.description}</p>
    </>
  );
  if (grant.link) {
    return (
      <article className="grants-card grants-card-available" lang="en">
        {content}
        <p className="grants-card-description">{grant.purpose}</p>
        {grant.rules && <p><a href={grant.rules} style={{ color: '#1f1968', textDecoration: 'underline' }}>Eligibility and exclusions ↗</a></p>}
        <a href={grant.link} className="grants-card-button">{grant.action} ↗</a>
      </article>
    );
  }
  return (
    <a lang="en" href={getLocalizedPath('/grants/' + grant.id + '/', language)} className="grants-card grants-card-available">
      {content}
      <span className="grants-card-button" lang={language === 'jp' ? 'ja' : language}>{more} →</span>
    </a>
  );
}

function GrantsPage({ t, currentLang, ukOnly = false }) {
  const copy = labels[currentLang] || labels.en;
  const renderCard = grant => <GrantCard grant={grant} key={grant.id} language={currentLang} more={copy.more} />;
  return (
    <main className="container-fluid text-center p-0">
      <Header currentLang={currentLang} />
      <section id="main-content" className="grants-hero-section">
        <div className="grants-hero-bg" style={{ backgroundImage: "url(/images/tiled.png)" }} />
        <div className="container">
          <div className="grants-hero-content">
            <AnimatedTitle text={t("grants.heroTitle")} className="grants-hero-title" delay={0} darkMode={false} uppercase />
            <p className="grants-hero-subtitle">{copy.intro}</p>
          </div>
        </div>
        <div className="grants-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0 C150,80 350,0 600,50 C850,100 1050,20 1200,80 L1200,120 L0,120 Z" fill="#dabeff" />
          </svg>
        </div>
      </section>

      <BubbleContainer>
        <section className="grants-intro-section">
          <div className="grants-intro-box">
            <h2>{copy.question}</h2>
            <p className="grants-intro-text">{copy.answer}</p>
            <p className="grants-intro-text">
              <a style={{ color: '#1f1968', textDecoration: 'underline' }} href={getLocalizedPath('/grants/uk-school-funding/', currentLang)}>{copy.budget} →</a>
            </p>
          </div>
        </section>
      </BubbleContainer>

      <section className="grants-grid-section">
        <div className="container">
          <h2 className="grants-grid-title">{copy.projects}</h2>
          <p className="grants-grid-subtitle">{copy.checked} <time dateTime="2026-12-12" lang="en">{reviewed}</time></p>
          <div className="grants-grid grants-project-pair">{projectFunds.filter(item => !item.closed).map(renderCard)}</div>
          <h2 className="grants-grid-title" style={{ marginTop: '3rem' }}>{copy.uk}</h2>
          <div className="grants-grid">{Object.entries(grants).filter(([, data]) => !data.closed).map(([id, data]) => renderCard({ id, ...data }))}</div>
          <details className="grants-archive">
            <summary>{copy.closed}</summary>
            <ul lang="en">
              {closedRounds.map(id => (
                <li key={id}>
                  <a href={getLocalizedPath('/grants/' + id + '/', currentLang)}>{grants[id].name}</a>
                  {' · '}{grants[id].amount}
                </li>
              ))}
              {projectFunds.filter(item => item.closed).map(item => (
                <li key={item.id}><a href={item.link}>{item.name}</a>{' · '}{item.amount}</li>
              ))}
            </ul>
          </details>
          {!ukOnly && <>
            <h2 className="grants-grid-title" style={{ marginTop: '3rem' }}>{copy.other}</h2>
            <div className="grants-grid">{overseas.map(renderCard)}</div>
          </>}
        </div>
      </section>
      <div className="container" style={{ padding: "2rem 1rem 4rem" }}>
        <section className="grants-support-section">
          <h2>{copy.action}</h2>
          <p className="grants-support-text">{copy.advice}</p>
          <div className="grants-cta-buttons">
            <a href={getLocalizedPath("/school-trial/", currentLang)} className="grants-cta-button grants-cta-primary">{copy.trial}</a>
            <a href={getLocalizedPath("/school-pricing/", currentLang)} className="grants-cta-button grants-cta-secondary">{copy.quote}</a>
          </div>
        </section>
      </div>
      <Footer currentLang={currentLang} />
    </main>
  );
}

export default withTranslation(GrantsPage);
