import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import BettPage from './BettPage';
import { sendToCRM } from '../utils/crmWebhook';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('./BubbleContainer', () => ({ children }) => children);
jest.mock('./SplashSection', () => ({ children }) => children);
jest.mock('./AnimatedTitle', () => ({ text }) => text);
jest.mock('./withTranslation', () => Component => Component);
jest.mock('../i18n', () => ({ getLocalizedPath: path => path }));
jest.mock('../utils/crmWebhook', () => ({
  sendToCRM: jest.fn(),
  parseFullName: () => ({ first_name: 'Ada', last_name: 'Lovelace' })
}));

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn();
  sendToCRM.mockReset();
  sendToCRM.mockResolvedValue(true);
});

afterEach(() => { global.fetch = originalFetch; });

function prepareForm() {
  render(<BettPage language="en" t={key => key} />);
  for (const [label, value] of Object.entries({
    'bett.formName *': 'Ada Lovelace',
    'bett.formSchool *': 'Example School',
    'bett.formEmail *': 'ada@example.test',
    'bett.formPhone': '01234567890',
    'bett.formMessage': 'Please arrange a demo.'
  })) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  return screen.getByRole('button', { name: 'bett.formSubmit' }).closest('form');
}

test.each([
  { ok: false, success: true },
  { ok: true, success: false }
])('rejected BETT request %j preserves the draft and does not reach CRM', async ({ ok, success }) => {
  global.fetch.mockResolvedValue({ ok, json: async () => ({ success }) });
  fireEvent.submit(prepareForm());
  expect(await screen.findByText('bett.formError')).toBeInTheDocument();
  expect(sendToCRM).not.toHaveBeenCalled();
  expect(screen.getByLabelText('bett.formMessage')).toHaveValue('Please arrange a demo.');
  expect(screen.getByLabelText('bett.formPhone')).toHaveValue('01234567890');
  expect(screen.getByRole('button', { name: 'bett.formSubmit' })).toBeEnabled();
});

test('pending BETT submissions freeze the draft and only accepted delivery reaches CRM', async () => {
  let resolveSubmission;
  global.fetch.mockImplementation(() => new Promise(resolve => { resolveSubmission = resolve; }));
  const form = prepareForm();
  act(() => {
    fireEvent.submit(form);
    fireEvent.submit(form);
  });
  expect(global.fetch).toHaveBeenCalledTimes(1);
  expect(sendToCRM).not.toHaveBeenCalled();
  for (const field of form.querySelectorAll('input, textarea')) expect(field).toBeDisabled();
  expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toEqual(expect.objectContaining({
    email: 'ada@example.test', phone: '01234567890', message: 'Please arrange a demo.'
  }));

  await act(async () => resolveSubmission({ ok: true, json: async () => ({ success: true }) }));
  expect(await screen.findByText('bett.formSuccess')).toBeInTheDocument();
  expect(sendToCRM).toHaveBeenCalledTimes(1);
  expect(sendToCRM).toHaveBeenCalledWith(expect.objectContaining({
    email: 'ada@example.test', phone: '01234567890', message: 'Please arrange a demo.'
  }));
  expect(screen.getByLabelText('bett.formPhone')).toHaveValue('');
  expect(screen.getByLabelText('bett.formMessage')).toHaveValue('');
});
