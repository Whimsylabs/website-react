import { postWebsiteForm } from './submitWebsiteEnquiry';

// The existing sheet accepts general enquiries. Keep each campaign readable
// even on versions of the Apps Script that store only the common columns.
const labels = {
  role: 'Role', phone: 'Phone', deadline: 'Deadline', eventType: 'Event',
  grantType: 'Grant', country: 'Country', projectIdea: 'Project idea',
  strategy: 'Strategy', partnerType: 'Partner type',
};

export async function submitCampaignEnquiry(fields, { subject, source }) {
  const message = [
    subject,
    ...Object.entries(labels).filter(([key]) => fields[key])
      .map(([key, label]) => label + ': ' + fields[key]),
    fields.message,
  ].filter(Boolean).join('\n');
  try {
    await postWebsiteForm({
      ...fields, subject, source, message, phoneNumber: fields.phone || '',
      website: '', preferredContact: 'email',
    }, 'general');
    return 'success';
  } catch (error) {
    return error.rejected ? 'error' : 'unconfirmed';
  }
}
