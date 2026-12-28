import { deliverToSheet } from './sheetForm';

export async function postWebsiteForm(fields, formType) {
  const settings = await import('../config.js').catch(() => null);
  const url = settings?.config?.formScriptUrl || process.env.REACT_APP_FORM_SCRIPT_URL;
  return deliverToSheet(url, fields, formType);
}

export function submitWebsiteEnquiry(fields, { formType, metadata = {} }) {
  const context = Object.fromEntries(Object.entries(metadata).filter(([, value]) => value != null));
  return postWebsiteForm({ ...context, ...fields }, formType);
}
