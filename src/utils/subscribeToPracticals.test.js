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

test('a stale CRM setting never receives a signup, even when Sheets rejects it', async () => {
  fetch.mockResolvedValueOnce({ ok: true, text: async () => '{"success":false}' });
  await expect(subscribe(crm)).rejects.toThrow();
  expect(fetch.mock.calls.map(([url]) => url)).toEqual(['https://sheet.example/exec']);
});
