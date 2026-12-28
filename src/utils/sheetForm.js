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

export async function deliverToSheet(url, fields, formType) {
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
    const body = await response.text();
    if (!response.ok || !confirmed(body)) {
      const error = new Error('Missing enquiry receipt');
      try {
        const receipt = JSON.parse(body);
        error.rejected = receipt?.success === false || Boolean(receipt?.error);
      } catch { /* A non-JSON failure cannot confirm delivery. */ }
      throw error;
    }
  } finally {
    clearTimeout(timeout);
  }
}
