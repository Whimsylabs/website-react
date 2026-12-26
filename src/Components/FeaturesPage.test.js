import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import '@testing-library/jest-dom';
import { submitWebsiteEnquiry } from '../utils/submitWebsiteEnquiry';
import film from '../i18n/builderVideo.json';
import lab from '../i18n/featureLab.json';
import FeaturesPage from './FeaturesPage';
import tour from '../i18n/featureTour.json';
import lessons from '../i18n/lessonExamples.json';
import modes from '../i18n/assessmentModes.json';
import titration from '../i18n/titrationStudio.json';

jest.mock('../utils/submitWebsiteEnquiry', () => ({ submitWebsiteEnquiry: jest.fn() }));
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
  expect(content.querySelector('.ft-step button').textContent.trim()).toBe(lab[language].analytics);
  expect(content.querySelector('.builder-blocks li')).not.toHaveTextContent(/^\d/);
  const clip = content.querySelector('#lab-builder video');
  expect(clip).toHaveAttribute('src', film.src);
  expect(clip).toHaveAttribute('preload', 'none');
  expect(clip).not.toHaveAttribute('autoplay');
  expect(clip.querySelector('track')).toHaveAttribute('srclang', language === 'jp' ? 'ja' : language);
  for (const step of film.copy[language].steps) {
    expect(content.querySelector('#lab-builder details')).toHaveTextContent(step);
  }
  for (const [, description] of tour[language].tour) {
    expect(content).toHaveTextContent(description);
  }
  for (const page of ['ai-grading', 'experiment-builder', 'school-pricing', 'free-virtual-labs']) {
    expect(content.querySelector('a[href="' + prefix + '/' + page + '/' + (page === 'school-pricing' ? '#early-bird' : '') + '"]')).toBeTruthy();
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

test.each([
  ['early', 'early_bird_2027', 'February', 'febDone'],
  ['september', 'september_launch_2027', 'September', 'sepDone']
])('delivers the selected %s registration with the correct intent', async (key, enquiry, month, receipt) => {
  submitWebsiteEnquiry.mockResolvedValueOnce();
  render(<FeaturesPage />);
  fireEvent.click(screen.getByRole('link', { name: new RegExp(lab.en[key]) }));
  for (const [label, value] of [['Name', 'Teacher'], ['Email', 'teacher@example.org'], ['School or organisation', 'School']]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  click(new RegExp(lab.en[key]));
  expect(await screen.findByText(lab.en[receipt])).toBeVisible();
  expect(submitWebsiteEnquiry).toHaveBeenLastCalledWith(expect.objectContaining({
    name: 'Teacher', email: 'teacher@example.org', school: 'School', message: expect.stringContaining(month)
  }), expect.objectContaining({ metadata: expect.objectContaining({ enquiry, language: 'en' }) }));
});

test('an edited decision stays with its own pupil in the example', () => {
  render(<FeaturesPage />);
  click('Pupil A');
  click('1/2');
  click('Approve the grade');
  expect(screen.getByText('✓ Teacher decision · 1/2')).toBeVisible();
  click('Pupil B');
  expect(screen.queryByText('✓ Teacher decision · 1/2')).toBeNull();
  click('Pupil A');
  expect(screen.getByText('✓ Teacher decision · 1/2')).toBeVisible();
});

test('pausing the background keeps the bench controls and counts available', () => {
  render(<FeaturesPage />);
  click(/Drop it/);
  click(/Pause motion/);
  expect(screen.getByRole('button', { name: /Resume motion/ })).toHaveAttribute('aria-pressed', 'true');
  click(/Heat it/);
  expect(screen.getByText(lab.en.broken)).toHaveTextContent('1');
  expect(screen.getByText(lab.en.overheated)).toHaveTextContent('1');
  click(/Resume motion/);
  expect(screen.getByText(lab.en.overheated)).toHaveTextContent('1');
});
