import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import '@testing-library/jest-dom';
import FeaturesPage from './FeaturesPage';
import tour from '../i18n/featureTour.json';
import lessons from '../i18n/lessonExamples.json';
import modes from '../i18n/assessmentModes.json';
import titration from '../i18n/titrationStudio.json';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('../i18n', () => ({
  getLocalizedPath: (path, language) => language === 'en' ? path : '/' + language + path
}));

test.each(Object.keys(tour))('includes all feature descriptions and school links before hydration in %s', language => {
  const html = renderToStaticMarkup(<FeaturesPage language={language} />);
  const prefix = language === 'en' ? '' : '/' + language;
  const content = document.createElement('div');
  content.innerHTML = html;
  expect(content.querySelectorAll('h1')).toHaveLength(1);
  for (const [, description] of tour[language].tour) {
    expect(content).toHaveTextContent(description);
  }
  for (const page of ['ai-grading', 'experiment-builder', 'school-pricing', 'free-virtual-labs']) {
    expect(html).toContain('href="' + prefix + '/' + page + '/"');
  }
});

const click = name => fireEvent.click(screen.getByRole('button', { name }));

test('supports both endpoint decisions without WebGL and clears the action record on reset', () => {
  render(<FeaturesPage />);
  click('+ 5 drops');
  click('+ 1 drop');
  expect(screen.getByText(titration.en.early)).toBeVisible();
  click('+ 1 drop');
  expect(screen.getByText('5 + 1 + 1')).toBeVisible();
  expect(screen.getByText('24.35 mL')).toBeVisible();
  expect(screen.getByText(titration.en.success)).toBeVisible();
  expect(screen.getByRole('button', { name: '+ 1 drop' })).toBeDisabled();
  click('Try again');
  expect(screen.queryByText('5 + 1 + 1')).toBeNull();
  click('+ 5 drops');
  click('+ 5 drops');
  expect(screen.getByText('24.50 mL')).toBeVisible();
  expect(screen.getByText(titration.en.late)).toBeVisible();
});

test('compares pupils and switches between practice and exam evidence', () => {
  render(<FeaturesPage />);
  for (const attempt of lessons.en.attempts) {
    click(attempt.pupil);
    expect(screen.getByText(attempt.feedback)).toBeVisible();
  }
  click(modes.en.exam);
  expect(screen.getByRole('button', { name: modes.en.exam })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.queryByText(tour.en.practiceText)).toBeNull();
  click(tour.en.practice);
  expect(screen.getByText(tour.en.practiceText)).toBeVisible();
});
