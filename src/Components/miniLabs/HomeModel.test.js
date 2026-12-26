import React from 'react';
import { render, waitFor } from '@testing-library/react';
import HomeModel, { canShowModels } from './HomeModel';
import { attach } from './homeScene';

jest.mock('./homeScene', () => ({ attach: jest.fn() }));
const human = { userAgent: 'Mozilla/5.0 Safari/537.36' };

test.each(['Googlebot/2.1', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Bytespider',
  'facebookexternalhit', 'Lighthouse', 'HeadlessChrome', 'bingbot', 'Perplexity-User', 'GoogleOther', ''])
  ('keeps the illustration for %s', userAgent => {
    expect(canShowModels({ userAgent }, false)).toBe(false);
  });

test('honours data and motion preferences', () => {
  expect(canShowModels(human, false)).toBe(true);
  expect(canShowModels(human, true)).toBe(false);
  expect(canShowModels({ ...human, webdriver: true }, false)).toBe(false);
  expect(canShowModels({ ...human, connection: { saveData: true } }, false)).toBe(false);
});

test('imports on intersection only, pauses offscreen and disposes on unmount', async () => {
  const before = window.IntersectionObserver;
  let visit;
  window.IntersectionObserver = class {
    constructor(callback) { visit = value => callback([{ isIntersecting: value }]); }
    observe() {}
    disconnect() {}
  };
  const model = { show: jest.fn(), hide: jest.fn(), dispose: jest.fn() };
  attach.mockReturnValue(model);
  try {
    const { unmount } = render(<HomeModel kind="microscope">Static</HomeModel>);
    visit(false);
    expect(attach).not.toHaveBeenCalled();
    visit(true);
    await waitFor(() => expect(model.show).toHaveBeenCalledTimes(1));
    visit(false);
    expect(model.hide).toHaveBeenCalledTimes(1);
    visit(true);
    expect(attach).toHaveBeenCalledTimes(1);
    unmount();
    expect(model.dispose).toHaveBeenCalledTimes(1);
  } finally {
    window.IntersectionObserver = before;
  }
});
