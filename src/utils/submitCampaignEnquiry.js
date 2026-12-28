import campaignForm from './campaignForm.json';
import { parseFullName, sendToCRM } from './crmWebhook';

// A lost receipt does not tell us whether Web3Forms stored the enquiry.
export async function submitCampaignEnquiry(fields, { subject, source, formType }) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...fields, access_key: campaignForm.publicAccessKey, subject })
    });
    const receipt = await response.json();
    if (receipt?.success === false) return 'error';
    if (!response.ok || receipt?.success !== true) return 'unconfirmed';
  } catch {
    return 'unconfirmed';
  } finally {
    clearTimeout(timeout);
  }

  // The optional CRM mirror must never delay or undo accepted delivery.
  void sendToCRM({
    form_type: formType,
    ...parseFullName(fields.name),
    email: fields.email,
    company: fields.school,
    phone: fields.phone,
    message: fields.message,
    metadata: { source }
  }).catch(() => {});
  return 'success';
}
