import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// These smoke tests exercise the real route components and static links. The
// decorative DOM enhancements are checked independently from page selection.
jest.mock('./Components/subjectLab', () => ({
  __esModule: true,
  ...jest.requireActual('./Components/subjectLab'),
  default: jest.fn(() => () => {})
}));
// This legacy development component uses Webpack's require.context, which Jest
// does not implement. Static MPA pages should never mount it.
jest.mock('./Components/SchemaMarkup', () => () => null);

afterEach(() => {
  delete window.__INITIAL_ROUTE__;
  window.history.replaceState({}, '', '/');
});

test.each([
  ['biology', 'Virtual Biology Lab for Schools'],
  ['chemistry', 'Virtual Chemistry Lab for Schools'],
  ['physics', 'Virtual Physics Lab for Schools']
])('the /%s/ static route renders its subject page with a direct contact link', (route, heading) => {
  window.history.replaceState({}, '', `/${route}/`);
  window.__INITIAL_ROUTE__ = `/${route}`;
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  expect(container.querySelector('.lab-hero-cta a')).toHaveAttribute('href', '/contact/');
});
