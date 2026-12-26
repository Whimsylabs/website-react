import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import HomePractical from './HomePractical';
import students from '../i18n/students.json';

test.each(['en', 'es', 'fr', 'de', 'jp'])('renders practical explanations and subject paths in %s', language => {
  const html = renderToStaticMarkup(<HomePractical language={language} />);
  const prefix = language === 'en' ? '' : '/' + language;
  for (const path of ['/physics/', '/chemistry/', '/biology/#kidney', '/free-virtual-labs/', '/students/titration/', '/students/circuits/']) {
    expect(html).toContain('href="' + prefix + path + '"');
  }
  expect(html).toContain('edu.rsc.org');
  expect(html).toContain('assets.openstax.org');
});

test('the same missing lamp behaves differently when the circuit is rewired', () => {
  const words = students.en.challenges.circuits;
  render(<HomePractical />);
  fireEvent.click(screen.getByText(words.disconnect));
  expect(screen.getByRole('status').textContent).toContain(words.dark);
  fireEvent.click(screen.getByText(words.parallel));
  expect(screen.getByRole('status').textContent).toContain(words.lit);
});
