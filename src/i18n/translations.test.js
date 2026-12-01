import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import { HelmetProvider } from 'react-helmet-async';
import DataSecurityPage from '../Components/DataSecurityPage';
import { translations, useTranslation } from './translations';
import { dataSecurityCollectionTranslations } from './dataSecurityCollectionTranslations';

// Keep this regression focused on the content visitors saw as raw keys.
jest.mock('../Components/Header', () => () => null);
jest.mock('../Components/Footer', () => () => null);

describe('translated security page', () => {
  test.each(['en', 'es', 'fr', 'de', 'jp'])(
    '%s renders every collection section with readable text',
    (language) => {
      const html = renderToStaticMarkup(
        <HelmetProvider>
          <DataSecurityPage language={language} />
        </HelmetProvider>
      );
      expect(html).not.toMatch(/dataSecurity\.[A-Za-z]+/);
      expect(html).toContain(translations[language].dataSecurity.technicalData);
      expect(html).toContain(translations[language].dataSecurity.teacherData);
      expect(html).toContain(translations[language].dataSecurity.analyticsData);

      // Every supported locale has its own collection copy, rather than
      // depending on the English fallback to conceal missing translations.
      expect(Object.keys(dataSecurityCollectionTranslations[language]).sort())
        .toEqual(Object.keys(dataSecurityCollectionTranslations.en).sort());
      expect(Object.values(dataSecurityCollectionTranslations[language]))
        .not.toContain('');
      expect(useTranslation(language).t('common.listenToSection'))
        .not.toBe('common.listenToSection');
      expect(useTranslation(language).t('faq.listenToAnswer'))
        .not.toBe('faq.listenToAnswer');
    }
  );
});

describe('translation fallback', () => {
  test('keeps translated values and falls back per key for an incomplete locale', () => {
    const original = translations.fr.dataSecurity.email;
    try {
      delete translations.fr.dataSecurity.email;
      const { t } = useTranslation('fr');
      expect(t('dataSecurity.email')).toBe('Email address');
      expect(t('dataSecurity.technicalData')).toBe('Données techniques');
    } finally {
      translations.fr.dataSecurity.email = original;
    }
  });

  test('falls back when the locale or an entire namespace is unavailable', () => {
    const original = translations.fr.common;
    try {
      delete translations.fr.common;
      expect(useTranslation('fr').t('common.listenToSection')).toBe('Listen to section');
      expect(useTranslation('unknown').t('nav.home')).toBe('Home');
    } finally {
      translations.fr.common = original;
    }
  });

  test('retains an unknown key when no language defines it', () => {
    expect(useTranslation('fr').t('missing.example')).toBe('missing.example');
  });
});
