import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MicroscopyChallengePage } from '../StudentsPage';
import { mount } from './microscopeScene';
import { studioWords } from '../../i18n/studioWords';
import copy from '../../i18n/students.json';
import { trackAudienceEvent } from '../../utils/audienceEvents';

jest.mock('../Header', () => () => null);
jest.mock('../Footer', () => () => null);
jest.mock('../../utils/audienceEvents', () => ({ trackAudienceEvent: jest.fn() }));
jest.mock('../../i18n', () => ({ getLocalizedPath: (path, language) => language === 'en' ? path : '/' + language + path }));
jest.mock('./microscopeScene', () => ({ mount: jest.fn() }));

const page = (language = 'en') => render(<HelmetProvider><MicroscopyChallengePage language={language} /></HelmetProvider>);
const words = studioWords('microscopy', 'en');
const click = name => fireEvent.click(screen.getByRole('button', { name }));
const decode = Image.prototype.decode;
const dispose = jest.fn();

beforeEach(() => {
  Image.prototype.decode = jest.fn().mockResolvedValue();
  mount.mockReset().mockReturnValue({ request: jest.fn(), dispose });
});
afterEach(() => {
  Image.prototype.decode = decode;
  jest.clearAllMocks();
});

test.each(Object.keys(copy))('microscopy in %s starts with the full product and loads the lab on demand', language => {
  const { container } = page(language);
  const w = studioWords('microscopy', language);
  const prefix = language === 'en' ? '/' : '/' + language + '/';
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(w.headline);
  expect(container.querySelector('canvas,video,.scope-field')).toBeNull();
  expect(screen.getByRole('link', { name: w.guidance[3] })).toHaveAttribute('href', prefix + 'practical-skills-assessment/');
  expect(screen.getByRole('textbox').value).toContain('https://whimsylabs.ai' + prefix + 'students/microscopy/');
  fireEvent.click(container.querySelector('.wl-movie'));
  expect(container.querySelector('video')).toHaveAttribute('src', '/labs/microscopy/tour.mp4');
  click(w.views[2]);
  expect(container.querySelector('video')).toBeNull();
  expect(screen.getByAltText(w.alts[1])).toBeVisible();
  expect(screen.getByText(copy[language].challenges.microscopy.task)).toBeVisible();
  expect(mount).not.toHaveBeenCalled();
});

test('focus and save both samples in either order with the dials and turret', async () => {
  const { container } = page();
  click(words.enable);
  await screen.findByText(words.coarseUp);
  const [coarse, fine, light] = container.querySelectorAll('.scope-dial');
  expect(container.querySelector('[src*="potato-mid"]')).toBeNull();
  function steps(element, count) {
    for (let i = 0; i < Math.abs(count); i++) {
      fireEvent.keyDown(element, { key: count > 0 ? 'ArrowUp' : 'ArrowDown' });
    }
  }
  click(words.samples[1]);
  expect(container.querySelector('[src*="potato-mid"]')).toBeVisible();
  steps(coarse, -2);
  fireEvent.click(container.querySelector('.scope-turret'));
  steps(fine, -9);
  fireEvent.keyDown(light, { key: 'Home' });
  expect(screen.getByText(words.dark)).toBeVisible();
  expect(screen.getByRole('button', { name: words.save })).toBeDisabled();
  fireEvent.keyDown(light, { key: 'End' });
  fireEvent.keyDown(light, { key: 'PageDown' });
  click(words.save);
  expect(trackAudienceEvent).not.toHaveBeenCalled();
  click(words.samples[0]);
  steps(coarse, 11);
  click('4×');
  steps(fine, 1);
  click(words.save);
  expect(screen.getByText(words.success)).toBeVisible();
  expect(container.querySelectorAll('.scope-compare figure')).toHaveLength(2);
  expect(trackAudienceEvent).toHaveBeenCalledWith('student_challenge_complete', 'microscopy');
  click(copy.en.retry);
  expect(container.querySelector('.scope-compare')).toBeNull();
  click(words.exit);
  expect(dispose).toHaveBeenCalledTimes(1);
  expect(container.querySelector('canvas')).toBeNull();
});

test('rendering failure retains the teacher question and offers a retry', async () => {
  mount.mockImplementationOnce(() => { throw new Error('WebGL missing'); });
  page();
  click(words.enable);
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(words.error));
  expect(screen.getByText(copy.en.challenges.microscopy.task)).toBeVisible();
  click(words.enable);
  expect(await screen.findByText(words.coarseUp)).toBeVisible();
});
