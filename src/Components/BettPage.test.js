import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import BettPage from './BettPage';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('./BubbleContainer', () => ({ children }) => children);
jest.mock('./AnimatedTitle', () => ({ text }) => text);
jest.mock('./withTranslation', () => Component => Component);
jest.mock('../i18n', () => ({ getLocalizedPath: path => path }));
jest.mock('../config.js', () => ({ config: { formScriptUrl: 'https://sheet.example/exec' } }), { virtual: true });

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn();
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
  { ok: true, success: false },
  { ok: true, success: "false" }
])('rejected BETT request %j preserves the draft without forwarding', async ({ ok, success }) => {
  global.fetch.mockResolvedValue({ ok, text: async () => JSON.stringify({ success }) });
  fireEvent.submit(prepareForm());
  expect(await screen.findByRole('alert')).toHaveTextContent(
    success === false ? 'bett.formError' : 'bett.formUnconfirmed'
  );
  expect(screen.getByLabelText('bett.formMessage')).toHaveValue('Please arrange a demo.');
  expect(screen.getByLabelText('bett.formPhone')).toHaveValue('01234567890');
  expect(screen.getByRole('button', { name: 'bett.formSubmit' })).toBeEnabled();
});

test('pending BETT submissions freeze the draft and only accepted delivery clears it', async () => {
  let resolveSubmission;
  global.fetch.mockImplementation(() => new Promise(resolve => { resolveSubmission = resolve; }));
  const form = prepareForm();
  await act(async () => {
    fireEvent.submit(form);
    fireEvent.submit(form);
  });
  expect(global.fetch).toHaveBeenCalledTimes(1);
  for (const field of form.querySelectorAll('input, textarea')) expect(field).toHaveAttribute('readonly');
  expect(Object.fromEntries(global.fetch.mock.calls[0][1].body)).toEqual(expect.objectContaining({
    email: 'ada@example.test', phone: '01234567890', message: expect.stringContaining('Please arrange a demo.'), formType: 'general', source: 'bett_page'
  }));

  await act(async () => resolveSubmission({ ok: true, text: async () => 'Success' }));
  expect(await screen.findByRole('status')).toBeInTheDocument();
  expect(fetch.mock.calls.map(([url]) => url)).toEqual(['https://sheet.example/exec']);
  expect(screen.getByLabelText('bett.formPhone')).toHaveValue('');
  expect(screen.getByLabelText('bett.formMessage')).toHaveValue('');
});

test('a timeout unlocks the form, announces the failure and preserves the request', async () => {
  jest.useFakeTimers();
  try {
    global.fetch.mockImplementation((url, { signal }) => new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(new Error('timeout')));
    }));
    const form = prepareForm();
    const phone = screen.getByLabelText('bett.formPhone');
    phone.focus();
    await act(async () => { fireEvent.submit(form); });
    expect(phone).toHaveFocus();
    await act(async () => { jest.advanceTimersByTime(15000); });
    expect(screen.getByRole('alert')).toHaveTextContent('bett.formUnconfirmed');
    expect(phone).toHaveFocus();
    expect(phone).not.toHaveAttribute('readonly');
    expect(screen.getByLabelText('bett.formPhone')).toHaveValue('01234567890');
    expect(form.querySelector('button')).toHaveAttribute('aria-disabled', 'false');
    expect(document.querySelectorAll('a[href="#contact"]')).toHaveLength(2);
    expect(document.getElementById('booking')).toContainElement(form);
  } finally {
    jest.useRealTimers();
  }
});
