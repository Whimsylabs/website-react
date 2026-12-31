import schoolPlans from '../i18n/schoolPlans.json';
import React, { useState } from 'react';
import { getLocalizedPath } from '../i18n';
import { getContactTranslations } from '../i18n/contactDataGenerator';
import launch from '../i18n/launch.json';
import journeys from '../i18n/journeys.json';
import { submitWebsiteEnquiry } from '../utils/submitWebsiteEnquiry';
import CampaignEnquiryForm from './CampaignEnquiryForm';

export default function FeatureAccess({ language, copy, plan, select }) {
  const dates = launch[language];
  const contact = getContactTranslations(language);
  const [status, setStatus] = useState('');
  const [sent, setSent] = useState({});
  const early = plan === 'february';
  const action = early ? copy.early : copy.september;
  async function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    if (fields.website || status === 'sending' || sent[plan]) return;
    if (![fields.name, fields.email, fields.school].every(value => value.trim())) {
      setStatus('invalid');
      return;
    }
    setStatus('sending');
    const enquiry = early ? 'early_bird_2027' : 'september_launch_2027';
    const message = early ? 'Request early bird access for February 2027' : 'Sign up for the September 2027 school launch';
    try {
      await submitWebsiteEnquiry({
        ...fields, message, source: 'features', preferredContact: 'email'
      }, {
        formType: 'general',
        metadata: { enquiry, language, referral: 'features', audience: 'education' }
      });
      setSent(previous => ({ ...previous, [plan]: true }));
      setStatus('');
    } catch {
      setStatus('failed');
    }
  }
  return (
    <section id="join" tabIndex="-1" className="ft-join">
      <div className="ft-wrap ft-split ft-section">
        <div>
          <div className="ft-eyebrow">{dates.promo}</div>
          <h2>{copy.start}</h2>
          <p>{schoolPlans[language].industry} {schoolPlans[language].growth}</p>
          <p>{schoolPlans[language].custom} <a href={getLocalizedPath('/school-pricing/', language) + '#full-conversion'}>{schoolPlans[language].conversion} →</a></p>
          <p><strong>{dates.start} · {dates.early}</strong><br />{dates.six} {schoolPlans[language].creditInfo}</p>
          <p><a href={getLocalizedPath('/school-trial/', language)}>{schoolPlans[language].trial} →</a></p>
          <p><strong>{dates.launch}</strong><br />{dates.full} {copy.mobile}</p>
          <a href={getLocalizedPath('/school-pricing/', language) + '#early-bird'}>{journeys[language].pricing} →</a>
        </div>
        <div className="ft-register">
          <div className="ft-buttons">
            {['february','september'].map(key =>
              <button key={key} type="button" aria-pressed={key === plan} disabled={status === 'sending'}
                onClick={() => { setStatus(''); select(key); }}>
                {key === 'february' ? dates.start : dates.launch}
              </button>
            )}
          </div>
          {sent[plan] ? <p role="status">{early ? copy.febDone : copy.sepDone}</p> :
            <CampaignEnquiryForm onSubmit={submit} className="ft-form">
              <p>{early ? copy.febInfo : copy.sepInfo}</p>
              <input type="hidden" name="website" defaultValue="" />
              <label>{contact.name}<input name="name" autoComplete="name" required /></label>
              <label>{contact.email}<input type="email" name="email" autoComplete="email" required /></label>
              <label>{contact.school}<input name="school" autoComplete="organization" required /></label>
              <small>{contact.privacyNotice} <a href={getLocalizedPath('/privacy/', language)}>{copy.privacy}</a></small>
              <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? contact.sending : action + ' →'}</button>
              {status === 'invalid' && <p role="alert">{contact.errorMessage}</p>}
              {status === 'failed' && <p role="alert">{contact.submitError} <a href="mailto:inquiries@whimsylabs.ai">inquiries@whimsylabs.ai</a></p>}
            </CampaignEnquiryForm>}
        </div>
      </div>
    </section>
  );
}
