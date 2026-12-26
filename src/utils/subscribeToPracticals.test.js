jest.mock('../config.js', () => ({ config: { formScriptUrl: 'https://sheet.example/exec' } }), { virtual: true });

const configuredUrl = process.env.REACT_APP_CRM_WEBHOOK_URL;
const originalFetch = global.fetch;
const crm = 'https://crm.example/api/webhooks/form';
const email = 'teacher@example.org';
const consent = 'Send me the next practical';

function subscribe(url) {
  if (url) process.env.REACT_APP_CRM_WEBHOOK_URL = url;
  else delete process.env.REACT_APP_CRM_WEBHOOK_URL;
  jest.resetModules();
  return require('./subscribeToPracticals').subscribeToPracticals(email, 'en', consent);
}

beforeEach(() => { global.fetch = jest.fn(); });
afterEach(() => {
  global.fetch = originalFetch;
  if (configuredUrl === undefined) delete process.env.REACT_APP_CRM_WEBHOOK_URL;
  else process.env.REACT_APP_CRM_WEBHOOK_URL = configuredUrl;
});

test('a confirmed CRM contact is tagged through the newsletter route with explicit consent', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => ({ success: true, contact_id: 'contact-1' }) });
  await expect(subscribe(crm)).resolves.toBe('subscribed');
  expect(fetch).toHaveBeenCalledTimes(1);
  const [url, request] = fetch.mock.calls[0];
  expect(url).toBe(crm);
  expect(JSON.parse(request.body)).toMatchObject({
    form_type: 'newsletter', email, consent, language: 'en', action: 'subscribe',
    mailing_list: 'school-practicals', consent_at: expect.any(String),
  });
});

test('the contact sheet receives readable opt-in evidence with no CRM configured', async () => {
  fetch.mockResolvedValue({ ok: true, text: async () => '{"result":"success","row":6}' });
  await expect(subscribe()).resolves.toBe('received');
  expect(fetch).toHaveBeenCalledTimes(1);
  const [url, { body }] = fetch.mock.calls[0];
  expect(url).toBe('https://sheet.example/exec');
  expect(body.get('formType')).toBe('general');
  expect(body.get('email')).toBe(email);
  expect(body.get('message')).toContain('[school-practicals] SUBSCRIBE');
  expect(body.get('message')).toContain(consent);
});

test('a missing CRM receipt falls back to the contact sheet', async () => {
  fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ success: false }) });
  fetch.mockResolvedValueOnce({ ok: true, text: async () => 'Success' });
  await expect(subscribe(crm)).resolves.toBe('received');
  expect(fetch.mock.calls.map(([url]) => url)).toEqual([crm, 'https://sheet.example/exec']);
});

test.each(['<html>Sign in</html>', '{"result":"error"}', '{}'])(
  'unconfirmed sheet response %s leaves the signup available to retry', async body => {
    fetch.mockResolvedValue({ ok: true, text: async () => body });
    await expect(subscribe()).rejects.toThrow();
  }
);
