import { render, screen, fireEvent, within } from '@testing-library/react';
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
  const middle = within(offer).getByText('£1,000').closest('a');
  expect(middle).toHaveTextContent('£10 ');
  expect(middle).toHaveAttribute('href', prefix + '/contact/?from=school-pricing&pupils=100');
  expect(offer).toHaveTextContent('£1,500');
  const estimate = content.querySelector('#plan-enquiry output');
  expect(estimate).toHaveTextContent('£750');
  expect(estimate).toHaveTextContent('£450');
  const comparison = content.querySelector('#annual-options');
  expect(comparison).toHaveTextContent('£8,000');
  expect(comparison).toHaveTextContent('£5,500');
  expect(content.textContent.replace(comparison.textContent, '').replace(offer.textContent, '').replace(estimate.textContent, '').replace(content.querySelector('.plan-chart').textContent, '')).not.toMatch(/[£$€¥]\s*\d|\d\s*(?:£|GBP|ポンド)/i);
  const field = screen.getByRole('spinbutton');
  const form = field.form;
  expect(form.getAttribute('action')).toBe(prefix + '/contact/');
  expect(field.required).toBe(false);
  fireEvent.change(screen.getByRole('slider'), { target: { value: '100' } });
  expect(field).toHaveValue(100);
  expect(estimate).toHaveTextContent('£1,250');
  expect(estimate).toHaveTextContent('−£500');
  expect(estimate).toHaveTextContent('£750');
  fireEvent.click(within(form).getByRole('button', { name: 'Complete' }));
  expect(estimate).toHaveTextContent('£1,750');
  expect(estimate).toHaveTextContent('−£500');
  expect(estimate).toHaveTextContent('£1,250');
  fireEvent.change(field, {target: {value: '1000'}});
  expect(estimate).toHaveTextContent('£8,000');
  expect(estimate).not.toHaveTextContent('−');
  expect(new FormData(form).get('plan')).toBe('Complete');
  fireEvent.change(field, {target: {value: '100'}});
  fireEvent.click(content.querySelector('.price-period button'));
  expect(estimate).toHaveTextContent('£1,000');
  expect(estimate).toHaveTextContent('£1,200');
  fireEvent.change(field, { target: { value: '60' } });
  expect(estimate).toHaveTextContent('£771');
  expect(estimate).toHaveTextContent('£925.20');
  expect([...new FormData(form)]).toEqual([['from', 'school-pricing'], ['pupils', '60'], ['plan', 'Early bird']]);
  fireEvent.submit(form);
  expect(window.dataLayer).toBeUndefined();
  window.localStorage.setItem('cookie_consent', 'granted');
  fireEvent.submit(form);
  expect(window.dataLayer).toEqual([{ event: 'school_quote_start', audience_source: 'school-pricing' }]);
});
