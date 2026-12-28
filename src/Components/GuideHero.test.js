import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FAQ from './FAQ';
import { GrantChecks } from './GuideHero';
import SendSciencePage from './SendSciencePage';
import { faqCategories } from '../data/faqData';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);

test('school FAQs remain in static markup and filtering preserves answer IDs', () => {
  const html = renderToStaticMarkup(<FAQ language="en" />);
  const total = Object.values(faqCategories).flat().length;
  expect(html.match(/id="faq-answer-/g)).toHaveLength(total);
  const { container } = render(<FAQ language="en" />);
  const search = screen.getByRole('searchbox');
  const questions = () => container.querySelectorAll('.faq-question');
  const last = questions()[total - 1];
  const answer = last.getAttribute('aria-controls');
  fireEvent.change(search, { target: { value: last.firstChild.textContent.toUpperCase() } });
  expect(questions()).toHaveLength(1);
  fireEvent.click(questions()[0]);
  expect(document.getElementById(answer)).toHaveStyle({ maxHeight: 'none' });
  fireEvent.change(search, { target: { value: 'xyz-unmatched' } });
  expect(screen.getByText(/No matches/)).toBeInTheDocument();
  fireEvent.click(screen.getByText('Clear search'));
  expect(questions()).toHaveLength(total);
});

test('the funding checklist counts reversible selections', () => {
  render(<GrantChecks language="en" />);
  const box = screen.getAllByRole('checkbox')[1];
  fireEvent.click(box);
  expect(screen.getByRole('status')).toHaveTextContent('1/3');
  fireEvent.click(box);
  expect(screen.getByRole('status')).toHaveTextContent('0/3');
});

test('SEND recommendations point to the chosen practical', () => {
  render(<SendSciencePage language="en" />);
  fireEvent.click(screen.getByRole('button', { name: 'Pace' }));
  expect(screen.getByRole('link', { name: /How much water moved/ })).toHaveAttribute('href', '/students/water-displacement/');
});
