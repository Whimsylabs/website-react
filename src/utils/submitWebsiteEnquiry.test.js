import { submitWebsiteEnquiry } from './submitWebsiteEnquiry';
import { schoolEnquiry } from './schoolReferral';

jest.mock('../config.js', () => ({ config: { formScriptUrl: 'https://sheet.example/exec' } }), { virtual: true });

const originalFetch = global.fetch;
const originalWebhook = process.env.REACT_APP_CRM_WEBHOOK_URL;
const fields = { name: 'Sample Teacher', email: 'teacher@example.org', school: 'Sample', message: 'Trial' };
const enquiry = () => submitWebsiteEnquiry(fields, { formType: 'trial', crmType: 'trial_request' });
const crm = 'https://crm.example/form';

beforeEach(() => {
  global.fetch = jest.fn();
  process.env.REACT_APP_CRM_WEBHOOK_URL = crm;
});

afterEach(() => {
  global.fetch = originalFetch;
  if (originalWebhook === undefined) delete process.env.REACT_APP_CRM_WEBHOOK_URL;
  else process.env.REACT_APP_CRM_WEBHOOK_URL = originalWebhook;
});

test.each(['Success', 'ok', '{"success":true}', '{"result":"success","row":5}', '{"status":"ok"}'])(
  'only sends to the CRM after a sheet receipt (%s)', async body => {
    fetch.mockResolvedValueOnce({ ok: true, text: async () => body }).mockResolvedValueOnce({ ok: true });
    await enquiry();
    expect(fetch.mock.calls.map(([url]) => url)).toEqual(['https://sheet.example/exec', crm]);
  }
);

test.each(['', '<html>Sign in</html>', '{}', '{"success":false,"result":"success"}',
  '{"success":true,"status":"error"}', '{"result":"success","error":"failed"}'])(
  'does not confirm or send to the CRM on a rejected sheet receipt (%s)', async body => {
    fetch.mockResolvedValueOnce({ ok: true, text: async () => body });
    await expect(enquiry()).rejects.toThrow('Missing enquiry receipt');
    expect(fetch).toHaveBeenCalledTimes(1);
  }
);

test('an HTTP error is never a successful receipt', async () => {
  fetch.mockResolvedValueOnce({ ok: false, text: async () => 'Success' });
  await expect(enquiry()).rejects.toThrow();
  expect(fetch).toHaveBeenCalledTimes(1);
});

test.each(['', 'http://localhost:8001/form', 'http://crm.example/form'])(
  'missing or insecure CRM destination (%s) leaves enquiries on the sheet only', async url => {
    process.env.REACT_APP_CRM_WEBHOOK_URL = url;
    fetch.mockResolvedValue({ ok: true, text: async () => 'Success' });
    await enquiry();
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0]).toBe('https://sheet.example/exec');
  }
);

test('only known referrals and positive whole quote counts are accepted', () => {
  expect(schoolEnquiry('?from=school-pricing&pupils=180')).toEqual({ source: 'school-pricing', count: '180' });
  expect(schoolEnquiry('?from=blog&pupils=180')).toEqual({ source: 'blog', count: '' });
  expect(schoolEnquiry('?from=student%40example.org')).toEqual({ source: 'education', count: '' });
  for (const value of ['0', '-40', '2.5', '5e3', '2year', '9007199254740992']) {
    expect(schoolEnquiry('?from=school-pricing&pupils=' + value).count).toBe('');
  }
});
