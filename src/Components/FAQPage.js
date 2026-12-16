import React from 'react';
import studentCopy from '../i18n/students.json';
import { getLocalizedPath } from '../i18n';
import Header from './Header';
import Footer from './Footer';
import FAQ from './FAQ';
import './FAQPage.css';
import { Helmet } from 'react-helmet-async';
import withTranslation from './withTranslation';

const FAQPage = ({ t, currentLang, language }) => {
  return (
    <main className="container-fluid text-center p-0">
      <Helmet>
        <title>{t('faq.title')}</title>
        <meta name="description" content={t('faq.description')} />
        <meta name="keywords" content="virtual lab software FAQ, online lab simulations help, STEM virtual labs questions, virtual laboratory software support" />
      </Helmet>
      <Header currentLang={language || currentLang} />
      <div id="faq-tiled-background" className="page-content">
        <div id="main-content" className="container py-5">
          <div className="faq-header-container">
            <h1 className="faq-main-heading">{t('faq.title').split('|')[0].trim()}</h1>
            <p className="faq-subheading">
              {t('faq.subtitle')}
            </p>
          </div>
          <div className="faq-content-container">
            <p><a href={getLocalizedPath("/students/", currentLang)}>{studentCopy[currentLang].heading} →</a></p>
            <FAQ language={currentLang} />
          </div>
        </div>
      </div>
      <Footer language={language || currentLang} />
    </main>
  );
};

export default withTranslation(FAQPage);
