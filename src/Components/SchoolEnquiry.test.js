import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import { HelmetProvider } from 'react-helmet-async';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ContactPage from './ContactPage';
import IndustrialEnquiry from './IndustrialEnquiry';
import CampaignEnquiryForm from './CampaignEnquiryForm';
import schoolEnquiries from '../i18n/schoolEnquiries.json';
import { trackAudienceEvent } from '../utils/audienceEvents';
import { localisedEnquiryPath } from '../utils/schoolReferral';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('./PageReader', () => () => null);
jest.mock('../i18n/translations', () => ({ useTranslation: () => ({ t: key => key }) }));
jest.mock('../i18n', () => ({ getLocalizedPath: path => path }));
jest.mock('../utils/audienceEvents', () => ({ trackAudienceEvent: jest.fn() }));
jest.mock('../config.js', () => ({ config: { formScriptUrl: 'https://sheet.example/exec' } }), { virtual: true });

const originalFetch = global.fetch;
const originalWebhook = process.env.REACT_APP_CRM_WEBHOOK_URL;
const crm = 'https://crm.example/form';
const contact = language => <HelmetProvider><ContactPage language={language} /></HelmetProvider>;
const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

beforeEach(() => {
  global.fetch = jest.fn();
  process.env.REACT_APP_CRM_WEBHOOK_URL = crm;
  window.history.replaceState({}, '', '/contact/');
});

afterEach(() => {
  global.fetch = originalFetch;
  if (originalWebhook === undefined) delete process.env.REACT_APP_CRM_WEBHOOK_URL;
  else process.env.REACT_APP_CRM_WEBHOOK_URL = originalWebhook;
  jest.clearAllMocks();
});

test.each([
  ['/es/contact/', '?from=school-pricing&pupils=67&email=private', '/es/contact/?from=school-pricing&pupils=67'],
  ['/contact/', '?from=school-pricing&pupils=-1', '/contact/?from=school-pricing'],
  ['/jp/school-trial/', '?from=students&pupils=10', '/jp/school-trial/?from=students'],
  ['/de/school-trial/', '?from=school-pricing', '/de/school-trial/'],
  ['/fr/contact/', '?from=unknown&email=private', '/fr/contact/'],
  ['/fr/faq/', '?from=school-pricing&pupils=67', '/fr/faq/'],
  ['/de/contact/', '?from=primary-school-science&pupils=210&email=private', '/de/contact/?from=primary-school-science&pupils=210'],
  ['/jp/contact/', '?from=university-virtual-labs&pupils=0', '/jp/contact/?from=university-virtual-labs'],
])('switching language keeps only valid school context for %s', (path, search, expected) => {
  expect(localisedEnquiryPath(path, search)).toBe(expected);
});

test.each([['contact', contact()], ['industry', <IndustrialEnquiry />]])(
  '%s has an email fallback and no usable native GET form before hydration', (_, component) => {
    const view = renderToStaticMarkup(component);
    expect(view).toContain('mailto:inquiries@whimsylabs.ai');
    expect(view).toMatch(/<form[^>]*method="post"/);
    expect(view).toMatch(/<(div class="contact-form-container"|form)[^>]*hidden=""/);
    expect(view).toMatch(/<button[^>]*type="submit"[^>]*disabled=""/);
  }
);

test('campaigns offer only email before React and retain their own submit handler afterwards', () => {
  const onSubmit = jest.fn(event => event.preventDefault());
  const campaign = (
    <CampaignEnquiryForm className="bett-contact-form" onSubmit={onSubmit}>
      <input name="email" type="email" />
      <button type="submit">Test submission</button>
    </CampaignEnquiryForm>
  );
  const view = renderToStaticMarkup(campaign);
  expect(view).toContain('mailto:inquiries@whimsylabs.ai');
  expect(view).not.toContain('<form');
  expect(view).not.toContain('<input');
  render(campaign);
  fireEvent.click(screen.getByRole('button', { name: 'Test submission' }));
  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(onSubmit.mock.calls[0][0].target).toHaveAttribute('method', 'post');
  expect(onSubmit.mock.calls[0][0].target).toHaveClass('bett-contact-form');
});

test('a quote keeps the edited pupil count in the sheet without leaking the referral URL', async () => {
  window.history.replaceState({}, '', '/contact/?from=school-pricing&pupils=80&private=hidden#secret');
  fetch.mockResolvedValueOnce({ ok: true, text: async () => '{"result":"success","row":3}' });
  render(contact());
  expect(screen.getByRole('heading', { name: 'Request a school quote' })).toBeVisible();
  expect(screen.queryByText('General Inquiries')).not.toBeInTheDocument();
  expect(screen.getByRole('spinbutton')).toHaveValue(80);
  type(/Name \*/, 'Sample Teacher');
  type(/Email \*/, 'teacher@example.org');
  type(/School or organisation/, 'Sample School');
  type(/Number of pupils/, '95');
  type(/Message \*/, 'Biology for next term');
  fireEvent.click(screen.getByRole('button', { name: 'Request a quote' }));
  expect(await screen.findByRole('status')).toHaveTextContent('Thank you');
  expect(fetch.mock.calls.map(([url]) => url)).toEqual(['https://sheet.example/exec']);
  const [[, sheet]] = fetch.mock.calls;
  expect(sheet.referrerPolicy).toBe('no-referrer');
  const message = 'School quote request\nPupils: 95\nBiology for next term';
  expect(Object.fromEntries(sheet.body)).toMatchObject({
    formType: 'general', source: 'school-pricing', studentCount: '95', enquiry: 'school_quote', message
  });
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(trackAudienceEvent).toHaveBeenCalledWith('school_quote_request', 'school-pricing');
});

test.each([
  ['primary-school-science', 'primary', /Number of pupils/, 'Primary school quote request\nPupils: 240\nYears 3 to 6'],
  ['university-virtual-labs', 'university', /Number of students/, 'University quote request\nStudents: 240\nYears 3 to 6']
])('a quote from %s names its audience in the form and the sheet', async (source, stage, count, message) => {
  window.history.replaceState({}, '', '/contact/?from=' + source + '&pupils=210&private=hidden');
  fetch.mockResolvedValueOnce({ ok: true, text: async () => '{"result":"success","row":4}' });
  render(contact());
  expect(screen.getByRole('heading', { name: schoolEnquiries.en[stage].title })).toBeVisible();
  expect(screen.getByText(schoolEnquiries.en[stage].intro)).toBeVisible();
  // Secondary prices and credits do not apply to a quoted audience.
  expect(screen.queryByText(/schoolPlans|credit/i)).not.toBeInTheDocument();
  expect(screen.queryByText('General Inquiries')).not.toBeInTheDocument();
  expect(screen.getByRole('spinbutton')).toHaveValue(210);
  type(/Name \*/, 'Sample Teacher');
  type(/Email \*/, 'teacher@example.org');
  type(/School or organisation/, 'Sample School');
  type(count, '240');
  type(/Message \*/, 'Years 3 to 6');
  fireEvent.click(screen.getByRole('button', { name: 'Request a quote' }));
  expect(await screen.findByRole('status')).toHaveTextContent('Thank you');
  expect(Object.fromEntries(fetch.mock.calls[0][1].body)).toMatchObject({
    formType: 'general', source, studentCount: '240', message
  });
  expect(trackAudienceEvent).toHaveBeenCalledWith('school_quote_request', source);
});

test.each(Object.keys(schoolEnquiries))('an audience quote has its own heading in %s', language => {
  for (const [source, stage] of [['primary-school-science', 'primary'], ['university-virtual-labs', 'university']]) {
    window.history.replaceState({}, '', '/contact/?from=' + source);
    const { unmount } = render(contact(language));
    expect(screen.getByRole('heading', { name: schoolEnquiries[language][stage].title })).toBeVisible();
    expect(screen.getByRole('spinbutton')).toBeVisible();
    unmount();
  }
});

test.each(Object.keys(schoolEnquiries))('a student referral opens the %s trial directly', language => {
  window.history.replaceState({}, '', '/contact/?from=students');
  render(contact(language));
  expect(screen.getByRole('heading', { name: schoolEnquiries[language].trialTitle })).toBeVisible();
  expect(screen.getByRole('spinbutton')).toBeVisible();
  expect(screen.getByRole('combobox')).toBeVisible();
});

test('a referred classroom trial carries the approved source into the sheet and analytics', async () => {
  window.history.replaceState({}, '', '/contact/?from=students');
  fetch.mockResolvedValueOnce({ ok: true, text: async () => 'Success' });
  render(contact());
  type(/Name \*/, 'Sample Teacher');
  type(/Email \*/, 'teacher@example.org');
  type(/School or organisation/, 'Sample School');
  type(/Number of pupils/, '32');
  type(/Message \*/, 'Year 10 on Chromebooks');
  fireEvent.click(screen.getByRole('button', { name: 'Request Trial' }));
  expect(await screen.findByRole('status')).toHaveTextContent('Thank you');
  expect(Object.fromEntries(fetch.mock.calls[0][1].body)).toMatchObject({
    formType: 'trial', source: 'students', studentCount: '32'
  });
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(trackAudienceEvent).toHaveBeenCalledWith('school_trial_request', 'students');
});

test('a rejected pilot never shows a success message or records a conversion', async () => {
  fetch.mockResolvedValueOnce({ ok: true, text: async () => '{"success":false}' });
  render(<IndustrialEnquiry />);
  type('Your name', 'Sample Trainer');
  type('Work email', 'trainer@example.org');
  type('Organisation', 'Sample Organisation');
  type(/practise\?/, 'Materials handling');
  fireEvent.click(screen.getByRole('button', { name: 'Send pilot enquiry' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('confirm delivery');
  expect(screen.getByRole('button', { name: 'Send pilot enquiry' })).toBeEnabled();
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(trackAudienceEvent).not.toHaveBeenCalled();
});

test('a regular contact can switch to general enquiries and retry after an invalid receipt', async () => {
  fetch.mockResolvedValueOnce({ ok: true, text: async () => '<html>Sign in</html>' });
  render(contact());
  type(/Number of pupils/, '95');
  fireEvent.click(screen.getByRole('button', { name: 'General Inquiries' }));
  expect(screen.queryByRole('spinbutton')).not.toBeInTheDocument();
  type(/Name \*/, 'Sample Teacher');
  type(/Email \*/, 'teacher@example.org');
  type(/School or organisation/, 'Sample School');
  type(/Message \*/, 'General question');
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Please try again');
  expect(screen.getByRole('button', { name: 'Send Message' })).toBeEnabled();
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(fetch.mock.calls[0][1].body.has('studentCount')).toBe(false);
  expect(trackAudienceEvent).not.toHaveBeenCalled();
});
