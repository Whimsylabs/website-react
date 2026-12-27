import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import { HelmetProvider } from 'react-helmet-async';
import '@testing-library/jest-dom';
import FreeLabDirectory from './FreeLabDirectory';
import copy from '../i18n/freeLabs.json';
import students from '../i18n/students.json';
import blog from '../i18n/blogIndex.json';
import { freeLabs } from '../data/freeLabs';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);

test.each(Object.keys(copy))('all free activities have direct static links in %s', language => {
  const doc = document.createElement('div');
  doc.innerHTML = renderToStaticMarkup(<HelmetProvider>
    <FreeLabDirectory language={language} />
  </HelmetProvider>);
  const prefix = language === 'en' ? '' : '/' + language;
  const challenges = Object.keys(students[language].challenges);
  const links = Array.from(doc.querySelectorAll('article a'), a => a.getAttribute('href'));
  expect(links).toHaveLength(challenges.length + 1);
  expect(links).toContain(prefix + '/students/virtual-kidney-dissection/');
  challenges.forEach(id => {
    expect(links).toContain(prefix + '/students/' + id + '/' + (id === 'water-displacement' ? '' : '#mini-lab'));
  });
  expect(doc.querySelector('h1').textContent).toBe(copy[language].heading);
  expect(doc.textContent).not.toContain('undefined');
});

test('filters by subject and unaccented text, including reset from empty results', () => {
  render(<HelmetProvider><FreeLabDirectory language="es" /></HelmetProvider>);
  fireEvent.click(screen.getByRole('button', { name: copy.es.biology }));
  expect(screen.getAllByRole('article')).toHaveLength(2);
  const search = screen.getByRole('searchbox');
  fireEvent.change(search, { target: { value: 'RINON' } });
  expect(screen.getAllByRole('article')).toHaveLength(1);
  expect(screen.getByRole('article').querySelector('a')).toHaveAttribute('href', '/es/students/virtual-kidney-dissection/');
  fireEvent.click(screen.getByRole('button', { name: copy.es.physics }));
  expect(screen.getByText(copy.es.empty, { exact: false })).toBeInTheDocument();
  fireEvent.click(screen.getByText(blog.es.reset, { exact: false }));
  expect(screen.getAllByRole('article')).toHaveLength(freeLabs('es').length);
  expect(search).toHaveValue('');
});


test.each([['parallel', 'circuits'], ['volume', 'water-displacement'], ['medulla', 'kidney']])(
  'finds %s in the lab details', (term, activity) => {
    render(<HelmetProvider><FreeLabDirectory /></HelmetProvider>);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: term } });
    expect(screen.getByRole('article').querySelector('a').getAttribute('href')).toContain(activity);
  }
);
