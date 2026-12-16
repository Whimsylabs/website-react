import { sendToCRM } from './crmWebhook';
import { postWebsiteForm } from './submitWebsiteEnquiry';

export const leavePracticalsUrl = 'mailto:inquiries@whimsylabs.ai?subject=Unsubscribe%20from%20school%20practicals';

export async function subscribeToPracticals(email, language, consent) {
  const metadata = {
    mailing_list: 'school-practicals',
    action: 'subscribe',
    language,
    consent,
    consent_at: new Date().toISOString(),
  };
  if (process.env.REACT_APP_CRM_WEBHOOK_URL && await sendToCRM({
    form_type: 'newsletter', email, metadata, message: consent,
  })) return 'subscribed';

  // The contact sheet already stores email and message for general enquiries.
  // Keep the consent in the message even if the sheet ignores additional fields.
  const message = [
    '[school-practicals] SUBSCRIBE', metadata.consent_at, language, consent,
  ].join('\n');
  await postWebsiteForm({
    email, message, ...metadata, preferredContact: 'email', website: '',
  }, 'general');
  return 'received';
}
