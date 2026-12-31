import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import { HelmetProvider } from 'react-helmet-async';
import '@testing-library/jest-dom';
import { copy, routes, sources, audienceFor, faqFor } from '../data/audiences';
import metadata from '../i18n/audiences/metadata.json';
import learningPageMetadata from '../i18n/learningPageMetadata';
import { PrimarySchoolPage, SecondarySchoolPage, UniversityPage } from './AudiencePage';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('../i18n', () => ({
  getLocalizedPath: (path, language) => language === 'en' ? path : '/' + language + path
}));

const pages = { primary: PrimarySchoolPage, secondary: SecondarySchoolPage, university: UniversityPage };
const languages = Object.keys(copy);
const view = (Page, language) => <HelmetProvider><Page language={language} /></HelmetProvider>;
const click = name => fireEvent.click(screen.getByRole('button', { name }));

// Collect every string so a missing translation or a stray character is caught in one place.
function strings(value) {
  if (typeof value === 'string') return [value];
  return Object.values(value).flatMap(strings);
}
function shape(value) {
  if (typeof value === 'string') return 'text';
  if (Array.isArray(value)) return value.map(shape);
  return Object.fromEntries(Object.keys(value).sort().map(key => [key, shape(value[key])]));
}

test.each(languages)('every audience page is fully readable before hydration in %s', language => {
  const prefix = language === 'en' ? '' : '/' + language;
  for (const [audience, Page] of Object.entries(pages)) {
    const t = copy[language][audience];
    const doc = document.createElement('div');
    doc.innerHTML = renderToStaticMarkup(view(Page, language));
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(doc.querySelector('h1')).toHaveTextContent(metadata[sources[audience]][language].heading);
    expect(doc.textContent).not.toMatch(/undefined|\[object Object\]|NaN/);
    // The answer-first block, every fact and every question and answer are in the static HTML.
    expect(doc.querySelector('#glance')).toHaveTextContent(t.answer);
    expect(doc.querySelectorAll('#glance dt')).toHaveLength(t.facts.length);
    expect(doc.querySelectorAll('#questions details')).toHaveLength(t.faq.length);
    for (const [question, answer] of t.faq) {
      expect(doc.querySelector('#questions')).toHaveTextContent(question);
      expect(doc.querySelector('#questions')).toHaveTextContent(answer);
    }
    // Each page links to all three stages and marks its own.
    for (const route of Object.values(routes)) {
      expect(doc.querySelector('.aud-stages a[href="' + prefix + route + '/"]')).not.toBeNull();
    }
    expect(doc.querySelector('.aud-stages a[aria-current="page"]'))
      .toHaveAttribute('href', prefix + routes[audience] + '/');
    // Every jump link has a target on the page.
    for (const link of doc.querySelectorAll('.ft-jumps a, .ft-links a[href^="#"]')) {
      expect(doc.querySelector(link.getAttribute('href'))).not.toBeNull();
    }
  }
});

test.each(languages)('quotes, pricing and SafeLab links go to the right place in %s', language => {
  const prefix = language === 'en' ? '' : '/' + language;
  const html = Page => {
    const doc = document.createElement('div');
    doc.innerHTML = renderToStaticMarkup(view(Page, language));
    return doc;
  };
  for (const audience of ['primary', 'university']) {
    const form = html(pages[audience]).querySelector('#quote form');
    expect(form).toHaveAttribute('action', prefix + '/contact/');
    expect(form).toHaveAttribute('method', 'get');
    expect(form.querySelector('input[name=from]')).toHaveValue(sources[audience]);
    expect(form.querySelector('input[name=pupils]')).toHaveAttribute('type', 'number');
  }
  const primary = html(PrimarySchoolPage);
  expect(primary.querySelector('#quote a[href="' + prefix + '/school-pricing/"]')).not.toBeNull();
  expect(primary.querySelectorAll('#first-practicals .ft-subjects a')).toHaveLength(3);
  const secondary = html(SecondarySchoolPage);
  expect(secondary.querySelector('#quote')).toBeNull();
  expect(secondary.querySelector('a[href="' + prefix + '/school-pricing/"]')).not.toBeNull();
  expect(secondary.querySelector('a[href="' + prefix + '/school-trial/?from=secondary-school-science"]')).not.toBeNull();
  expect(secondary.querySelector('a[href="' + prefix + '/gcse-required-practicals/"]')).not.toBeNull();
  const university = html(UniversityPage);
  // SafeLab is English-only, so its link never carries a language prefix.
  expect(university.querySelector('#integration a[href="/industrial/"]')).not.toBeNull();
  expect(university.querySelector('#custom-labs a[href="' + prefix + '/experiment-builder/"]')).not.toBeNull();
  // Both routes to a custom lab are in the HTML, not only the selected one.
  expect(university.querySelectorAll('#custom-labs .aud-panel')).toHaveLength(2);
});

test('translations match the English structure and the copy rules', () => {
  for (const language of languages) {
    expect(shape(copy[language])).toEqual(shape(copy.en));
    for (const text of strings(copy[language]).concat(strings(metadata).filter(Boolean))) {
      expect(text).not.toMatch(/[—–]/);
      expect(text.trim()).not.toBe('');
    }
    expect(copy[language].primary.play.done).toContain('{n}');
  }
  // Glassware breaking is not in the product yet, so the pages must not promise it.
  expect(strings(copy.en).join(' ')).not.toMatch(/break|shatter|smash/i);
  for (const page of Object.values(metadata)) {
    for (const meta of Object.values(page)) {
      expect([...meta.title].length).toBeLessThanOrEqual(70);
      expect(meta.description).not.toContain('"');
    }
  }
});

test('routes, metadata and FAQ schema source stay in step', () => {
  const listed = learningPageMetadata('en');
  for (const [audience, route] of Object.entries(routes)) {
    expect(audienceFor(route)).toBe(audience);
    expect(listed[route].heading).toBe(metadata[route.slice(1)].en.heading);
    expect(faqFor(route, 'fr')).toBe(copy.fr[audience].faq);
  }
  expect(faqFor('/features', 'en')).toBeUndefined();
});

test('a primary pupil can sink a stone and swap to the lamps without being marked', () => {
  render(view(PrimarySchoolPage));
  const t = copy.en.primary;
  expect(screen.getByText(t.play.start)).toBeVisible();
  // The next stone is only offered once this one is under water.
  expect(screen.getByRole('button', { name: 'Try another stone ↻' })).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Lower the stone'), { target: { value: '100' } });
  expect(screen.getByText(t.play.done.replace('{n}', 15))).toBeVisible();
  click('Try another stone ↻');
  expect(screen.getByText(t.play.start)).toBeVisible();
  expect(screen.getByLabelText('Lower the stone')).toHaveValue('0');
  click(t.play.lamps);
  expect(screen.getByText(t.play.lampHint)).toBeVisible();
  click('Disconnect A');
  expect(screen.getByRole('link', { name: t.play.open + ' →' })).toHaveAttribute('href', '/students/circuits/');
  click(t.choices[1][0]);
  expect(document.querySelector('#no-marks .aud-panel.selected')).toHaveTextContent(t.choices[1][1]);
});

test('a lecturer can open the lab from the mock course page and compare the two routes', () => {
  render(view(UniversityPage));
  const t = copy.en.university;
  expect(screen.getByText(t.lms.closed)).toBeVisible();
  click(t.lms.open + ' ↗');
  expect(screen.getByText(t.lms.opened)).toBeVisible();
  click('Blackboard');
  expect(screen.getByText(t.lms.closed)).toBeVisible();
  click(t.lms.other);
  expect(screen.getByText(t.lms.otherNote)).toBeVisible();
  click(t.routes[1][0]);
  expect(document.querySelector('#custom-labs .aud-panel.selected')).toHaveTextContent(t.routes[1][1]);
  click(t.steps[2][0]);
  expect(document.querySelectorAll('.aud-timeline .reached')).toHaveLength(3);
  fireEvent.change(screen.getByRole('spinbutton', { name: t.count }), { target: { value: '420' } });
  expect(screen.getByRole('slider', { name: t.count })).toHaveValue('420');
});
