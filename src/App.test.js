import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import guides from './i18n/schoolGuides/metadata.json';

// The standalone schema fallback imports Webpack's require.context. The MPA uses build-time schema.
jest.mock('./Components/SchemaMarkup', () => () => null);

afterEach(() => {
  window.history.replaceState({}, '', '/');
  window.localStorage.clear();
  delete window.dataLayer;
});

test.each(['en', 'es', 'fr', 'de', 'jp'])('early bird prices and private quote journey in %s', language => {
  const prefix = language === 'en' ? '' : '/' + language;
  window.history.replaceState({}, '', prefix + '/school-pricing/');
  render(<App language={language} />);
  const content = screen.getByRole('main');
  expect(content).toHaveTextContent(guides['school-pricing'][language].heading);
  const offer = content.querySelector('#early-bird');
  expect(offer).toHaveTextContent('£600');
  const middle = screen.getByText('£1,000').closest('a');
  expect(middle).toHaveTextContent('£10 ');
  expect(middle).toHaveAttribute('href', prefix + '/contact/?from=school-pricing&pupils=100');
  expect(offer).toHaveTextContent('£1,500');
  const estimate = content.querySelector('#plan-enquiry output');
  expect(estimate).toHaveTextContent('£600');
  expect(estimate).toHaveTextContent('£720');
  expect(content.textContent.replace(offer.textContent, '').replace(estimate.textContent, '')).not.toMatch(/[£$€¥]\s*\d|\d\s*(?:£|GBP|ポンド)/i);
  const field = screen.getByRole('spinbutton');
  const form = field.form;
  expect(form.getAttribute('action')).toBe(prefix + '/contact/');
  expect(field.required).toBe(false);
  fireEvent.change(field, { target: { value: '60' } });
  expect(estimate).toHaveTextContent('£1,000');
  expect(estimate).toHaveTextContent('£1,200');
  expect([...new FormData(form)]).toEqual([['from', 'school-pricing'], ['pupils', '60']]);
  fireEvent.submit(form);
  expect(window.dataLayer).toBeUndefined();
  window.localStorage.setItem('cookie_consent', 'granted');
  fireEvent.submit(form);
  expect(window.dataLayer).toEqual([{ event: 'school_quote_start', audience_source: 'school-pricing' }]);
});
