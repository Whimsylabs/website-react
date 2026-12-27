import GuideHero from './GuideHero';
import guideTools from '../i18n/guideTools.json';
import launch from '../i18n/launch.json';
import React from 'react';
import studentCopy from '../i18n/students.json';
import { getLocalizedPath } from '../i18n';
import Header from './Header';
import Footer from './Footer';
import FAQ from './FAQ';
import './FAQPage.css';
import PageHead from './PageHead';
import withTranslation from './withTranslation';

const FAQPage = ({ t, currentLang, language }) => {
  return (
    <main className="container-fluid text-center p-0">
      <PageHead>
        <title>{t('faq.title')}</title>
        <meta name="description" content={t('faq.description')} />
        <meta name="keywords" content="virtual lab software FAQ, online lab simulations help, STEM virtual labs questions, virtual laboratory software support" />
      </PageHead>
      <Header currentLang={language || currentLang} />
      <div className="page-content guide-faq">
        <GuideHero language={currentLang} title={t('faq.title').split('|')[0].trim()} intro={t('faq.subtitle')}
          side={<img className="faq-cat" src="/images/cat_brain.png" alt="" />}>
          <a href="#faq-heading">{guideTools[currentLang].search} ↓</a>
          <a href={getLocalizedPath("/free-labs/", currentLang)}>{launch[currentLang].free} →</a>
        </GuideHero>
        <FAQ language={currentLang} />
        <a className="faq-play" href={getLocalizedPath("/students/", currentLang)}>{studentCopy[currentLang].heading} →</a>
      </div>
      <Footer language={language || currentLang} />
    </main>
  );
};

export default withTranslation(FAQPage);
