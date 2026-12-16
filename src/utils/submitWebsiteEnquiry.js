import { parseFullName, sendToCRM } from './crmWebhook';

// Apps Script may return JSON as text/plain. A 200 sign-in page, an empty
// response or an explicit rejection cannot confirm that a row was written.
function confirmed(body) {
  const accepted = value => typeof value === 'string' && /^(ok|success)$/i.test(value.trim());
  if (accepted(body)) return true;
  let receipt;
  try {
    receipt = JSON.parse(body);
  } catch {
    return false;
  }
  if (!receipt || receipt.error || receipt.success === false) return false;
  const results = [receipt.result, receipt.status];
  if (results.some(value => /^(error|fail|failed|failure|rejected)$/i.test(value))) return false;
  return receipt.success === true || results.some(accepted);
}

export async function postWebsiteForm(fields, formType) {
  const settings = await import('../config.js').catch(() => null);
  const url = settings?.config?.formScriptUrl || process.env.REACT_APP_FORM_SCRIPT_URL;
  if (!url || !/^https:\/\//i.test(url)) throw new Error('Missing secure enquiry destination');

  const data = new FormData();
  Object.entries(fields).forEach(([key, value]) => data.append(key, value));
  data.append('formType', formType);
  data.append('userAgent', navigator.userAgent);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, {
      method: 'POST', body: data, signal: controller.signal, referrerPolicy: 'no-referrer'
    });
    if (!response.ok || !confirmed(await response.text())) {
      throw new Error('Missing enquiry receipt');
    }
  } finally {
    clearTimeout(timeout);
  }
}

export async function submitWebsiteEnquiry(fields, { formType, crmType, metadata }) {
  await postWebsiteForm(fields, formType);
  sendToCRM({
    form_type: crmType,
    ...parseFullName(fields.name),
    email: fields.email,
    company: fields.school,
    job_title: fields.role,
    phone: fields.phoneNumber,
    message: fields.message,
    metadata
  });
}
