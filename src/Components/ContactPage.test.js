import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import ContactPage from './ContactPage';
import { sendToCRM } from '../utils/crmWebhook';

const mockConfig = { formScriptUrl: 'https://example.test/form' };

jest.mock('../config.js', () => ({ config: mockConfig }), { virtual: true });
jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('./PageReader', () => () => null);
jest.mock('../i18n', () => ({ getLocalizedPath: path => path }));
jest.mock('../utils/crmWebhook', () => ({
  sendToCRM: jest.fn(),
  parseFullName: () => ({ first_name: 'Ada', last_name: 'Lovelace' })
}));

const originalFetch = global.fetch;
const originalFormUrl = process.env.REACT_APP_FORM_SCRIPT_URL;
let consoleError;

beforeEach(() => {
  global.fetch = jest.fn();
  mockConfig.formScriptUrl = 'https://example.test/form';
  delete process.env.REACT_APP_FORM_SCRIPT_URL;
  sendToCRM.mockReset();
  sendToCRM.mockResolvedValue(true);
  consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  global.fetch = originalFetch;
  if (originalFormUrl === undefined) delete process.env.REACT_APP_FORM_SCRIPT_URL;
  else process.env.REACT_APP_FORM_SCRIPT_URL = originalFormUrl;
  consoleError.mockRestore();
});

async function prepareForm() {
  await act(async () => {
    render(<HelmetProvider><ContactPage language="en" /></HelmetProvider>);
  });
  fireEvent.change(screen.getByLabelText(/^Name/), { target: { value: 'Ada Lovelace' } });
  fireEvent.change(screen.getByLabelText(/^Email \*/), { target: { value: 'ada@example.test' } });
  fireEvent.change(screen.getByLabelText(/^School\/Organization/), { target: { value: 'Example School' } });
  fireEvent.change(screen.getByLabelText(/^Message/), { target: { value: 'Please arrange a chemistry demo.' } });
  return screen.getByRole('button', { name: 'Request Trial' }).closest('form');
}

function successfulResponse(result = { result: 'success' }) {
  return {
    ok: true,
    status: 200,
    headers: { get: () => 'application/json' },
    text: jest.fn().mockResolvedValue(JSON.stringify(result))
  };
}

async function expectRetainedDraft() {
  expect(await screen.findByRole('alert')).toHaveTextContent(/problem submitting your form/i);
  expect(screen.queryByRole('heading', { name: 'Thank You!' })).not.toBeInTheDocument();
  expect(screen.getByLabelText(/^Name/)).toHaveValue('Ada Lovelace');
  expect(screen.getByLabelText(/^Email \*/)).toHaveValue('ada@example.test');
  expect(screen.getByLabelText(/^Message/)).toHaveValue('Please arrange a chemistry demo.');
  expect(screen.getByRole('button', { name: 'Request Trial' })).toBeEnabled();
  expect(sendToCRM).not.toHaveBeenCalled();
}

test.each([400, 500])('HTTP %i retains the draft and does not mirror a rejected request to CRM', async status => {
  global.fetch.mockResolvedValue({ ok: false, status });
  fireEvent.submit(await prepareForm());
  await expectRetainedDraft();
});

test.each([
  { result: 'error' },
  { success: false },
  { result: 'success', success: false },
  { result: 'error', success: true },
  { status: 'error' },
  { error: 'Quota exceeded' }
])('HTTP 200 with %j must not claim the message was delivered', async result => {
  global.fetch.mockResolvedValue(successfulResponse(result));
  fireEvent.submit(await prepareForm());
  await expectRetainedDraft();
});

test('an HTTP 200 HTML sign-in response retains the draft', async () => {
  global.fetch.mockResolvedValue({
    ok: true,
    status: 200,
    headers: { get: () => 'text/html; charset=utf-8' },
    text: jest.fn().mockResolvedValue('<html><body>Sign in to Google</body></html>')
  });
  fireEvent.submit(await prepareForm());
  await expectRetainedDraft();
});

test('network failure allows a retry without duplicating the CRM lead', async () => {
  global.fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    .mockResolvedValueOnce(successfulResponse());
  const form = await prepareForm();
  fireEvent.submit(form);
  await expectRetainedDraft();
  fireEvent.submit(form);
  expect(await screen.findByRole('heading', { name: 'Thank You!' })).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledTimes(2);
  expect(sendToCRM).toHaveBeenCalledTimes(1);
});

test('unavailable configuration sends neither the form nor personal data to CRM', async () => {
  mockConfig.formScriptUrl = '';
  fireEvent.submit(await prepareForm());
  expect(await screen.findByRole('alert')).toHaveTextContent(/please email us directly/i);
  expect(global.fetch).not.toHaveBeenCalled();
  expect(sendToCRM).not.toHaveBeenCalled();
  expect(screen.getByLabelText(/^Message/)).toHaveValue('Please arrange a chemistry demo.');
});

test.each([{ result: 'success' }, { success: true }, { status: 'success' }])('acknowledgement %j clears the accepted draft and mirrors it once', async result => {
  global.fetch.mockResolvedValue(successfulResponse(result));
  fireEvent.submit(await prepareForm());
  expect(await screen.findByRole('heading', { name: 'Thank You!' })).toBeInTheDocument();
  expect(sendToCRM).toHaveBeenCalledTimes(1);
  expect(sendToCRM).toHaveBeenCalledWith(expect.objectContaining({
    form_type: 'trial_request', email: 'ada@example.test', message: 'Please arrange a chemistry demo.'
  }));
  fireEvent.click(screen.getByRole('button', { name: 'Submit Another Message' }));
  expect(screen.getByLabelText(/^Name/)).toHaveValue('');
  expect(screen.getByLabelText(/^Message/)).toHaveValue('');
});

test('a successful plain-text acknowledgement remains compatible with existing Sheets scripts', async () => {
  global.fetch.mockResolvedValue({
    ok: true,
    status: 200,
    headers: { get: () => 'text/plain' },
    text: jest.fn().mockResolvedValue('Success')
  });
  fireEvent.submit(await prepareForm());
  expect(await screen.findByRole('heading', { name: 'Thank You!' })).toBeInTheDocument();
  expect(sendToCRM).toHaveBeenCalledTimes(1);
});

test('repeated submits during a pending request send only once', async () => {
  let resolveSubmission;
  global.fetch.mockImplementation(() => new Promise(resolve => { resolveSubmission = resolve; }));
  const form = await prepareForm();
  act(() => {
    fireEvent.submit(form);
    fireEvent.submit(form);
  });
  expect(global.fetch).toHaveBeenCalledTimes(1);
  expect(sendToCRM).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Sending...' })).toBeDisabled();
  expect(screen.getByLabelText(/^Message/)).toBeDisabled();
  await act(async () => resolveSubmission(successfulResponse()));
  await waitFor(() => expect(sendToCRM).toHaveBeenCalledTimes(1));
});
