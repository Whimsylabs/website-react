import React from 'react';
import { act, render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { TitrationChallengePage } from '../StudentsPage';
import { mount } from './titrationScene';
import { advance } from './titrationModel';
import words from '../../i18n/titrationStudio.json';
import student from '../../i18n/students.json';

jest.mock('../Header', () => () => null);
jest.mock('../Footer', () => () => null);
jest.mock('../../utils/audienceEvents', () => ({ trackAudienceEvent: jest.fn() }));
jest.mock('../../i18n', () => ({ getLocalizedPath: (path, language) => language === 'en' ? path : '/' + language + path }));
jest.mock('./titrationScene', () => ({ mount: jest.fn() }));

const page = (language = 'en') => render(<HelmetProvider><TitrationChallengePage language={language} /></HelmetProvider>);
const click = name => fireEvent.click(screen.getByRole('button', { name }));
const decode = Image.prototype.decode;
const clipboard = navigator.clipboard;

beforeEach(() => {
  Image.prototype.decode = jest.fn().mockResolvedValue();
  mount.mockReset().mockReturnValue({ request: jest.fn(), dispose: jest.fn() });
});
afterEach(() => {
  Image.prototype.decode = decode;
  Object.defineProperty(navigator, 'clipboard', { value: clipboard, configurable: true });
});

test.each(Object.keys(words))('the %s page introduces the sandbox and loads media only on request', language => {
  const { container } = page(language);
  const local = words[language];
  expect(Object.keys(local)).toEqual(Object.keys(words.en));
  expect(screen.getByRole('button', { name: local.enable })).toBeVisible();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(local.headline);
  expect(screen.getByText(local.tag)).toBeVisible();
  expect(screen.getByRole('link', { name: local.try + ' ↓' })).toHaveAttribute('href', '#mini-lab');
  expect(container.querySelector('#practice-2d')).toBeNull();
  expect(container.querySelector('img[src*="custom.jpg"]')).toBeNull();
  expect(screen.getByText(local.teacher + ' →').getAttribute('href')).toBe(
    (language === 'en' ? '' : '/' + language) + '/school-trial/?from=students'
  );
  expect(container.querySelector('video,canvas')).toBeNull();
  expect(mount).not.toHaveBeenCalled();
  fireEvent.click(container.querySelector('.wl-movie'));
  expect(container.querySelector('video')).toHaveAttribute('src', '/labs/titration/tour.mp4');
  click(local.views[1]);
  expect(container.querySelector('video')).toBeNull();
  expect(screen.getByAltText(local.alts[0])).toHaveAttribute('src', '/images/custom.jpg');
  click(local.views[2]);
  expect(screen.getByAltText(local.alts[1])).toHaveAttribute('src', '/images/grading%20dashboard3.jpg');
  expect(screen.getByText(local.features[2] + ' →')).toHaveAttribute('href',
    (language === 'en' ? '' : '/' + language) + '/practical-skills-assessment/');
  click(local.views[0]);
  expect(container.querySelector('video')).toBeNull();
  expect(mount).not.toHaveBeenCalled();
});

test('without WebGL the printable question, tour and retry remain available', async () => {
  mount.mockImplementation(() => { throw new Error('WebGL unavailable'); });
  page();
  click(words.en.enable);
  expect(await screen.findByRole('alert')).toHaveTextContent(words.en.error);
  expect(within(screen.getByRole('alert')).getByText(/classroom challenge/i)).toHaveAttribute('href', '#teacher-notes');
  expect(screen.getByText(student.en.challenges.titration.task)).toBeVisible();
  expect(screen.getByRole('button', { name: words.en.enable })).toBeEnabled();
});

test('wheel, keyboard, touch, reset, pausing and cleanup control the same apparatus', async () => {
  page();
  click(words.en.enable);
  const tap = await screen.findByRole('slider', { name: 'Tap' });
  await waitFor(() => expect(mount).toHaveBeenCalled());
  const [, model, sync] = mount.mock.calls[0];
  const { dispose } = mount.mock.results[0].value;
  for (let i = 0; i < 8; i++) fireEvent.wheel(tap, { deltaY: -5 });
  expect(model.current.angle).toBe(0);
  fireEvent.wheel(tap, { deltaY: 35 });
  expect(model.current.angle).toBe(0);
  fireEvent.wheel(tap, { deltaY: -100 });
  expect(model.current.angle).toBe(2);
  fireEvent.keyDown(tap, { key: 'Escape' });
  expect(model.current.angle).toBe(2);
  fireEvent.click(screen.getByRole('button', { name: /Swirl/ }));
  expect(model.current.swirling).toBe(true);
  fireEvent.blur(window);
  expect(model.current.angle).toBe(0);
  expect(model.current.swirling).toBe(false);
  fireEvent.keyDown(tap, { key: 'y' });
  fireEvent.keyDown(tap, { key: 'ArrowRight' });
  act(() => {
    for (let i = 0; i < 810; i++) advance(model.current, 1 / 60);
    sync();
  });
  expect(within(tap.parentElement).getByText(words.en.clear)).toBeVisible();
  fireEvent.keyDown(tap, { key: 'Home' });
  fireEvent.keyDown(tap, { key: 'Enter' });
  expect(screen.getByText(words.en.success)).toBeVisible();
  expect(screen.getByText(words.en.next)).toBeVisible();
  fireEvent.click(screen.getAllByText(student.en.retry + ' ↻')[0]);
  expect(model.current.reading).toBe(2400);
  expect(screen.queryByText(words.en.next)).toBeNull();
  fireEvent.keyDown(tap, { key: 'End' });
  fireEvent.keyDown(tap, { key: 'y' });
  act(() => {
    for (let i = 0; i < 120; i++) advance(model.current, 1 / 60);
    sync();
  });
  click(words.en.save);
  expect(screen.getByText(words.en.late)).toBeVisible();
  expect(screen.getByText(words.en.next)).toBeVisible();
  click(words.en.exit);
  expect(dispose).toHaveBeenCalled();
});

test('click, horizontal movement and Escape adjust the tap independently of the swirl', async () => {
  page();
  click(words.en.enable);
  const tap = await screen.findByRole('slider', { name: 'Tap' });
  await waitFor(() => expect(mount).toHaveBeenCalled());
  const [, model] = mount.mock.calls[0];
  function mouse(type, x, pointerType = 'mouse') {
    const event = new MouseEvent(type, { clientX: x, bubbles: true, button: 0 });
    Object.defineProperties(event, { pointerType: { value: pointerType }, pointerId: { value: 1 } });
    fireEvent(tap, event);
  }
  mouse('pointerdown', 100);
  mouse('pointerup', 100);
  mouse('pointermove', 105);
  expect(model.current.angle).toBe(0);
  mouse('pointermove', 175);
  expect(model.current.angle).toBe(10);
  mouse('pointermove', 134);
  expect(model.current.angle).toBe(2);
  fireEvent.keyDown(tap, { key: 'Escape' });
  mouse('pointermove', 155);
  expect(model.current.angle).toBe(2);
  click(words.en.close);
  expect(model.current.angle).toBe(0);
  mouse('pointerdown', 50, 'touch');
  mouse('pointerup', 50, 'touch');
  expect(model.current.angle).toBe(2);
  mouse('pointerdown', 50, 'touch');
  mouse('pointerup', 50, 'touch');
  expect(model.current.angle).toBe(0);
  fireEvent.change(screen.getByLabelText(/Tap 0°/), { target: { value: '47' } });
  expect(model.current.angle).toBe(4);
});

test('only the edited text is copied on demand', async () => {
  const writeText = jest.fn().mockResolvedValue();
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  page();
  const box = screen.getByRole('textbox', { name: student.en.share });
  expect(box.value.split('\n')).toContain('https://whimsylabs.ai/students/titration/');
  fireEvent.change(box, { target: { value: 'Please try this with our class.' } });
  expect(writeText).not.toHaveBeenCalled();
  click(student.en.copy);
  expect(await screen.findByText(student.en.copied)).toBeVisible();
  expect(writeText).toHaveBeenCalledWith('Please try this with our class.');
});
