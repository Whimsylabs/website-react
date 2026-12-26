import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { CircuitsChallengePage } from '../StudentsPage';
import { mount } from './circuitScene';
import { studioWords } from '../../i18n/studioWords';
import copy from '../../i18n/students.json';
import words from '../../i18n/circuitsStudio.json';
import { trackAudienceEvent } from '../../utils/audienceEvents';

jest.mock('../Header', () => () => null);
jest.mock('../Footer', () => () => null);
jest.mock('../../utils/audienceEvents', () => ({ trackAudienceEvent: jest.fn() }));
jest.mock('../../i18n', () => ({ getLocalizedPath: (path, language) => language === 'en' ? path : '/' + language + path }));
jest.mock('./circuitScene', () => ({ mount: jest.fn() }));

const page = (language = 'en') => render(<HelmetProvider><CircuitsChallengePage language={language} /></HelmetProvider>);
const w = studioWords('circuits', 'en');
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

test.each(Object.keys(copy))('the %s circuits page distinguishes the browser task and the school product', language => {
  const { container } = page(language);
  const local = studioWords('circuits', language);
  expect(Object.keys(words[language])).toEqual(Object.keys(words.en));
  expect(local.ports).toHaveLength(8);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(local.headline);
  expect(screen.getByText(local.lead, { normalizer: text => text })).toBeVisible();
  expect(screen.getByText(copy[language].challenges.circuits.task)).toBeVisible();
  expect(screen.getByRole('textbox').value).toContain('/students/circuits/');
  expect(screen.getByRole('link', { name: local.guidance[3] }).getAttribute('href')).toContain('practical-skills-assessment/');
  expect(container.querySelector('video,canvas,.wire-lab')).toBeNull();
  fireEvent.click(container.querySelector('.wl-movie'));
  expect(container.querySelector('video')).toHaveAttribute('src', '/labs/titration/tour.mp4');
  expect(screen.getByText(local.film)).toBeVisible();
  expect(mount).not.toHaveBeenCalled();
});

test('connects and removes terminal pairs, checks real wiring and awards the circuits sticker once', async () => {
  const { container } = page();
  click(w.enable);
  await screen.findByText(w.start);
  const pin = i => container.querySelector('[data-pin="' + i + '"]');
  const link = (a, b) => { fireEvent.click(pin(a)); fireEvent.click(pin(b)); };
  click(w.series);
  expect(container.querySelectorAll('.wire-hint')).toHaveLength(3);
  expect(screen.getByText('A2 ↔ B1')).toBeVisible();
  expect(container.querySelectorAll('.wire-cut')).toHaveLength(0);
  fireEvent.click(pin(0));
  fireEvent.keyDown(pin(0), { key: 'Escape' });
  expect(pin(0)).toHaveAttribute('aria-pressed', 'false');
  link(0, 2);
  link(3, 4);
  expect(screen.queryByText('A2 ↔ B1')).toBeNull();
  link(5, 1);
  expect(screen.getByText(w.connected + ' ' + w.other)).toBeVisible();
  expect(container.querySelector('.wire-A b')).toHaveTextContent('1.5 V');
  expect(container.querySelectorAll('.wire-hint')).toHaveLength(0);
  click(w.disconnect);
  expect(screen.getByText(w.dark)).toBeVisible();
  click(w.reconnect);
  link(4, 3);
  link(0, 4);
  link(1, 3);
  expect(screen.getByText(copy.en.unlocked)).toBeVisible();
  expect(container.querySelector('.student-earned img')).toHaveAttribute('src', '/images/cat_vr.png');
  expect(container.querySelector('.wire-B b')).toHaveTextContent('3 V');
  click(w.disconnect);
  expect(screen.getByText(w.lit)).toBeVisible();
  fireEvent.keyDown(screen.getAllByRole('slider')[0], { key: 'End' });
  expect(container.querySelector('.wire-B b')).toHaveTextContent('6 V');
  fireEvent.change(container.querySelector('input[type="range"]'), { target: { value: '2.5' } });
  expect(container.querySelector('.wire-B b')).toHaveTextContent('2.5 V');
  click(w.reconnect);
  expect(trackAudienceEvent).toHaveBeenCalledTimes(1);
  expect(trackAudienceEvent).toHaveBeenCalledWith('student_challenge_complete', 'circuits');
  click(copy.en.retry);
  expect(screen.getByText(w.start)).toBeVisible();
  expect(container.querySelectorAll('.wire-cut')).toHaveLength(0);
  click(w.exit);
  expect(dispose).toHaveBeenCalledTimes(1);
});

test('undo and the switch recover from a short and an open loop', async () => {
  const { container } = page();
  click(w.enable);
  await screen.findByText(w.start);
  const link = (a, b) => [a, b].forEach(i => fireEvent.click(container.querySelector('[data-pin="' + i + '"]')));
  link(0, 1);
  expect(screen.getByText(w.short)).toBeVisible();
  click(/Undo/);
  link(0, 6);
  link(7, 2);
  link(3, 1);
  expect(screen.getByText(w.closeSwitch)).toBeVisible();
  click(w.toggle);
  expect(screen.getByText(w.onlyA)).toBeVisible();
  fireEvent.click(container.querySelector('.wire-cut'));
  expect(screen.getByText(w.open)).toBeVisible();
  click(w.clearWires);
  expect(screen.getByText(w.start)).toBeVisible();
  click(/Undo/);
  expect(container.querySelectorAll('.wire-cut')).toHaveLength(2);
  click(/Undo/);
  expect(screen.getByText(w.onlyA)).toBeVisible();
  expect(trackAudienceEvent).not.toHaveBeenCalled();
});

test('a drag followed by taps works even if the browser suppresses a click', async () => {
  const { container } = page();
  click(w.enable);
  await screen.findByText(w.start);
  const pin = i => container.querySelector('[data-pin="' + i + '"]');
  container.querySelector('.wire-bench').getBoundingClientRect = () => ({ left: 0, top: 0, width: 960, height: 720 });
  function send(i, type, x, y) {
    const event = new MouseEvent(type, { bubbles: true, clientX: x, clientY: y });
    Object.assign(event, { isPrimary: true, pointerId: 7 });
    pin(i).setPointerCapture = jest.fn();
    fireEvent(pin(i), event);
  }
  send(0, 'pointerdown', 409, 307);
  send(0, 'pointermove', 91, 530);
  expect(pin(2)).toHaveClass('wire-snap');
  send(0, 'pointerup', 91, 530);
  send(3, 'pointerdown', 342, 530);
  send(3, 'pointerup', 342, 530);
  send(4, 'pointerdown', 618, 530);
  send(4, 'pointerup', 618, 530);
  fireEvent.click(pin(4), { detail: 1 });
  expect(container.querySelectorAll('.wire-cut')).toHaveLength(2);
  expect(pin(4)).toHaveAttribute('aria-pressed', 'false');
  send(5, 'pointerdown', 870, 530);
  send(5, 'pointercancel', 515, 307);
  expect(container.querySelectorAll('.wire-cut')).toHaveLength(2);
});

test('a WebGL failure leaves the printable exercise and gallery available', async () => {
  mount.mockImplementationOnce(() => { throw new Error('No WebGL'); });
  page();
  click(w.enable);
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(w.error));
  expect(screen.getByText(copy.en.challenges.circuits.task)).toBeVisible();
  expect(screen.getByRole('button', { name: w.enable })).toBeEnabled();
});
