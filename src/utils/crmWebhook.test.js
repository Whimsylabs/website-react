const originalFetch = global.fetch;
const originalUrl = process.env.REACT_APP_CRM_WEBHOOK_URL;
let consoleWarn;
let consoleLog;

beforeEach(() => {
  jest.resetModules();
  jest.useFakeTimers();
  global.fetch = jest.fn();
  consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  consoleLog = jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.useRealTimers();
  global.fetch = originalFetch;
  if (originalUrl === undefined) delete process.env.REACT_APP_CRM_WEBHOOK_URL;
  else process.env.REACT_APP_CRM_WEBHOOK_URL = originalUrl;
  consoleWarn.mockRestore();
  consoleLog.mockRestore();
});

const submission = { form_type: 'contact', email: 'ada@example.test', message: 'A demo, please.' };

test('missing CRM configuration does not send visitor data to localhost', async () => {
  delete process.env.REACT_APP_CRM_WEBHOOK_URL;
  const { sendToCRM } = require('./crmWebhook');
  expect(await sendToCRM(submission)).toBe(false);
  expect(global.fetch).not.toHaveBeenCalled();
  expect(jest.getTimerCount()).toBe(0);
});

test('a configured endpoint receives the request and its timer is cleared', async () => {
  process.env.REACT_APP_CRM_WEBHOOK_URL = 'https://example.test/crm';
  global.fetch.mockResolvedValue({ ok: true });
  const { sendToCRM } = require('./crmWebhook');
  expect(await sendToCRM(submission)).toBe(true);
  expect(global.fetch).toHaveBeenCalledWith('https://example.test/crm', expect.objectContaining({
    method: 'POST', body: expect.stringContaining('ada@example.test')
  }));
  expect(jest.getTimerCount()).toBe(0);
});

test('a network rejection is nonfatal and clears its timer', async () => {
  process.env.REACT_APP_CRM_WEBHOOK_URL = 'https://example.test/crm';
  global.fetch.mockRejectedValue(new TypeError('Failed to fetch'));
  const { sendToCRM } = require('./crmWebhook');
  expect(await sendToCRM(submission)).toBe(false);
  expect(jest.getTimerCount()).toBe(0);
});

test('the optional CRM request aborts after its deadline', async () => {
  process.env.REACT_APP_CRM_WEBHOOK_URL = 'https://example.test/crm';
  global.fetch.mockImplementation((url, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener('abort', () => reject(Object.assign(new Error('Timed out'), { name: 'AbortError' })));
  }));
  const { sendToCRM } = require('./crmWebhook');
  const pending = sendToCRM(submission);
  jest.advanceTimersByTime(5000);
  expect(await pending).toBe(false);
  expect(global.fetch.mock.calls[0][1].signal.aborted).toBe(true);
  expect(jest.getTimerCount()).toBe(0);
});
