import React from 'react';
import Header from './Header';
import Footer from './Footer';
import BubbleContainer from './BubbleContainer';
import AnimatedTitle from './AnimatedTitle';
import { getLocalizedPath } from '../i18n';
import './RoyalSocietyGrantPage.css';

const controls = {
  en: ['Official guidance', 'A classroom comparison', 'Compare the cost', 'Ask WhimsyLabs about your project', 'This enquiry goes to WhimsyLabs. Use the funder’s own process to apply. Please omit pupil details.'],
  es: ['Guía oficial', 'Una comparación en el aula', 'Comparar costes', 'Consulta tu proyecto con WhimsyLabs', 'Este mensaje llega a WhimsyLabs. Presenta la solicitud ante la entidad financiadora. No incluyas datos del alumnado.'],
  fr: ['Consignes officielles', 'Une comparaison en classe', 'Comparer les coûts', 'Parlez de votre projet à WhimsyLabs', 'Ce message est adressé à WhimsyLabs. Déposez votre demande auprès du financeur. Ne communiquez aucune donnée sur les élèves.'],
  de: ['Offizielle Informationen', 'Ein Vergleich im Unterricht', 'Kosten vergleichen', 'Fragen Sie WhimsyLabs zu Ihrem Projekt', 'Diese Nachricht geht an WhimsyLabs. Den Förderantrag stellen Sie beim Fördergeber. Bitte geben Sie keine Schülerdaten an.'],
  ja: ['公式情報', '授業での比較例', '費用を比較する', 'WhimsyLabsに相談する', 'このフォームはWhimsyLabsへのお問い合わせ専用です。助成の申請は実施団体に直接行ってください。生徒の個人情報は入力しないでください。']
};

// Preserve incoming links to the original sections while sharing the layout.
const sections = {
  erasmus: ['eligibility', 'what-you-get'],
  japan: ['giga', 'grants'],
  usa: ['eligibility', 'funding'],
  canada: ['grants', 'provincial'],
  eu: ['grants', 'partnership']
};

export default function InternationalGrantsPage({ copy, language, programme, children }) {
  const [rules, comparison, price, contact, note] = controls[copy.lang];
  const [criteriaId, exampleId] = sections[programme];
  return (
    <main className="container-fluid text-center p-0">
      <Header language={language} />
      <div lang={copy.lang}>
        <section id="main-content" className="rsg-hero-section">
          <div className="rsg-hero-bg" style={{ backgroundImage: 'url(/images/tiled.png)' }} />
          <div className="container">
            <div className="rsg-hero-content">
              <AnimatedTitle text={copy.title} className="rsg-hero-title" delay={0} darkMode={false} uppercase />
              <p className="rsg-hero-subtitle">{copy.intro}</p>
            </div>
            <div className="rsg-hero-ctas">
              <a href={'#' + criteriaId} className="rsg-cta-button rsg-cta-primary">{rules}</a>
              <a href={'#' + exampleId} className="rsg-cta-button rsg-cta-secondary">{comparison}</a>
            </div>
          </div>
          <div className="rsg-wave-divider" aria-hidden="true">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,0 C150,80 350,0 600,50 C850,100 1050,20 1200,80 L1200,120 L0,120 Z" fill="#dabeff" />
            </svg>
          </div>
        </section>
        <BubbleContainer>
          <section className="rsg-about-section" id={criteriaId}>
            <h2>{rules}</h2>
            <div className="rsg-info-cards">
              {copy.details.map(([heading, text]) => (
                <div className="rsg-info-card" key={heading}>
                  <h3>{heading}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <p className="rsg-section-description" style={{ marginTop: '2rem' }}>
              {copy.sources.map(([label, url]) => (
                <a key={url} href={url} style={{ display: 'inline-block', padding: '0.5rem', color: '#1f1968', textDecoration: 'underline' }}>{label} ↗</a>
              ))}
            </p>
          </section>
        </BubbleContainer>
        <section className="rsg-package-section" id={exampleId}>
          <div className="container">
            <h2>{comparison}</h2>
            <p className="rsg-section-description">{copy.example}</p>
            <div className="rsg-hero-ctas">
              <a className="rsg-cta-button rsg-cta-primary" href="#apply">{contact}</a>
              <a className="rsg-cta-button rsg-cta-secondary" href={getLocalizedPath('/school-pricing/', language)}>{price}</a>
            </div>
          </div>
        </section>
        <section id="apply" className="rsg-contact-section">
          <div className="container">
            <h2>{contact}</h2>
            <p className="rsg-contact-description">{note}</p>
            {children}
          </div>
        </section>
      </div>
      <Footer language={language} />
    </main>
  );
}
