import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import SubjectMedia from './SubjectMedia';
import { loadInstrument, mount } from './instrumentScene';
import copy from '../../i18n/subjectLabs/media.json';

jest.mock('./instrumentScene', () => ({ loadInstrument: jest.fn(), mount: jest.fn() }));

const subjects = ['biology', 'chemistry', 'physics'];

test.each(Object.keys(copy))('provides localised captions and lightweight stills in %s', language => {
  for (const subject of subjects) {
    const { container, unmount } = render(<SubjectMedia language={language} subject={subject} />);
    const video = container.querySelector('video');
    expect(video.getAttribute('preload')).toBe('none');
    expect(video.getAttribute('src')).toBe('/labs/subjects/' + subject + '.mp4');
    expect(video.getAttribute('poster')).toBe('/labs/subjects/' + subject + '.webp');
    expect(container.querySelector('figcaption').textContent).toBe(copy[language][subject].caption);
    expect(screen.getByRole('img').getAttribute('alt')).toBe(copy[language][subject].name);
    unmount();
  }
  expect(loadInstrument).not.toHaveBeenCalled();
});

test.each(subjects)('loads only %s on request, rotates, cycles settings and releases the renderer', async subject => {
  mount.mockClear();
  const renderer = { request: jest.fn(), dispose: jest.fn() };
  mount.mockReturnValue(renderer);
  const { unmount } = render(<SubjectMedia language="en" subject={subject} />);
  fireEvent.click(screen.getByText(copy.en.open));
  const action = await screen.findByText(copy.en[subject].action);
  expect(loadInstrument).toHaveBeenCalledWith(subject);
  const state = mount.mock.calls[0][2];
  fireEvent.click(screen.getByLabelText(copy.en.right));
  expect(state.current.rotation).toBe(30);
  fireEvent.click(screen.getByLabelText(copy.en.left));
  expect(state.current.rotation).toBe(0);
  const { settings } = copy.en[subject];
  settings.forEach((value, index) => {
    expect(screen.getByRole('status').textContent).toContain(value);
    expect(state.current.setting).toBe(index);
    fireEvent.click(action);
  });
  expect(state.current.setting).toBe(0);
  expect(renderer.request).toHaveBeenCalledTimes(settings.length + 2);
  unmount();
  expect(renderer.dispose).toHaveBeenCalledTimes(1);
});

test('keeps the image and video when WebGL is unavailable', async () => {
  mount.mockImplementation(() => { throw new Error('WebGL 2 required'); });
  const { container } = render(<SubjectMedia language="en" subject="physics" />);
  fireEvent.click(screen.getByText(copy.en.open));
  await screen.findByText(copy.en.unavailable);
  expect(screen.getByRole('img').tagName).toBe('IMG');
  expect(container.querySelector('video').controls).toBe(true);
});

test('retries a failed download and remounts a lost context without losing keyboard focus', async () => {
  const renderer = { request: jest.fn(), dispose: jest.fn() };
  loadInstrument.mockRejectedValueOnce(new Error('Offline')).mockResolvedValue(() => {});
  mount.mockReturnValue(renderer);
  const { container } = render(<SubjectMedia language="en" subject="physics" />);
  const action = screen.getByText(copy.en.open);
  action.focus();
  fireEvent.click(action);
  await screen.findByText(copy.en.unavailable);
  expect(document.activeElement).toBe(action);
  fireEvent.click(action);
  const left = await screen.findByLabelText(copy.en.left);
  const first = container.querySelector('canvas');
  left.focus();
  act(() => mount.mock.calls.at(-1)[3]());
  expect(renderer.dispose).toHaveBeenCalledTimes(1);
  expect(screen.getByText(copy.en.unavailable)).toBeTruthy();
  expect(document.activeElement).toBe(action);
  fireEvent.click(action);
  await screen.findByLabelText(copy.en.left);
  expect(container.querySelector('canvas')).not.toBe(first);
  expect(screen.queryByText(copy.en.unavailable)).toBeNull();
});
